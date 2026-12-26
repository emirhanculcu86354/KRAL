/* =========================================================
   KINGDOM 4 — grafik motoru
   Doku dizisi (29 katman PBR), tek bina malzemesi, gökyüzü, sis,
   SSAO + bloom + ışık huzmeleri + renk düzeltme
   ========================================================= */
(function(){
'use strict';
const GX=window.GX={u:{
  uT:{value:0}, uAlb:{value:null}, uNrm:{value:null}, uNight:{value:0}, uSnow:{value:0}, uWet:{value:0},
  uSunDir:{value:new THREE.Vector3(.5,.7,.4)}, uSunCol:{value:new THREE.Color(1,.9,.7)}, uSkyH:{value:new THREE.Color(.7,.82,.95)}, uSkyZ:{value:new THREE.Color(.2,.45,.8)},
  uWind:{value:1}, uCloud:{value:.55}, uFogH:{value:new THREE.Vector4(.012,.09,0,0)}, uTeam:{value:new THREE.Color(.10,.19,.44)}, uLeaf:{value:null}, uSeason:{value:0}, uCam:{value:new THREE.Vector3()}
}, layers:[], ready:false};
const U=GX.u;
GX.NAMES='plaster daub timber planks rubble ashlar thatch shingle claytile slate cobble dirt bark rock cloth iron gold hay window soil marble brick plain fur grass grassdry forest sand snow'.split(' ');
const NL=GX.NAMES.length, TS=512;
/* ---------- veri açma ---------- */
function b64(b){ const s=atob(b), n=s.length, u=new Uint8Array(n); for(let i=0;i<n;i++) u[i]=s.charCodeAt(i); return u; }
GX.gunzip=async function(b){ const ds=new Blob([b64(b)]).stream().pipeThrough(new DecompressionStream('gzip')); return new Uint8Array(await new Response(ds).arrayBuffer()); };
GX.parse=function(raw){
  const dv=new DataView(raw.buffer,raw.byteOffset), hl=dv.getUint32(0,true), H=JSON.parse(new TextDecoder().decode(raw.subarray(4,4+hl))), nv=H.nv, ni=H.ni; let o=4+hl;
  const take=n=>{ const r=raw.subarray(o,o+n); o+=n; return r; };
  const d16=(c,n,T)=>{ const lo=take(c*n), hi=take(c*n), out=new T(c*n); for(let k=0;k<c;k++){ let a=0; for(let i=0,j=k*n;i<n;i++,j++){ a=(a+(lo[j]|hi[j]<<8))&65535; out[i*c+k]=a; } } return out; };
  const d8=(c,n)=>{ const s=take(c*n), out=new Uint8Array(c*n); for(let k=0;k<c;k++){ let a=0; for(let i=0,j=k*n;i<n;i++,j++){ a=(a+s[j])&255; out[i*c+k]=a; } } return out; };
  const P=d16(3,nv,Uint16Array), UV=d16(2,nv,Uint16Array), N=d8(4,nv), C=d8(4,nv), I=d16(1,ni,Uint16Array); let W=null,J=null;
  if(H.skin){ J=d8(4,nv); W=d8(4,nv); }
  return {H,P,UV,N,C,I,J,W,m:H.m};
};
/* katman kodu 40+ : çağa göre değişen sanal katmanlar */
GX.ERA=[ {40:'daub',41:'thatch',42:'rubble'}, {40:'plaster',41:'shingle',42:'rubble'}, {40:'plaster',41:'claytile',42:'ashlar'}, {40:'plaster',41:'slate',42:'ashlar'} ];
GX.geom=function(K,name,era,opt){
  const m=K.m[name]; if(!m) return null; opt=opt||{}; const [v0,n]=m.v, [i0,ic]=m.i, g=new THREE.BufferGeometry(), s=m.s/65535, E=GX.ERA[era||0];
  const pos=new Float32Array(n*3); for(let i=0;i<n*3;i++) pos[i]=K.P[v0*3+i]*s+m.o[i%3];
  const nor=new Int8Array(K.N.buffer.slice(K.N.byteOffset+v0*4,K.N.byteOffset+(v0+n)*4)), lay=new Uint8Array(n*4), rm={}; for(const k in E) rm[k]=GX.NAMES.indexOf(E[k]); rm[43]=NL; /* TEAM */
  for(let i=0;i<n;i++){ const l=K.N[(v0+i)*4+3]; lay[i*4]=l>=40?rm[l]:l; nor[i*4+3]=0; }
  const uv=new Float32Array(n*2), us=m.u/32767; for(let i=0;i<n*2;i++){ const q=K.UV[v0*2+i]; uv[i]=(q>32767?q-65536:q)*us; }
  g.setAttribute('position',new THREE.BufferAttribute(pos,3)); g.setAttribute('normal',new THREE.BufferAttribute(nor,4,true)); g.setAttribute('uv',new THREE.BufferAttribute(uv,2));
  g.setAttribute('aCol',new THREE.BufferAttribute(K.C.slice(v0*4,(v0+n)*4),4,true)); g.setAttribute('aLay',new THREE.BufferAttribute(lay,4));
  if(K.J&&!opt.noskin){ g.setAttribute('skinIndex',new THREE.BufferAttribute(new Uint8Array(K.J.slice(v0*4,(v0+n)*4)),4)); g.setAttribute('skinWeight',new THREE.BufferAttribute(new Uint8Array(K.W.slice(v0*4,(v0+n)*4)),4,true)); }
  g.setIndex(new THREE.BufferAttribute(K.I.slice(i0,i0+ic),1)); g.computeBoundingSphere(); g.computeBoundingBox(); return g;
};
/* ---------- doku dizileri ---------- */
const img=src=>new Promise((res,rej)=>{ const i=new Image(); i.onload=()=>res(i); i.onerror=rej; i.src=src; });
GX.loadTex=async function(A,size){
  const S=size||TS, [a,n,r]=await Promise.all([img(A.alb),img(A.nrm),img(A.rgh)]), c=document.createElement('canvas'); c.width=S; c.height=S; const x=c.getContext('2d',{willReadFrequently:true});
  const mk=()=>{ const t=new THREE.DataTexture2DArray(new Uint8Array(S*S*4*NL),S,S,NL); t.format=THREE.RGBAFormat; t.type=THREE.UnsignedByteType; t.wrapS=t.wrapT=THREE.RepeatWrapping; t.magFilter=THREE.LinearFilter; t.minFilter=THREE.LinearMipmapLinearFilter; t.generateMipmaps=true; t.anisotropy=8; return t; };
  const ta=mk(), tn=mk(), get=(im,k)=>{ x.drawImage(im,0,k*TS,TS,TS,0,0,S,S); return x.getImageData(0,0,S,S).data; };
  for(let k=0;k<NL;k++){ const da=get(a,k), dn=get(n,k).slice?get(n,k):0, o=k*S*S*4; const dn2=new Uint8Array(dn), dr=get(r,k); const A8=ta.image.data, N8=tn.image.data;
    for(let i=0;i<S*S;i++){ const p=i*4, q=o+p; A8[q]=da[p]; A8[q+1]=da[p+1]; A8[q+2]=da[p+2]; A8[q+3]=dr[p]; N8[q]=dn2[p]; N8[q+1]=dn2[p+1]; N8[q+2]=dn2[p+2]; N8[q+3]=255; } }
  ta.needsUpdate=tn.needsUpdate=true; U.uAlb.value=ta; U.uNrm.value=tn; GX.ready=true;
};
/* ---------- genel gölgelendirici parçaları ---------- */
const NOISE=`
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fbm2(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*vn(p); p=p*2.03+17.1; a*=.5; } return s; }`;
GX.NOISE=NOISE;
const CLOUDSH=`float cloudSh(vec3 wp,vec3 sd){ vec2 q=(wp.xz+sd.xz/max(sd.y,.15)*(60.-wp.y))*.0125+vec2(uT*.006,uT*.0025); float n=vn(q)*.6+vn(q*2.3+3.)*.3+vn(q*5.1)*.1; return mix(1.,smoothstep(.62,.38,n)*.62+.38,uCloud); }`;
GX.CLOUDSH=CLOUDSH;
/* mesafe + yükseklik sisi, güneş yönünde aydınlanır: tüm malzemeler için */
THREE.ShaderChunk.fog_pars_vertex='#ifdef USE_FOG\nvarying float fogDepth; varying vec3 vFogP;\n#endif';
THREE.ShaderChunk.fog_vertex='#ifdef USE_FOG\nfogDepth=-mvPosition.z; vFogP=(vec4(mvPosition.xyz,0.)*viewMatrix).xyz;\n#endif';
THREE.ShaderChunk.fog_pars_fragment='#ifdef USE_FOG\nuniform vec3 fogColor; varying float fogDepth; varying vec3 vFogP;\n#ifdef FOG_EXP2\nuniform float fogDensity;\n#else\nuniform float fogNear; uniform float fogFar;\n#endif\n#endif';
THREE.ShaderChunk.fog_fragment=`#ifdef USE_FOG
{ float fd=length(vFogP); float ff=smoothstep(fogNear,fogFar,fd); ff=1.-pow(1.-ff,1.35); float hy=cameraPosition.y+vFogP.y; ff=max(ff,(1.-exp(-max(0.,fd-fogNear*.35)*.0045))*exp(-max(hy,0.)*.10)*.75);
vec3 fc=fogColor; float sg=pow(max(dot(normalize(vFogP),normalize(vec3(FOGSUN))),0.),6.); fc+=fogColor*vec3(.55,.32,.08)*sg*.6; gl_FragColor.rgb=mix(gl_FragColor.rgb,fc,clamp(ff,0.,1.)); }
#endif`.replace('vec3(FOGSUN)','vec3(.55,.35,.45)');
/* ---------- ana malzeme (K) ---------- */
const bind=(sh,ks)=>{ (ks||Object.keys(U)).forEach(k=>sh.uniforms[k]=U[k]); };
GX.bind=bind;
const TBN=`vec3 pertN(vec3 N,vec3 P,vec2 uv,vec3 m){ vec3 dp1=dFdx(P),dp2=dFdy(P); vec2 du1=dFdx(uv),du2=dFdy(uv); vec3 a=cross(dp2,N),b=cross(N,dp1); vec3 T=a*du1.x+b*du2.x, Bn=a*du1.y+b*du2.y; float iv=inversesqrt(max(max(dot(T,T),dot(Bn,Bn)),1e-12)); return normalize(T*iv*m.x+Bn*iv*m.y+N*m.z); }`;
GX.TBN=TBN;
GX.kmat=function(o){
  o=o||{}; const m=new THREE.MeshStandardMaterial(Object.assign({color:0xffffff,roughness:1,metalness:0},o.p||{})); m.skinning=!!o.skin; m.userData.k=1;
  const lu={uTint:{value:new THREE.Color(1,1,1)}, uFlash:{value:0}, uBase:{value:o.base===undefined?1:o.base}, uTC:{value:o.team?new THREE.Color(o.team):null}}; m.userData.lu=lu;
  m.onBeforeCompile=sh=>{
    bind(sh); Object.assign(sh.uniforms,lu); if(!lu.uTC.value) sh.uniforms.uTC=U.uTeam;
    sh.vertexShader='attribute vec4 aCol; attribute vec4 aLay; varying vec4 vC; flat varying float vL; varying vec2 vKU; varying vec3 vWP; varying float vLY; flat varying float vRnd; flat varying float vSk;\n'+sh.vertexShader
      .replace('#include <project_vertex>','#include <project_vertex>\n vSk=1.;\n#ifdef USE_SKINNING\n vSk=.12;\n#endif\n vC=aCol; vL=aLay.x; vKU=uv; vLY=position.y;\n mat4 mI=modelMatrix;\n#ifdef USE_INSTANCING\n mI=modelMatrix*instanceMatrix;\n#endif\n vWP=(modelMatrix*vec4(transformed,1.)).xyz; vRnd=fract(sin(dot(floor(position.xz*3.+position.y*5.)+mI[3].xz,vec2(12.98,78.23)))*43758.5);');
    sh.fragmentShader=`precision highp sampler2DArray; uniform sampler2DArray uAlb,uNrm; uniform float uT,uNight,uSnow,uWet,uCloud,uBase,uFlash; uniform vec3 uTint,uTC,uSunDir; varying vec4 vC; flat varying float vL; varying vec2 vKU; varying vec3 vWP; varying float vLY; flat varying float vRnd; flat varying float vSk;\n`+NOISE+TBN+CLOUDSH+'\n'+sh.fragmentShader
      .replace('#include <map_fragment>',`float L=floor(vL+.5); bool team=L>${NL-.5}; if(team) L=14.; vec4 kA=texture(uAlb,vec3(vKU,L)); vec3 kN=texture(uNrm,vec3(vKU,L)).xyz; vec3 tn=vC.rgb*vC.rgb*2.5; if(team) tn=uTC*1.25;
        vec3 alb=pow(kA.rgb*tn*uTint,vec3(2.2)); float kao=vC.a*mix(1.,kN.z,.8); float isW=step(abs(L-18.),.1); 
        float mac=fbm2(vWP.xz*.35+vWP.y*.4); alb*=.86+.28*mac; if(uBase>.5){ float gr=smoothstep(.42,.0,vLY+mac*.18-.08)*(1.-isW); alb=mix(alb,alb*vec3(.60,.56,.44)+vec3(.012,.014,.004),gr*.75); }
        diffuseColor.rgb=alb;`)
      .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(kA.a+.02,.05,1.); roughnessFactor=mix(roughnessFactor,roughnessFactor*.45,uWet*.8);')
      .replace('#include <metalnessmap_fragment>','float metalnessFactor=step(abs(L-15.),.1)*.75+step(abs(L-16.),.1)*.95;')
      .replace('#include <normal_fragment_maps>',`{ vec3 mp=vec3((kN.xy*2.-1.)*1.15,0.); mp.z=sqrt(max(.05,1.-dot(mp.xy,mp.xy))); normal=pertN(normal,-vViewPosition,vKU,mp); } vec3 wN=inverseTransformDirection(normal,viewMatrix);
        { float sn=smoothstep(.25,.6,wN.y+mac*.25-.1)*uSnow*(1.-isW)*vSk; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.90,.97),sn); roughnessFactor=mix(roughnessFactor,.7,sn); metalnessFactor*=1.-sn; }`)
      .replace('#include <emissivemap_fragment>',`{ float hot=step(2.4,tn.r)*isW; float lit=step(.35,vRnd)*uNight; vec3 gl=pow(kA.rgb,vec3(1.4)); totalEmissiveRadiance+=isW*(hot>.5?gl*vec3(9.,2.6,.5)*(.8+.2*sin(uT*9.+vRnd*40.)):(gl*vec3(6.5,3.1,.95)*lit*(.85+.15*sin(uT*3.+vRnd*50.))*(tn.b>1.8?0.:1.)+step(1.8,tn.b)*tn*gl*vec3(.25,.6,1.6)*(1.+uNight*2.)*(.7+.3*sin(uT*1.7+vWP.x*3.)))); totalEmissiveRadiance+=vec3(uFlash); }`)
      .replace('#include <lights_fragment_begin>','#include <lights_fragment_begin>\n reflectedLight.directDiffuse*=cloudSh(vWP,uSunDir)*mix(1.,kao,.35); reflectedLight.directSpecular*=cloudSh(vWP,uSunDir);')
      .replace('#include <aomap_fragment>','reflectedLight.indirectDiffuse*=kao; reflectedLight.indirectSpecular*=kao*kao;');
  };
  m.customProgramCacheKey=()=>'K'+(o.skin?1:0); return m;
};
/* ---------- gökyüzü + ortam ışığı ---------- */
GX.sky=function(scene){
  const m=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{uT:U.uT,uSunDir:U.uSunDir,uSunCol:U.uSunCol,uSkyH:U.uSkyH,uSkyZ:U.uSkyZ,uCloud:U.uCloud,uNight:U.uNight},
    vertexShader:'varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p.xyww; }',
    fragmentShader:`varying vec3 vD; uniform float uT,uCloud,uNight; uniform vec3 uSunDir,uSunCol,uSkyH,uSkyZ;`+NOISE+`
    void main(){ vec3 d=normalize(vD); float h=max(d.y,0.); vec3 c=mix(uSkyH,uSkyZ,pow(h,.55)); float s=max(dot(d,uSunDir),0.); c+=uSunCol*(pow(s,6.)*.16+pow(s,60.)*.35)*(1.-uNight*.7); c+=uSunCol*smoothstep(.9994,.9998,s)*(uNight>.6?1.4:14.);
      if(d.y>.01){ vec2 q=d.xz/(d.y+.12); vec2 w=q*.9+uT*.004; float n=fbm2(w+fbm2(w*1.7)*.35), n2=fbm2(w+uSunDir.xz*.09+fbm2(w*1.7)*.35); float cv=smoothstep(.62-uCloud*.28,.86-uCloud*.22,n)*smoothstep(.01,.16,d.y); float li=clamp(.72+(n-n2)*5.,0.,1.2); vec3 cc=mix(uSkyH*.62+uSkyZ*.18,uSunCol*.62+uSkyH*.55,li); c=mix(c,cc,cv*.92); }
      c=mix(c,uSkyH,smoothstep(.05,-.02,d.y)); if(uNight>.2&&d.y>0.){ vec3 g=floor(d*180.); float st=step(.9972,fract(sin(dot(g,vec3(12.98,78.2,37.7)))*43758.5)); c+=st*uNight*vec3(.8,.85,1.)*(.5+.5*sin(uT*2.+g.x)); }
      gl_FragColor=vec4(c,1.);\n#include <encodings_fragment>\n }`});
  m.toneMapped=false; const s=new THREE.Mesh(new THREE.SphereGeometry(300,32,20),m); s.frustumCulled=false; s.renderOrder=-10; scene.add(s); GX.skyMesh=s;
  const es=new THREE.Scene(); GX.envSky=new THREE.Mesh(new THREE.SphereGeometry(50,24,16),m); es.add(GX.envSky); const gr=new THREE.Mesh(new THREE.CircleGeometry(60,24).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0x2c3318})); gr.position.y=-3; es.add(gr); GX.envGround=gr; GX.envScene=es; return s;
};
let pm=null, envRT=null;
GX.updateEnv=function(renderer,scene){ pm=pm||new THREE.PMREMGenerator(renderer); const tm=renderer.toneMapping, oe=renderer.outputEncoding; renderer.toneMapping=THREE.NoToneMapping; renderer.outputEncoding=THREE.LinearEncoding; const rt=pm.fromScene(GX.envScene,.03,.1,120); renderer.toneMapping=tm; renderer.outputEncoding=oe; if(envRT) envRT.dispose(); envRT=rt; scene.environment=rt.texture; };
/* ---------- görüntü işleme zinciri ---------- */
const FS='varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }';
const quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2)), qs=new THREE.Scene(), qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1); quad.frustumCulled=false; qs.add(quad);
const pass=(f,u)=>new THREE.ShaderMaterial({vertexShader:FS,fragmentShader:f,uniforms:u,depthTest:false,depthWrite:false,fog:false,toneMapped:false});
GX.Post=function(renderer){
  const V=(x)=>({value:x}), hf=THREE.HalfFloatType, lin={minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,type:hf,format:THREE.RGBAFormat,depthBuffer:false,stencilBuffer:false};
  const P=this; P.q=2; P.bloomOn=true; P.rays=1; let W=0,H=0,main=null,ao=[],bl=[],ldr=null,rayT=null,depthT=null;
  const Pm=new THREE.Matrix4(), Pi=new THREE.Matrix4();
  const mAO=pass(`varying vec2 vUv; uniform sampler2D tD; uniform mat4 uP,uPi; uniform vec2 uR; uniform float uRad;
    vec3 vp(vec2 u){ float d=texture2D(tD,u).x; vec4 p=uPi*vec4(vec3(u,d)*2.-1.,1.); return p.xyz/p.w; }
    void main(){ float d0=texture2D(tD,vUv).x; if(d0>=.99999){ gl_FragColor=vec4(1.); return; } vec3 p=vp(vUv); vec3 r=vp(vUv+vec2(uR.x,0.))-p, l=p-vp(vUv-vec2(uR.x,0.)), t=vp(vUv+vec2(0.,uR.y))-p, b=p-vp(vUv-vec2(0.,uR.y)); vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(b.z)?t:b));
      float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831, s=0.; float sc=uRad*uP[1][1]/-p.z*.5;
      for(int i=0;i<14;i++){ float k=(float(i)+.5)/14., an=a+float(i)*2.39996; vec2 o=vec2(cos(an),sin(an))*sqrt(k)*sc; o.x*=uR.x/uR.y; vec3 q=vp(vUv+o)-p; float dd=length(q); s+=max(0.,dot(n,q)/(dd+.001)-.06)*smoothstep(uRad*2.2,uRad*.3,dd); }
      gl_FragColor=vec4(pow(clamp(1.-s/14.*2.1,0.,1.),1.25),d0,0.,1.); }`,{tD:V(null),uP:V(Pm),uPi:V(Pi),uR:V(new THREE.Vector2()),uRad:V(.55)});
  const mBl=pass(`varying vec2 vUv; uniform sampler2D tA; uniform vec2 uD; uniform float uN,uF; float lz(float d){ return uN*uF/(uF-d*(uF-uN)); }
    void main(){ vec4 c=texture2D(tA,vUv); float z=lz(c.y), s=c.x*.2, w=.2; for(int i=1;i<=4;i++){ for(int k=-1;k<=1;k+=2){ vec4 q=texture2D(tA,vUv+uD*float(i*k)); float g=(.2-.035*float(i))*max(0.,1.-abs(lz(q.y)-z)*2.5/(.2+z*.02)); s+=q.x*g; w+=g; } } gl_FragColor=vec4(s/w,c.y,0.,1.); }`,{tA:V(null),uD:V(new THREE.Vector2()),uN:V(.5),uF:V(700)});
  const mBr=pass(`varying vec2 vUv; uniform sampler2D t; uniform vec2 uR; void main(){ vec3 s=vec3(0.); for(int x=0;x<2;x++) for(int y=0;y<2;y++){ vec3 c=min(texture2D(t,vUv+(vec2(float(x),float(y))-.5)*uR*2.).rgb,vec3(24.)); s+=c/(1.+max(c.r,max(c.g,c.b))); } s*=.25; s=s/(1.-min(.96,max(s.r,max(s.g,s.b)))); float l=max(s.r,max(s.g,s.b)); gl_FragColor=vec4(s*smoothstep(.9,2.4,l),1.); }`,{t:V(null),uR:V(new THREE.Vector2())});
  const mDn=pass(`varying vec2 vUv; uniform sampler2D t; uniform vec2 uR; void main(){ vec3 c=texture2D(t,vUv).rgb*4.; for(int x=-1;x<=1;x+=2) for(int y=-1;y<=1;y+=2) c+=texture2D(t,vUv+vec2(float(x),float(y))*uR).rgb; gl_FragColor=vec4(c/8.,1.); }`,{t:V(null),uR:V(new THREE.Vector2())});
  const mUp=pass(`varying vec2 vUv; uniform sampler2D t; uniform vec2 uR; void main(){ vec3 c=vec3(0.); for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++) c+=texture2D(t,vUv+vec2(float(x),float(y))*uR).rgb*((x==0?2.:1.)*(y==0?2.:1.)); gl_FragColor=vec4(c/16.,1.); }`,{t:V(null),uR:V(new THREE.Vector2())}); mUp.blending=THREE.AdditiveBlending; mUp.transparent=true;
  const mRay=pass(`varying vec2 vUv; uniform sampler2D tD; uniform vec2 uS; uniform float uA; void main(){ vec2 d=(uS-vUv)/26.*.75, p=vUv; float s=0., w=1.; float j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584)))); p+=d*j; for(int i=0;i<26;i++){ s+=step(.9999,texture2D(tD,clamp(p,0.,1.)).x)*w; w*=.955; p+=d; } gl_FragColor=vec4(vec3(s/26.*uA*smoothstep(1.3,.0,length(uS-vUv))),1.); }`,{tD:V(null),uS:V(new THREE.Vector2()),uA:V(0)});
  const mC=pass(`varying vec2 vUv; uniform sampler2D t,tA,tB,tR; uniform float uE,uB,uAO,uT,uDof,uSat,uGray,uNt; uniform vec3 uRC,uLift; uniform vec2 uRes;
    vec3 aces(vec3 x){ mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); x=a*x; x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081); return clamp(b*x,0.,1.); }
    void main(){ vec3 c=texture2D(t,vUv).rgb; 
      if(uDof>0.){ float e=smoothstep(.22,.5,abs(vUv.y-.46))*uDof; if(e>.01){ vec3 s=c; float w=1.; for(int i=0;i<18;i++){ float a=float(i)*2.4; vec2 o=vec2(cos(a),sin(a))*sqrt(float(i)+.5)*e*2.1/uRes*(uRes.y/900.); s+=min(texture2D(t,vUv+o).rgb,vec3(6.)); w+=1.; } c=s/w; } }
      float ao=mix(1.,texture2D(tA,vUv).x,uAO); c*=mix(vec3(.10,.12,.17),vec3(1.),ao); c+=texture2D(tB,vUv).rgb*uB; c+=texture2D(tR,vUv).r*uRC; c*=uE; c=aces(c*1.55);
      c=pow(c,vec3(1./2.2)); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,uSat); c=mix(c,c*c*(3.-2.*c),.22); c+=uLift*(1.-l)*.5; c*=mix(vec3(1.),vec3(.80,.92,1.22),uNt); c=mix(c,vec3(l),uGray); vec2 v=vUv-.5; c*=1.-dot(v,v)*.62; c+=(fract(sin(dot(gl_FragCoord.xy+fract(uT)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*.014; gl_FragColor=vec4(c,1.); }`,
    {t:V(null),tA:V(null),tB:V(null),tR:V(null),uE:V(1),uB:V(.09),uAO:V(1),uT:U.uT,uDof:V(0),uSat:V(1.12),uGray:V(0),uNt:U.uNight,uRC:V(new THREE.Color()),uLift:V(new THREE.Color(.012,.012,.03)),uRes:V(new THREE.Vector2())}); P.comp=mC;
  const mFx=pass(`varying vec2 vUv; uniform sampler2D t; uniform vec2 uR; float lu(vec3 c){ return dot(c,vec3(.299,.587,.114)); }
    void main(){ vec3 m=texture2D(t,vUv).rgb; float a=lu(texture2D(t,vUv+vec2(-1,-1)*uR).rgb),b=lu(texture2D(t,vUv+vec2(1,-1)*uR).rgb),c=lu(texture2D(t,vUv+vec2(-1,1)*uR).rgb),d=lu(texture2D(t,vUv+vec2(1,1)*uR).rgb),l=lu(m); float mn=min(l,min(min(a,b),min(c,d))),mx=max(l,max(max(a,b),max(c,d))); vec2 q=vec2(-((a+b)-(c+d)),(a+c)-(b+d)); float r=max((a+b+c+d)*.03125,.0078); q=clamp(q/(min(abs(q.x),abs(q.y))+r),-6.,6.)*uR; vec3 A=.5*(texture2D(t,vUv+q*(-1./6.)).rgb+texture2D(t,vUv+q*(1./6.)).rgb),B=A*.5+.25*(texture2D(t,vUv-q*.5).rgb+texture2D(t,vUv+q*.5).rgb); float lb=lu(B); vec3 o=(lb<mn||lb>mx)?A:B;
      vec3 n4=(texture2D(t,vUv+vec2(uR.x,0.)).rgb+texture2D(t,vUv-vec2(uR.x,0.)).rgb+texture2D(t,vUv+vec2(0.,uR.y)).rgb+texture2D(t,vUv-vec2(0.,uR.y)).rgb)*.25; o+=clamp((m-n4)*.35,-.06,.06); gl_FragColor=vec4(o,1.); }`,{t:V(null),uR:V(new THREE.Vector2())});
  const draw=(m,rt,auto)=>{ quad.material=m; renderer.setRenderTarget(rt); renderer.render(qs,qc); };
  const free=()=>{ [main,ldr,rayT].concat(ao,bl).forEach(r=>r&&r.dispose()); };
  P.size=function(w,h){ if(w===W&&h===H&&main) return; free(); W=w; H=h; const q=P.q; const O=Object.assign({},lin,{depthBuffer:true}); main=(q>=2&&renderer.capabilities.isWebGL2&&THREE.WebGLMultisampleRenderTarget)?new THREE.WebGLMultisampleRenderTarget(w,h,O):new THREE.WebGLRenderTarget(w,h,O); if(main.samples) main.samples=4; main.depthTexture=new THREE.DepthTexture(w,h,THREE.UnsignedIntType);
    const s=.5, a=()=>new THREE.WebGLRenderTarget(Math.ceil(w*s),Math.ceil(h*s),Object.assign({},lin,{type:hf})); ao=[a(),a()]; rayT=new THREE.WebGLRenderTarget(Math.ceil(w/4),Math.ceil(h/4),lin); bl=[]; let bw=w>>1,bh=h>>1; for(let i=0;i<6&&bh>4;i++){ bl.push(new THREE.WebGLRenderTarget(bw,bh,lin)); bw>>=1; bh>>=1; } ldr=new THREE.WebGLRenderTarget(w,h,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false}); };
  P.reset=function(){ W=0; };
  const tv=new THREE.Vector3(), white=new THREE.DataTexture(new Uint8Array([255,255,255,255]),1,1,THREE.RGBAFormat), black=new THREE.DataTexture(new Uint8Array([0,0,0,255]),1,1,THREE.RGBAFormat); white.needsUpdate=black.needsUpdate=true;
  P.render=function(scene,camera){
    const s=renderer.getDrawingBufferSize(new THREE.Vector2()); P.size(s.x|0,s.y|0); const tm=renderer.toneMapping, oe=renderer.outputEncoding, ac=renderer.autoClear; renderer.toneMapping=THREE.NoToneMapping; renderer.outputEncoding=THREE.LinearEncoding;
    renderer.setRenderTarget(main); renderer.render(scene,camera); P.calls=renderer.info.render.calls; P.tris=renderer.info.render.triangles; const D=main.depthTexture, su=renderer.shadowMap.autoUpdate; renderer.shadowMap.autoUpdate=false;
    if(P.q>=1){ Pm.copy(camera.projectionMatrix); Pi.copy(camera.projectionMatrixInverse); mAO.uniforms.tD.value=D; mAO.uniforms.uR.value.set(1/W,1/H); draw(mAO,ao[0]); mBl.uniforms.uN.value=camera.near; mBl.uniforms.uF.value=camera.far; mBl.uniforms.tA.value=ao[0].texture; mBl.uniforms.uD.value.set(2/W,0); draw(mBl,ao[1]); mBl.uniforms.tA.value=ao[1].texture; mBl.uniforms.uD.value.set(0,2/H); draw(mBl,ao[0]); mC.uniforms.tA.value=ao[0].texture; } else mC.uniforms.tA.value=white;
    { mBr.uniforms.t.value=main.texture; mBr.uniforms.uR.value.set(1/W,1/H); draw(mBr,bl[0]); for(let i=1;i<bl.length;i++){ mDn.uniforms.t.value=bl[i-1].texture; mDn.uniforms.uR.value.set(1/bl[i-1].width,1/bl[i-1].height); draw(mDn,bl[i]); } renderer.autoClear=false; for(let i=bl.length-1;i>0;i--){ mUp.uniforms.t.value=bl[i].texture; mUp.uniforms.uR.value.set(1/bl[i].width,1/bl[i].height); draw(mUp,bl[i-1]); } renderer.autoClear=ac; mC.uniforms.tB.value=bl[0].texture; }
    let ra=0; tv.copy(U.uSunDir.value).multiplyScalar(200).add(camera.position).project(camera); const look=camera.getWorldDirection(new THREE.Vector3()).dot(U.uSunDir.value); if(P.rays>0&&P.q>=1&&look>0&&tv.z<1&&Math.abs(tv.x)<1.8&&Math.abs(tv.y)<1.8) ra=P.rays*Math.min(1,look*1.6); if(ra>.01){ mRay.uniforms.tD.value=D; mRay.uniforms.uS.value.set(tv.x*.5+.5,tv.y*.5+.5); mRay.uniforms.uA.value=ra; draw(mRay,rayT); mC.uniforms.tR.value=rayT.texture; } else mC.uniforms.tR.value=black; mC.uniforms.uRC.value.copy(U.uSunCol.value).multiplyScalar(.45);
    mC.uniforms.t.value=main.texture; mC.uniforms.uE.value=renderer.toneMappingExposure; mC.uniforms.uRes.value.set(W,H); draw(mC,ldr); mFx.uniforms.t.value=ldr.texture; mFx.uniforms.uR.value.set(1/W,1/H); draw(mFx,null);
    renderer.toneMapping=tm; renderer.outputEncoding=oe; renderer.shadowMap.autoUpdate=su; };
};
})();
