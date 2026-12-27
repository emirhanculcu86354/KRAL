/* =========================================================
   KINGDOM 4 — dünya: arazi gölgelendirici, çim, su, sis bulutu, ateş, duman
   ========================================================= */
(function(){
'use strict';
const U=GX.u, W=window.W4={}; const V=x=>({value:x});
const MR=1024, MW=128; // maske: 128 birim, 8 px/birim
W.MW=MW; W.MR=MR;
const mcv=document.createElement('canvas'); mcv.width=mcv.height=MR; const mx=mcv.getContext('2d'); mx.fillStyle='#000'; mx.fillRect(0,0,MR,MR); const mt=new THREE.CanvasTexture(mcv); mt.flipY=false; mt.anisotropy=4; W.mask=mt; W.mx=mx;
const HR=256, hd=new Uint16Array(HR*HR*4), ht=new THREE.DataTexture(hd,HR,HR,THREE.RGBAFormat,THREE.HalfFloatType); ht.minFilter=ht.magFilter=THREE.LinearFilter; ht.generateMipmaps=false; W.ht=ht;
const u=W.u={uMask:V(mt),uHt:V(ht),uMapT:V(new THREE.Vector4(1,1,1,0)),uLake:V(new THREE.Vector3(47,21,14)),uCob:V(0),uHalf:V(48),uFoc:V(new THREE.Vector3()),uGDist:V(40),uRiv:V(new THREE.Vector4(0,22,5,.055)),uDes:V(0)};
const RVG='uniform vec4 uRiv; uniform float uDes; float rvd(vec2 p){ return uRiv.x>.5&&p.x<48.?abs(p.y-(uRiv.y+uRiv.z*sin(p.x*uRiv.w+1.3)))-2.7:99.; }\n';
W.height=function(f){ const k=THREE.DataUtils.toHalfFloat; for(let j=0;j<HR;j++) for(let i=0;i<HR;i++){ const x=i-HR/2+.5, z=j-HR/2+.5, y=f(x,z), sl=Math.abs(f(x+1,z)-y)+Math.abs(f(x,z+1)-y), o=(j*HR+i)*4; hd[o]=k(y); hd[o+1]=k(sl); hd[o+2]=0; hd[o+3]=k(1); } ht.needsUpdate=true; };
const COM=RVG+`precision highp sampler2DArray; uniform sampler2DArray uAlb,uNrm; uniform sampler2D uMask; uniform float uT,uSnow,uWet,uCloud,uSeason,uCob,uHalf; uniform vec3 uSunDir,uLake; uniform vec4 uMapT; varying vec3 vWP;\n`+GX.NOISE+GX.CLOUDSH+`
vec3 L3(vec3 c){ return pow(c,vec3(2.2)); }
vec3 grassTone(vec2 p,out float dry){ float m=fbm2(p*.055), m2=vn(p*.23+9.); dry=smoothstep(.45,.72,m+.12*(m2-.5))*uMapT.a; vec3 t=uMapT.rgb*(.84+.34*m2); float aut=clamp(1.-abs(uSeason-2.),0.,1.); t=mix(t,t*vec3(1.22,1.02,.70),aut); return t; }`;
/* ---------- arazi ---------- */
W.terrain=function(){
  const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:1,metalness:0});
  m.onBeforeCompile=sh=>{ GX.bind(sh); Object.assign(sh.uniforms,u);
    sh.vertexShader='varying vec3 vWP; varying vec3 vWN;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n vWP=(modelMatrix*vec4(transformed,1.)).xyz; vWN=normalize(mat3(modelMatrix)*objectNormal);');
    sh.fragmentShader='varying vec3 vWN;\n'+COM+`
    struct S{ vec3 a; vec3 n; float r; };
    void smp(float L,vec2 p,float s,out vec3 a,out vec3 n,out float r){ vec2 q=p*s, q2=mat2(.8,-.6,.6,.8)*p*s*.37+.31; vec4 A=texture(uAlb,vec3(q,L)), B=texture(uAlb,vec3(q2,L)); vec3 N1=texture(uNrm,vec3(q,L)).xyz; a=L3(mix(A.rgb,B.rgb,.45)); n=vec3(N1.xy*2.-1.,N1.z); r=A.a; }\n`+sh.fragmentShader
     .replace('#include <map_fragment>',`vec2 p=vWP.xz; float dc=length(vWP-cameraPosition); vec3 mk=texture2D(uMask,p/${MW}.+.5).rgb; if(max(abs(p.x),abs(p.y))>${MW/2}.) mk=vec3(0.); float n1=fbm2(p*.9), n2=vn(p*3.1), dry; vec3 gt=grassTone(p,dry); vec3 a,n,ta,tn; float r,tr;
       smp(24.,p,.42,a,n,r); a*=gt; if(dry>.01){ smp(25.,p,.40,ta,tn,tr); a=mix(a,ta*uMapT.rgb*vec3(1.05,1.0,.9),dry*.8); }
       float ff=smoothstep(.12,.55,mk.b+(n1-.5)*.5); if(ff>.01){ smp(26.,p,.38,ta,tn,tr); a=mix(a,ta*vec3(.95,1.05,.85),ff*.82); n=mix(n,tn,ff); }
       float ld=min(length(p-uLake.xy)-uLake.z,rvd(p)); if(uDes>.5){ smp(27.,p,.33,ta,tn,tr); ta*=vec3(.94,.80,.58)*(.80+.3*fbm2(p*.05)); float oa=smoothstep(13.,5.,ld+(n1-.5)*7.); a=mix(ta,a*vec3(.95,1.1,.8),oa); n=mix(tn,n,oa); r=mix(tr,r,oa); }
       float sl=1.-normalize(vWN).y; float out_=smoothstep(uHalf+18.,uHalf+70.,max(abs(p.x),abs(p.y))); a*=mix(1.,.62,out_);
       float yd=smoothstep(.30,.62,mk.g+(n1-.5)*.55); if(yd>.01){ smp(11.,p,.48,ta,tn,tr); a=mix(a,ta*.92,yd*.85); n=mix(n,tn,yd); r=mix(r,tr,yd); }
       float sd=smoothstep(3.4,1.6,ld+(n1-.5)*1.6)*step(-3.,ld+30.); if(sd>.01){ smp(27.,p,.35,ta,tn,tr); float wetS=smoothstep(1.9,.6,ld); a=mix(a,ta*mix(vec3(.78,.72,.62),vec3(.30,.27,.22),wetS),sd); n=mix(n,tn,sd); r=mix(r,mix(.9,.35,wetS),sd); }
       float rk=smoothstep(.075,.17,sl+(n1-.5)*.07); if(rk>.01){ vec3 bw=pow(abs(vWN),vec3(4.)); bw/=bw.x+bw.y+bw.z; vec3 rc=L3(texture(uAlb,vec3(vWP.zy*.33,13.)).rgb)*bw.x+L3(texture(uAlb,vec3(p*.33,13.)).rgb)*bw.y+L3(texture(uAlb,vec3(vWP.xy*.33,13.)).rgb)*bw.z; a=mix(a,rc*vec3(.80,.77,.70),rk*.9); n=mix(n,texture(uNrm,vec3(p*.33,13.)).xyz*vec3(2.,2.,1.)-vec3(1.,1.,0.),rk); r=mix(r,.9,rk); }
       float rv=mk.r+(n1-.5)*.34+(n2-.5)*.10; float rd=smoothstep(.50,.66,rv); if(rd>.01){ float c1=smoothstep(.78,1.,mk.r); if(uCob>.5) smp(10.,p,.95,ta,tn,tr); else { smp(11.,p,.55,ta,tn,tr); ta*=mix(vec3(.80,.74,.66),vec3(1.16,1.08,.96),c1*.75+n2*.25); } a=mix(a,ta,rd); n=mix(n,tn*vec3(1.2,1.2,1.),rd); r=mix(r,tr,rd); a*=1.-.28*smoothstep(.0,.5,rd)*(1.-smoothstep(.5,1.,rd)); }
       a*=.80+.40*fbm2(p*.021+4.); float gao=n.z; diffuseColor.rgb=a; float tR=r;`)
     .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(mix(tR,tR*.42,uWet*.85),.06,1.);')
     .replace('#include <normal_fragment_maps>',`{ float fd=1.-smoothstep(30.,130.,dc)*.7; vec3 gN=normalize(vWN); vec3 T=normalize(vec3(1.,0.,0.)-gN*gN.x), B=cross(T,gN); vec3 wn=normalize(gN+(T*n.x+B*n.y)*1.05*fd); 
        float sn=smoothstep(.35,.62,wn.y*.75+n1*.35-rd*.12)*uSnow; diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.80,.85,.94),vec3(.60,.62,.66),max(rd*.55,yd*.3))*(.90+.14*n2),sn); roughnessFactor=mix(roughnessFactor,.62,sn); wn=normalize(mix(wn,gN,sn*.6)); normal=normalize((viewMatrix*vec4(wn,0.)).xyz); }`)
     .replace('#include <lights_fragment_begin>','#include <lights_fragment_begin>\n float cs=cloudSh(vWP,uSunDir); reflectedLight.directDiffuse*=cs*mix(1.,gao,.5); reflectedLight.directSpecular*=cs;')
     .replace('#include <aomap_fragment>','reflectedLight.indirectDiffuse*=gao; reflectedLight.indirectSpecular*=gao*.6;'); };
  m.customProgramCacheKey=()=>'TER4'; return m;
};
/* ---------- dağlar: kar, kaya, çayır geçişi gölgelendiricide ---------- */
W.mtn=function(){ const m=new THREE.MeshStandardMaterial({roughness:.95,metalness:0}); m.onBeforeCompile=sh=>{ GX.bind(sh); Object.assign(sh.uniforms,u);
  sh.vertexShader='varying vec3 vWP; varying vec3 vWN; varying float vLY;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n vWP=(modelMatrix*vec4(transformed,1.)).xyz; vWN=normalize(mat3(modelMatrix)*objectNormal); vLY=position.y;');
  sh.fragmentShader='varying vec3 vWN; varying float vLY;\n'+COM+'\n'+sh.fragmentShader.replace('#include <map_fragment>',`vec3 N0=normalize(vWN), bw=pow(abs(N0),vec3(4.)); bw/=bw.x+bw.y+bw.z; float s=.07; vec3 a=L3(texture(uAlb,vec3(vWP.zy*s,13.)).rgb)*bw.x+L3(texture(uAlb,vec3(vWP.xz*s,13.)).rgb)*bw.y+L3(texture(uAlb,vec3(vWP.xy*s,13.)).rgb)*bw.z; a*=mix(vec3(.62,.60,.58),vec3(1.02,.98,.92),fbm2(vWP.xz*.09+vWP.y*.16)*1.3); a*=.8+.35*vn(vec2(vWP.y*1.3,dot(vWP.xz,vec2(.2))));
    float nn=fbm2(vWP.xz*.12)*.7+fbm2(vWP.xz*.5)*.3; float gr=smoothstep(.16,.02,vLY+(nn-.5)*.34)*smoothstep(.45,.72,N0.y+nn*.2); gr=max(gr,smoothstep(.06,.0,vLY)); float dry; vec3 gt=grassTone(vWP.xz,dry); vec3 g=L3(vec3(.33,.42,.17))*gt*.72; g=mix(g,L3(vec3(.17,.26,.13))*.9,smoothstep(.45,.62,vn(vWP.xz*.22))*.75); g=mix(g,L3(vec3(.80,.66,.42))*(.8+.3*nn),uDes); a=mix(a,a*vec3(1.35,1.0,.68),uDes); a=mix(a,g,gr);
    float sn=max(smoothstep(.40,.56,vLY+(nn-.5)*.30)*smoothstep(.30,.62,N0.y+(nn-.5)*.5),uSnow*smoothstep(.3,.65,N0.y+(nn-.5)*.4))*(1.-uDes); a=mix(a,vec3(.86,.90,.97),sn); diffuseColor.rgb=a;`)
   .replace('#include <normal_fragment_maps>','{ vec3 q=texture(uNrm,vec3(vWP.xz*.09,13.)).xyz*2.-1.; normal=normalize(normal+(viewMatrix*vec4(q.x*.8,0.,q.y*.8,0.)).xyz*(1.-sn*.7)); }')
   .replace('#include <lights_fragment_begin>','#include <lights_fragment_begin>\n reflectedLight.directDiffuse*=cloudSh(vWP,uSunDir);'); }; m.customProgramCacheKey=()=>'MTN4'; return m; };
/* ---------- çim ---------- */
W.grass=function(count,area){
  const B=4, P=[],I=[],A=[]; let v=0; for(let b=0;b<B;b++){ const a=b/B*6.283+.4*b, ox=Math.cos(a)*.045, oz=Math.sin(a)*.045, w=.017, dx=Math.cos(a+1.3), dz=Math.sin(a+1.3), ln=.35+.25*(b%3), h=.72+.28*((b*7)%4)/3; [[-1,0],[1,0],[-.75,.5],[.75,.5],[0,1]].forEach(([s,t])=>{ P.push(ox+dx*w*s+Math.cos(a)*ln*t*t*.22,t*h,oz+dz*w*s+Math.sin(a)*ln*t*t*.22); A.push(t,b); }); I.push(v,v+1,v+3,v,v+3,v+2,v+2,v+3,v+4); v+=5; }
  const g=new THREE.InstancedBufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); g.setAttribute('normal',new THREE.Float32BufferAttribute(P.map((x,i)=>i%3===1?1:0),3)); g.setAttribute('aT',new THREE.Float32BufferAttribute(A,2)); g.setIndex(I); const o=new Float32Array(count*4); for(let i=0;i<count;i++){ o[i*4]=Math.random()*area; o[i*4+1]=Math.random()*area; o[i*4+2]=Math.random(); o[i*4+3]=Math.random(); } g.setAttribute('aO',new THREE.InstancedBufferAttribute(o,4)); g.instanceCount=count;
  const m=new THREE.MeshStandardMaterial({roughness:.9,metalness:0,side:THREE.DoubleSide});
  m.onBeforeCompile=sh=>{ GX.bind(sh); Object.assign(sh.uniforms,u,{uA:V(area)});
    sh.vertexShader=``+RVG+`attribute vec4 aO; attribute vec2 aT; uniform sampler2D uHt,uMask; uniform vec3 uFoc,uLake; uniform float uT,uWind,uA,uHalf,uGDist,uSnow; varying vec3 vWP; varying vec4 vG;\n`+GX.NOISE+'\n'+sh.vertexShader.replace('#include <begin_vertex>',`vec2 c=uFoc.xz; vec2 q=mod(aO.xy-c+uA*.5,uA)-uA*.5+c; vec4 H=texture2D(uHt,q/256.+.5); vec3 mk=texture2D(uMask,q/${MW}.+.5).rgb; float d=length(q-c);
      float s=smoothstep(uA*.5,uA*.36,d)*(1.-smoothstep(.10,.36,mk.r))*(1.-smoothstep(.18,.5,mk.g)*.94)*(1.-smoothstep(.25,.75,mk.b)*.7)*smoothstep(1.6,3.2,min(length(q-uLake.xy)-uLake.z,rvd(q)))*mix(1.,smoothstep(12.,4.,length(q-uLake.xy)-uLake.z),uDes)*(1.-smoothstep(.32,.6,H.y)); float cl=vn(q*.42), c2=vn(q*1.7+5.); s*=(.35+1.05*smoothstep(.2,.8,cl*.65+c2*.45)); s*=1.-uSnow*.8; float an=aO.z*6.283; mat2 R=mat2(cos(an),-sin(an),sin(an),cos(an)); vec3 transformed=position; transformed.xz=R*transformed.xz*(.8+.9*aO.w); float hh=(.13+.15*aO.w)*s; transformed*=vec3(min(1.,s*2.),hh,min(1.,s*2.));
      float ph=dot(q,vec2(.35,.27)); float w=(sin(uT*1.6+ph*1.3)*.5+.5)*.75+sin(uT*3.7+q.x*1.9+q.y*1.3)*.25; transformed.xz+=vec2(.8,.45)*w*aT.x*aT.x*hh*.55*uWind; transformed+=vec3(q.x,H.x-.012,q.y); vWP=transformed; vG=vec4(aT.x,aO.w,fract(aO.z*17.),s);`)
     .replace('#include <beginnormal_vertex>','vec3 objectNormal=vec3(0.,1.,0.);');
    sh.fragmentShader='varying vec4 vG;\n'+COM+'\n'+sh.fragmentShader.replace('#include <map_fragment>',`if(vG.w<.06) discard; float dry; vec3 gt=grassTone(vWP.xz,dry); vec3 a=L3(vec3(.37,.46,.17))*gt; a=mix(a,L3(vec3(.62,.56,.28)),dry*.75); a*=mix(.55,1.75,vG.x)*(.82+.36*vG.z); if(vG.z>.965&&vG.x>.55&&uSeason<1.6) a=vG.y<.35?vec3(.75,.55,.08):(vG.y<.7?vec3(.75,.72,.68):vec3(.45,.16,.5)); a=mix(a,vec3(.8,.85,.92),uSnow*vG.x*.8); diffuseColor.rgb=a;`)
     .replace('#include <normal_fragment_begin>','vec3 normal=normalize((viewMatrix*vec4(normalize(vec3((vG.z-.5)*.5,1.,(vG.y-.5)*.5)),0.)).xyz); vec3 geometryNormal=normal;')
     .replace('#include <lights_fragment_begin>','#include <lights_fragment_begin>\n float cs=cloudSh(vWP,uSunDir); reflectedLight.directDiffuse*=cs; reflectedLight.directSpecular*=0.; { float bk=pow(clamp(dot(normalize(vWP-cameraPosition),uSunDir)*.5+.5,0.,1.),4.); reflectedLight.directDiffuse+=diffuseColor.rgb*bk*cs*vG.x*.9; }')
     .replace('#include <aomap_fragment>','reflectedLight.indirectDiffuse*=mix(.45,1.,vG.x); reflectedLight.indirectSpecular*=.0;'); };
  m.customProgramCacheKey=()=>'GRS4'; const me=new THREE.Mesh(g,m); me.frustumCulled=false; me.receiveShadow=true; me.castShadow=false; return me;
};
/* ---------- su ---------- */
W.river=function(f,x0,x1,hw){ const P=[],I=[]; let n=0; for(let x=x0;x<=x1;x+=1.5){ for(const s of [-1,1]) P.push(x,0,f(x)+s*hw); if(n) I.push(n*2-2,n*2-1,n*2,n*2,n*2-1,n*2+1); n++; } const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); g.setIndex(I); return W.water(0,g); };
W.water=function(R,geo){
  const g=geo||new THREE.CircleGeometry(R,96,0,6.2832); if(!geo) g.rotateX(-Math.PI/2); const m=new THREE.ShaderMaterial({transparent:true,fog:true,uniforms:THREE.UniformsUtils.clone(THREE.UniformsLib.fog),
   vertexShader:'#include <fog_pars_vertex>\nvarying vec3 vWP; void main(){ vec4 mvPosition=modelViewMatrix*vec4(position,1.); vWP=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}',
   fragmentShader:(geo?'#define RIV\n':'')+RVG+`uniform float uT,uCloud,uNight,uWet; uniform vec3 uSunDir,uSunCol,uSkyH,uSkyZ,uLake; varying vec3 vWP;\n#include <fog_pars_fragment>\n`+GX.NOISE+GX.CLOUDSH+`
   float wv(vec2 p){
#ifdef RIV
 p.x-=uT*1.15; p.x*=.75;
#endif
 return vn(p*1.3+vec2(uT*.35,uT*.22))*.5+vn(p*2.9-vec2(uT*.42,-uT*.3))*.28+vn(p*6.3+vec2(-uT*.7,uT*.5))*.14; }
   void main(){ vec2 p=vWP.xz; float ld=uLake.z-length(p-uLake.xy)+(vn(p*.7)-.5)*.9; 
#ifdef RIV
 if(length(p-uLake.xy)<uLake.z+.3) discard; ld=.45-rvd(p)+(vn(p*.7)-.5)*.6;
#endif
 float dp=smoothstep(-1.4,6.,ld); float e=.09; float h=wv(p); float wd=length(cameraPosition-vWP), wf=1./(1.+wd*wd*.0022); vec3 n=normalize(vec3((h-wv(p+vec2(e,0.)))*1.1*wf,1.*.6,(h-wv(p+vec2(0.,e)))*1.1*wf)); vec3 v=normalize(cameraPosition-vWP); float fr=.025+.975*pow(1.-max(dot(n,v),0.),5.); vec3 r=reflect(-v,n); r.y=abs(r.y); vec3 sky=mix(uSkyH,uSkyZ,pow(r.y,.55)); float cs=cloudSh(vWP,uSunDir);
     vec3 lit=uSunCol*max(uSunDir.y,0.)*cs+uSkyZ*.35; vec3 deep=vec3(.010,.055,.075), sh=vec3(.09,.21,.17); vec3 c=mix(sh,deep,dp)*lit*1.5; c+=pow(max(0.,h-.42),2.)*vec3(.15,.4,.35)*lit*(1.-dp*.4)*wf; c=mix(c,sky,fr*.9); float sp=pow(max(dot(r,uSunDir),0.),mix(90.,260.,wf)); c+=uSunCol*sp*7.*cs+uSunCol*pow(max(dot(r,uSunDir),0.),24.)*.10*cs;
     float fo=smoothstep(.34,.0,abs(ld+.55+sin(uT*.9+vn(p*.5)*6.)*.22)-.02)*smoothstep(.42,.62,vn(p*3.3+uT*.25)+.12); c=mix(c,(uSunCol*.55+uSkyH*.5)*.9,fo*.75); float a=smoothstep(-1.25,-.35,ld)*mix(.70,.97,dp); gl_FragColor=vec4(c,max(a,fo*.7*step(-1.3,ld)));\n#include <fog_fragment>\n}`});
  ['uT','uCloud','uNight','uWet','uSunDir','uSunCol','uSkyH','uSkyZ'].forEach(k=>m.uniforms[k]=U[k]); m.uniforms.uLake=u.uLake; m.uniforms.uRiv=u.uRiv; m.uniforms.uDes=u.uDes; if(geo) m.side=THREE.DoubleSide; const me=new THREE.Mesh(g,m); me.renderOrder=2; return me;
};
/* ---------- savaş sisi: hareketli bulut örtüsü ---------- */
W.fow=function(tex,size){ const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{tF:V(tex),uT:U.uT,uSkyH:U.uSkyH,uSunCol:U.uSunCol,uNight:U.uNight,uSz:V(size)},vertexShader:'varying vec2 vUv; varying vec3 vWP; void main(){ vUv=uv; vWP=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vWP,1.); }',
  fragmentShader:'varying vec2 vUv; varying vec3 vWP; uniform sampler2D tF; uniform float uT,uNight,uSz; uniform vec3 uSkyH,uSunCol;\n'+GX.NOISE+`void main(){ vec2 p=vWP.xz; vec2 w=vec2(fbm2(p*.16+uT*.03),fbm2(p*.16+7.-uT*.024))-.5; float a=texture2D(tF,vUv+w*.035).a; float n=fbm2(p*.11+w*1.2+vec2(uT*.018,0.)), n2=fbm2(p*.11+w*1.2+vec2(uT*.018+.16,.12)); a=smoothstep(.12,.80,a+(n-.5)*.42*step(.02,a)); float ed=smoothstep(0.,.035,min(min(vUv.x,1.-vUv.x),min(vUv.y,1.-vUv.y))); vec3 c=uSkyH*(.42+.42*n)+uSunCol*clamp((n-n2)*2.6+.12,0.,.6)*.5; gl_FragColor=vec4(c,a*.985*ed); }`}); return m; };
/* ---------- alev & duman ---------- */
let fm=null; W.flame=function(){ fm=fm||new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,uniforms:{uT:U.uT},vertexShader:'varying vec2 vUv; varying float vS; void main(){ vUv=uv; vec4 c=modelMatrix*vec4(0.,0.,0.,1.); vS=fract(c.x*3.7+c.z*1.3); vec3 sc=vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),1.); vec4 v=viewMatrix*c; vec3 up=(viewMatrix*vec4(0.,1.,0.,0.)).xyz; v.xyz+=vec3(1.,0.,0.)*position.x*sc.x*1.7+up*position.y*sc.y*1.35; gl_Position=projectionMatrix*v; }',fragmentShader:'varying vec2 vUv; varying float vS; uniform float uT;\n'+GX.NOISE+'void main(){ vec2 p=vUv; float n=fbm2(vec2(p.x*3.+vS*9.,p.y*2.6-uT*2.4-vS*5.)); float x=abs(p.x-.5+(n-.5)*.42*p.y)*2.; float f=1.-smoothstep(0.,1.,x/(.72*pow(1.-p.y,.7)+.04)); f*=smoothstep(0.,.10,p.y)*smoothstep(.55,.2,p.y-n*.75+.05*0.); f=clamp(f*1.5,0.,1.); vec3 c=mix(vec3(2.6,.35,.03),mix(vec3(4.4,1.7,.25),vec3(5.5,3.9,1.4),smoothstep(.55,1.,f)),smoothstep(.15,.6,f)); gl_FragColor=vec4(c*f,1.); }'}); const o=new THREE.Mesh(new THREE.PlaneGeometry(2,1),fm); o.renderOrder=6; o.frustumCulled=false; return o; };
let dt_=null; W.dot=function(){ if(dt_) return dt_; const c=document.createElement('canvas'); c.width=c.height=32; const x=c.getContext('2d'), g=x.createRadialGradient(16,16,0,16,16,15); g.addColorStop(0,'rgba(255,255,255,1)'); g.addColorStop(.5,'rgba(255,255,255,.8)'); g.addColorStop(1,'rgba(255,255,255,0)'); x.fillStyle=g; x.fillRect(0,0,32,32); return dt_=new THREE.CanvasTexture(c); };
let st=null; W.smokeTex=function(){ if(st) return st; const c=document.createElement('canvas'); c.width=c.height=128; const x=c.getContext('2d'); for(let i=0;i<34;i++){ const a=Math.random()*6.28, r=Math.random()*30, X=64+Math.cos(a)*r, Y=64+Math.sin(a)*r, R=16+Math.random()*20, g=x.createRadialGradient(X,Y,0,X,Y,R), v=200+Math.random()*55|0; g.addColorStop(0,`rgba(${v},${v},${v},.20)`); g.addColorStop(1,`rgba(${v},${v},${v},0)`); x.fillStyle=g; x.fillRect(0,0,128,128); } return st=new THREE.CanvasTexture(c); };
W.puff=function(){ return new THREE.Sprite(new THREE.SpriteMaterial({map:W.smokeTex(),transparent:true,opacity:0,depthWrite:false,color:0xb8b4ae,fog:true})); };
})();
