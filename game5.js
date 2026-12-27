/* =========================================================
   KINGDOM 5 — üretim zincirleri, halk sınıfları, nehir, unvanlar, yeni birlikler, olaylar
   index.html içindeki ana betikten sonra yüklenir.
   ========================================================= */
/* ---------- mallar ---------- */
const GOODS=['plank','block','ale','wool','cloth','arms'];
const GN={plank:'Kereste',block:'Taş blok',ale:'Bira',wool:'Yün',cloth:'Kumaş',arms:'Silah',wood:'Odun',stone:'Taş',food:'Yiyecek',iron:'Demir',gold:'Altın'};
const GP={plank:'p:plankst',block:'p:blocks',ale:'p:ale',wool:'p:wool',cloth:'p:bolts',arms:'p:arms'};
Object.assign(RI,{plank:'📏',block:'🧱',ale:'🍺',wool:'🧶',cloth:'🧵',arms:'🗡️'});
CAPK.push(...GOODS);
function ensureGoods(){ if(S&&S.res) for(const k of GOODS) if(!(S.res[k]>=0)) S.res[k]=0; }
Object.assign(B,{
  sawmill:  {n:'Biçki Evi',   ic:'🪚', cost:{wood:70,stone:20},           era:1,s:1,hp:140,bt:6, d:'Odunu keresteye çevirir. Kereste, 3. seviye ve üstü yükseltmeler için gerekir.'},
  stonecut: {n:'Taşçı',       ic:'🧱', cost:{wood:60,stone:60},           era:1,s:1,hp:160,bt:7, d:'Taşı yontup blok yapar. Blok, 4. seviye yükseltmeler, Katedral, Saray ve Harika için gerekir.'},
  brewery:  {n:'Bira İmalathanesi',ic:'🍺',cost:{wood:80,stone:40},       era:1,s:1,hp:140,bt:7, d:'Yiyecekten bira yapar. Bira hanlarda satılır (altın ve refah), Tüccar evleri bira ister.'},
  fold:     {n:'Koyun Ağılı', ic:'🐑', cost:{wood:45,food:30},            era:1,s:1,hp:90, bt:4, d:'Koyunlardan yün ve biraz yiyecek verir. Yün, Dokumacı için gerekir.'},
  weaver:   {n:'Dokumacı',    ic:'🧵', cost:{wood:90,stone:40},           era:2,s:1,hp:140,bt:8, d:'Yünden kumaş dokur. Tüccar ve Soylu evleri kumaş ister; kumaş halkı kışın sıcak tutar.'},
  armory:   {n:'Silahhane',   ic:'🗡️', cost:{wood:100,stone:120},         era:2,s:1,hp:260,bt:9, d:'Demir ve keresteden silah döver. Arbaletli ve Kraliyet Muhafızı silah ister. Yeni askerler seviye başına %4 daha sert vurur.'},
  watermill:{n:'Su Değirmeni',ic:'💧', cost:{wood:90,stone:60},           era:1,s:1,hp:150,bt:7, d:'Göl ya da nehir kıyısına kurulur. Değirmenle aynı işi yapar ama 14 birim uzaktaki çiftliklere yetişir.'},
  monastery:{n:'Manastır',    ic:'📿', cost:{wood:180,stone:260,gold:80}, era:2,s:2,hp:480,bt:22,d:'Keşişler az miktarda bira yapar ve kitap yazar: araştırmalar seviye başına %4 ucuzlar, refah artar. Soylu evler için gerekir (ya da Katedral). 2×2.'},
  court:    {n:'Adliye',      ic:'⚖️', cost:{wood:80,stone:150,gold:60},  era:2,s:1,hp:260,bt:12,d:'Hırsızlığı önler ve refahı artırır. Soylu evler için gerekir.'},
  plaza:    {n:'Pazar Meydanı',ic:'🎪',cost:{wood:100,stone:120,gold:40}, era:1,s:2,hp:260,bt:12,d:'Büyük meydan: Pazar gibi altın kazandırır, takas kurunu iyileştirir ve refahı artırır. 2×2.'},
  bridge:   {n:'Köprü',       ic:'🌉', cost:{wood:80},                    era:0,s:1,hp:400,bt:6, d:'Nehrin üstüne kurulur: halkın ve askerlerin geçer, ama düşman da geçer! Yıkarsan düşman sığ geçitlere dolanır. Kale Çağı’nda taş köprü olur.',passive:1}
});
ORDER.push('sawmill','stonecut','brewery','fold','weaver','armory','watermill','monastery','court','plaza','bridge');
{ const C=id=>CATS.find(c=>c.id===id).items; C('prod').splice(7,0,'watermill'); C('prod').push('fold');
  CATS.splice(2,0,{id:'craft',ic:'🏭',n:'Zanaat',items:['sawmill','stonecut','brewery','weaver','armory']}); CATI.craft='b:sawmill';
  C('town').push('monastery','court','plaza'); CATS.find(c=>c.id==='tool').items.splice(1,0,'bridge'); }
Object.assign(VSLOTS,{sawmill:2,stonecut:2,brewery:1,fold:1,weaver:1,armory:1,monastery:1,watermill:1,plaza:2});
Object.assign(V_JOB,{sawmill:'Bıçkıcı',stonecut:'Taş ustası',brewery:'Biracı',fold:'Çoban',weaver:'Dokumacı',armory:'Silah ustası',monastery:'Keşiş',watermill:'Değirmenci',plaza:'Tüccar'});
Object.assign(B.wonder.cost,{block:40,plank:40}); Object.assign(B.palace.cost,{block:20,plank:20}); Object.assign(B.cathedral.cost,{block:15});
if(typeof BCOL!=='undefined') Object.assign(BCOL,{sawmill:'#c98a4a',stonecut:'#b9b9b2',brewery:'#d9a441',fold:'#8fbf6a',weaver:'#7a9ad9',armory:'#8a8f9a',monastery:'#e8dcc0',court:'#e8e8f0',plaza:'#e0c060',watermill:'#6ab0d0',bridge:'#a8794a'});
/* girdi → çıktı (saniyede, 1 seviye) */
const CONV={sawmill:{i:{wood:.8},o:{plank:.36}},stonecut:{i:{stone:.65},o:{block:.28}},brewery:{i:{food:.55},o:{ale:.30}},fold:{i:{},o:{wool:.26,food:.35}},weaver:{i:{wool:.26},o:{cloth:.20}},armory:{i:{iron:.20,plank:.08},o:{arms:.14}},monastery:{i:{},o:{ale:.12}}};
const RESERVE={food:60,wood:25,stone:20};
const scMode=()=>(S.mode||'').startsWith('sc_');

{ const f=resCap; resCap=k=>{ if(!GOODS.includes(k)) return f(k); if(!S||S.mode==='sandbox') return 1e9; return 120+60*S.era+lvSum('storage')*100; }; }
canAfford=c=>{ for(const k in c) if(!((S.res[k]||0)>=c[k])) return false; return true; };
{ const f=pay; pay=c=>{ ensureGoods(); f(c); }; }
{ const f=freshState; freshState=()=>{ const s=f(); for(const k of GOODS) s.res[k]=0; s.v5=1; s.title=0; return s; }; }
{ const f=upCost; upCost=b=>{ const c=f(b); if(scMode()) return c; const m=b.s||1; if(b.lvl>=2) c.plank=(6*(b.lvl-1)+2)*m; if(b.lvl>=3) c.block=(5*(b.lvl-2)+1)*m; return c; }; }
{ const f=reqOk; reqOk=k=>k==='bridge'?RV.on:f(k); const g=reqTxt; reqTxt=k=>k==='bridge'?(RV.on?'':'Nehir Vadisi'):g(k); }
{ const f=techCost; techCost=t=>{ const c=f(t), d=Math.min(.2,.04*lvSum('monastery')); if(!d) return c; const o={}; for(const k in c) o[k]=Math.ceil(c[k]*(1-d)); return o; }; }
{ const f=marketCount; marketCount=()=>f()+lvSum('plaza')*2; }
{ const f=armyCap; armyCap=()=>f()+2*(S.title||0); }
EXCH.push({l:'Kereste sat',give:{plank:20},get:{gold:32}},{l:'Blok sat',give:{block:20},get:{gold:44}},{l:'Bira sat',give:{ale:20},get:{gold:40}},{l:'Kumaş sat',give:{cloth:20},get:{gold:60}},{l:'Silah sat',give:{arms:10},get:{gold:55}},{l:'Kereste al',give:{gold:60},get:{plank:20}},{l:'Blok al',give:{gold:80},get:{block:20}});

/* ---------- lojistik: depoya uzaklık ---------- */
const DEPOT={hall:1,storage:1,granary:1,harbor:1};
function depotOf(b){ let best=null,bd=1e9; for(const q of blds){ if(!DEPOT[q.type]||q.prog<1||q===b) continue; const d=Math.hypot(q.cx-b.cx,q.cz-b.cz)-q.s; if(d<bd){ bd=d; best=q; } } return best?[best,Math.max(0,bd)]:null; }
{ const f=assignWorkers; assignWorkers=()=>{ f(); for(const b of blds){ if(!VSLOTS[b.type]) continue; const q=depotOf(b); b.dep=q&&q[0]; b.dd=q?q[1]:0; b.lg=clamp(1.08-.013*Math.max(0,(b.road?b.dd*.6:b.dd)-5),.78,1.08); } }; }
{ const f=staff; staff=b=>f(b)*(VSLOTS[b.type]?(b.lg||1):1); }

/* ---------- halk sınıfları ---------- */
const CLS5=[{n:'Köylü',ic:'🧑‍🌾',cap:0,g:0},{n:'Zanaatkâr',ic:'🔨',cap:1,g:.05},{n:'Tüccar',ic:'🧺',cap:3,g:.15},{n:'Soylu',ic:'👑',cap:5,g:.32}];
function classWant(b){
  const hl=b.hl||1, L=b.lvl||1; if(!(L>=2&&hl>=2&&cnt('bakery'))) return 0;
  if(!(L>=3&&S.res.ale>.5&&S.res.cloth>.5)) return 1;
  if(!(L>=4&&hl>=3&&cnt('court')&&(cnt('monastery')||cnt('cathedral')))) return 2; return 3;
}
function classNext(b){ const c=b.cls||0; if(c>=3) return 'En üst sınıf. Bira ve kumaş bitmesin.'; return ['Zanaatkâr için: ev Sv2, yakında 2 ihtiyaç, bir Fırın','Tüccar için: ev Sv3, depoda bira ve kumaş','Soylu için: ev Sv4, konak (4 ihtiyaç), Adliye, Manastır ya da Katedral'][c]; }
function classTick(){
  for(const b of blds){ if(b.type!=='house'||b.prog<1) continue; const c=b.cls||0, w=classWant(b); b.ct=w>c?Math.max(0,b.ct||0)+1:w<c?Math.min(0,b.ct||0)-1:0;
    if(b.ct>=12){ b.cls=c+1; b.ct=0; floatText(b.cx,(b.h||2)+.6,b.cz,CLS5[b.cls].ic+' '+CLS5[b.cls].n,'#ffe08a'); burst(b.cx,2,b.cz,[0xffd54a,0xffffff],8,3,.14,.7); S.cl1=S.cl1||{}; if(!S.cl1[b.cls]){ S.cl1[b.cls]=1; toast(`🏘️ İlk ${CLS5[b.cls].n} evi! Bu sınıf daha çok nüfus ve vergi getirir.`,'good'); sfx('coins2',.4); } }
    else if(b.ct<=-30){ b.cls=c-1; b.ct=0; floatText(b.cx,(b.h||2)+.6,b.cz,'▼ '+CLS5[b.cls].n,'#ffb0a0'); if(!classTick.m||S.time-classTick.m>60){ classTick.m=S.time; toast('🏘️ İhtiyaçları karşılanmayan evler sınıf düşüyor (📦 Mallar ve Halk).','bad'); } } }
}
function classCount(){ const n=[0,0,0,0]; for(const b of blds) if(b.type==='house'&&b.prog>=1) n[b.cls||0]++; return n; }

/* ---------- unvanlar ---------- */
const TITLES=[{n:'Lord',p:0},{n:'Kont',p:60},{n:'Dük',p:140},{n:'Kral',p:260},{n:'İmparator',p:420}];
function prestige(){ let p=Math.floor(S.pop); for(const b of blds) if(b.prog>=1&&!NOLVL[b.type]) p+=(b.lvl||1)-1; const c=classCount(); p+=c[1]+c[2]*2+c[3]*4+S.wave*2+(S.bossKills||0)*5+(S.dragonKills||0)*8+S.era*10; p+=((S.world||[]).filter(x=>x.own).length)*8+(S.won?40:0)+lvSum('wonder')*15; return p; }
function titleTick(){ const p=S.pres=prestige(); let t=S.title||0; while(t<4&&p>=TITLES[t+1].p) t++; if(t>(S.title||0)){ S.title=t; const g=100*t; S.res.gold+=g; banner(TITLES[t].n.toLocaleUpperCase('tr-TR'),'Yeni unvanın: vergi +%'+(5*t)+', ordu sınırı +'+(2*t)); toast(`👑 Artık bir ${TITLES[t].n}sun! +${g} altın hediye, vergi +%${5*t}, ordu sınırı +${2*t}.`.replace('Lordsun','Lordsun'),'good'); if(SB.j_ach) jingle('j_ach',.4); } }

/* ---------- üretim ---------- */
{ const f=calcRates; calcRates=function(){
  ensureGoods(); const r=f(); for(const k of GOODS) r[k]=0;
  const hm=happyMult()*(S.time<S.plagueUntil?.8:1)*lawProd(), have=k=>(S.res[k]||0)-(RESERVE[k]||0);
  for(const b of blds){ if(b.prog<1) continue; const m=1+.15*b.tier;
    if(b.type==='plaza') r.gold+=(.8+S.pop*.014)*m*staff(b)*(has('trade')?1.5:1)*hm;
    const c=CONV[b.type]; if(!c) continue; b.st='';
    if(b.off){ b.st='durduruldu'; b.k5=0; continue; }
    let k=staff(b)*m*hm; const o0=Object.keys(c.o)[0]; if(S.res[o0]>=resCap(o0)-.5){ b.st='depo dolu'; b.k5=0; continue; }
    for(const q in c.i) if(have(q)<=0&&r[q]<c.i[q]*k){ k=0; b.st=GN[q]+' bekliyor'; break; }
    b.k5=k; if(!k) continue; for(const q in c.i) r[q]-=c.i[q]*k; for(const q in c.o) r[q]+=c.o[q]*k; }
  let cap=0; const n=classCount(); n.forEach((q,i)=>{ cap+=q*CLS5[i].cap; r.gold+=q*CLS5[i].g*[.5,1,1.8][S.tax]; }); popCap+=cap;
  r.ale-=.018*n[2]+.03*n[3]; r.cloth-=.010*n[2]+.02*n[3]; if(season()===3&&S.pop>25&&S.res.cloth>0) r.cloth-=.0012*S.pop;
  const tv=cnt('tavern'); if(tv&&S.res.ale>0){ r.ale-=.04*tv; r.gold+=.32*tv; }
  if(S.title&&r.gold>0) r.gold*=1+.05*S.title; return r; }; }
let t5=0;
{ const f=economy; economy=function(dt){ f(dt); for(const k of GOODS.concat('wood','stone','iron')) if(S.res[k]<0) S.res[k]=0; t5+=dt; if(t5>=1){ t5=0; classTick(); titleTick(); crimeTick(); } }; }
function happyExtra(add){
  if(cnt('tavern')&&S.res.ale>.5) add('Hanlarda taze bira',6);
  if(S.res.cloth>.5) add('Kumaş ve giysi',4); else if(season()===3&&S.era>=2&&S.pop>30) add('Kışlık giysi yok',-4);
  const c=lvSum('court'); if(c) add('Adalet (Adliye)',Math.min(8,3+c)); else if(S.pop>=40&&S.era>=2) add('Hırsızlık (Adliye yok)',-4);
  const m=lvSum('monastery'); if(m) add('Manastır',Math.min(9,4+m)); const p=lvSum('plaza'); if(p) add('Pazar Meydanı',Math.min(9,4+p));
}
function crimeTick(){ if(S.mode==='sandbox'||scMode()||S.pop<40||S.era<2||cnt('court')) return; S.crT=(S.crT===undefined?100:S.crT)-1; if(S.crT>0) return; S.crT=110+Math.random()*80; const g=Math.min(180,Math.floor(S.res.gold*.06)); if(g<5) return; S.res.gold-=g; toast(`🦹 Hırsızlar hazineden ${g} altın çaldı! Adliye kurarsan hırsızlık biter.`,'bad'); }

/* ---------- haritalar ---------- */
function mapSetup(){ RV.on=S.map==='river'; RV.bridges=[]; if(W4.riverMesh) W4.riverMesh.visible=RV.on; }
{ const f=season; season=function(){ const k=f(); if(S.map==='snow') return [3,0,2,3][k]; if(S.map==='desert') return [1,1,2,1][k]; return k; }; }
{ const f=farmSeasonMul; farmSeasonMul=function(b){ let m=f(); if(S.map==='desert'){ m=(S.time<(S.droughtUntil||0)?.5:1)*(b&&inLake(b.cx,b.cz,11)?1.35:.6); } return m; }; }
{ const f=applySeasonVisuals; applySeasonVisuals=function(se){ f(se); if(S.map==='snow'&&se!==3) KR.snowTarget=.42; if(S.map==='desert'){ KR.snowTarget=0; KR.seasonTarget=1; } }; }
{ const f=buildMapDecor; buildMapDecor=function(){ f(); if(!RV.on||!(window.KR&&KR.ready)) return; const r=mulberry32(771);
  for(const fx of RV.fords) for(let k=0;k<16;k++){ const x=fx+(r()-.5)*(k<9?7:5.5), q=(r()-.5)*(k<9?10:7), z=RV.f(x)+q; if(Math.abs(x-fx)<1.1&&k>=9) continue; const o=KR.part('rock|'+(k%5)); if(!o) continue; o.scale.setScalar(.32+r()*.5); o.rotation.y=r()*6; o.position.set(x,Math.max(-.6,hgt(x,z))-.06,z); scene.add(o); mapDecor.push(o); }
  for(let k=0;k<46;k++){ const x=-46+r()*78, s=r()<.5?-1:1, z=RV.f(x)+s*(4.3+r()*1.5); if(RV.fords.some(f=>Math.abs(f-x)<4)) continue; const o=k%3?KR.get('nature/plant_bush'):KR.part('rock|'+(k%5)); if(!o) continue; o.scale.setScalar(k%3?1.6+r():.5+r()*.5); o.rotation.y=r()*6; o.position.set(x,hgt(x,z)-.05,z); scene.add(o); mapDecor.push(o); } }; }
/* köprü */
function bridgeOk(i,j){ if(!RV.on||i<2||i>N-3) return false; const p=tileToWorld(i,j); if(Math.abs(p.z-RV.f(p.x))>1.05||Math.hypot(p.x-LAKE.x,RV.f(p.x)-LAKE.z)<LAKE.r+5) return false; if(RV.fords.some(f=>Math.abs(f-p.x)<4.5)||RV.bridges.some(b=>Math.abs(b.cx-p.x)<3.5)) return false; const o=occ[i][j]; return !o||o.kind!=='bld'; }
function bridgeTiles(b,fn){ for(let j=0;j<N;j++){ const z=(j-N/2+.5)*T; if(Math.abs(z-b.cz)<3.4) fn(b.i,j); } }
{ const f=placeBuilding; placeBuilding=function(type,i,j,tier,instant){ if(type==='bridge') placeRot=0; const b=f(type,i,j,tier,instant);
  if(type==='bridge'){ RV.bridges.push(b); bridgeTiles(b,(a,c)=>{ const o=occ[a][c]; if(o&&o.kind!=='bld') o.kind==='road'?removeRoad(a,c):removeNode(a,c,false); occ[a][c]={kind:'bld',b}; }); }
  if(type==='watermill'){ let dx=LAKE.x-b.cx, dz=LAKE.z-b.cz; if(RV.on&&RV.d(b.cx,b.cz)<Math.hypot(dx,dz)-LAKE.r){ dx=0; dz=RV.f(b.cx)-b.cz; } b.mesh.rotation.y=Math.atan2(-dz,dx); }
  return b; };
  const g=destroyBuilding; destroyBuilding=function(b){ g(b); if(b.type==='bridge'){ const k=RV.bridges.indexOf(b); if(k>=0) RV.bridges.splice(k,1); bridgeTiles(b,(a,c)=>{ if(occ[a][c]&&occ[a][c].b===b) occ[a][c]=null; }); } }; }
/* birlikler suyu geçitten geçer */
function routeWater(u,x,z,tx,tz){
  if(!RV.on||u.fly) return null; const f=RV.f(x), a=z>f?1:-1, b=tz>RV.f(tx)?1:-1; let best=null, bd=1e9;
  if(x>50){ if(a===b||tx>50) return null; return [66,RV.f(47)+b*20]; }
  const band=Math.abs(z-f)<4;
  if(band){ for(const cx of RV.fords.concat(RV.bridges.filter(q=>q.prog>=1).map(q=>q.cx))) if(Math.abs(cx-x)<2.4) return [cx,RV.f(cx)+b*6]; return null; }
  if(a===b) return null;
  const c=(cx,ex)=>{ const zf=RV.f(cx), d=Math.hypot(x-cx,z-zf-a*5.4)+Math.hypot(tx-cx,tz-zf-b*5.4)+ex; if(d<bd){ bd=d; best=cx; } };
  RV.fords.forEach(q=>c(q,5)); RV.bridges.forEach(q=>{ if(q.prog>=1) c(q.cx,0); }); c(66,24);
  const zf=RV.f(best); if(best===66) return [66,zf+a*20]; if(Math.abs(x-best)<.9&&Math.abs(z-zf)<7) return [best,zf+b*6]; return [best,zf+a*5.4];
}
function keepShore(u,px,pz){
  if(u.fly) return; const p=u.mesh.position; const R=LAKE.r+1.2, dx=p.x-LAKE.x, dz=p.z-LAKE.z, d=Math.hypot(dx,dz);
  if(d<R&&d>.1){ const d0=Math.hypot(px-LAKE.x,pz-LAKE.z); if(d0>=R-.35){ const nx=dx/d, nz=dz/d, mx=p.x-px, mz=p.z-pz, L=Math.hypot(mx,mz), cr=nx*mz-nz*mx; u._sd=u._sd&&performance.now()-u._sdT<4000?u._sd:(cr>=0?1:-1); u._sdT=performance.now(); const x=LAKE.x+nx*R-nz*u._sd*L*.9, z=LAKE.z+nz*R+nx*u._sd*L*.9; p.x=x; p.z=z; } }
  if(RV.on&&p.x<50){ const q=RV.d(p.x,p.z); if(q<4.1&&RV.d(px,pz)>=4&&!RV.fords.some(f=>Math.abs(f-p.x)<2.4)&&!RV.bridges.some(b=>b.prog>=1&&Math.abs(b.cx-p.x)<1.3)){ const f=RV.f(p.x), s=pz>RV.f(px)?1:-1; p.z=f+s*4.15; } }
}

/* ---------- yeni birlikler ---------- */
Object.assign(UNITS,{
  xbow: {n:'Arbaletli',ic:'🎯',cost:{wood:30,gold:35,arms:2},era:2,time:10,hp:80,dmg:11,spd:3.5,range:11,at:['barracks','armory']},
  scout:{n:'Keşifçi',  ic:'🏇',cost:{food:45,gold:30},era:1,time:7,hp:95,dmg:9,spd:8.6,range:0,at:['barracks','stable']},
  guard:{n:'Kraliyet Muhafızı',ic:'🛡️',cost:{gold:90,arms:5,cloth:2},era:2,time:16,hp:280,dmg:25,spd:4.0,range:0,at:['castle','palace']}
});
Object.assign(CLS_S,{xbow:'rng',scout:'cav',guard:'inf'}); Object.assign(UROLE,{xbow:'xbow',scout:'archer',guard:'knight'});
{ const f=makeSoldierMesh; makeSoldierMesh=function(kind,col){ if(KRU()){ const team=col||0x2a5db0, tint=col?(col|0x505050):0; let g=null;
    if(kind==='xbow') g=krUnit('xbow',{tint}); else if(kind==='scout') g=krMounted('archer',{scale:.5,tint},0x8a6a44,0x3a6a3a,1.0); else if(kind==='guard'){ g=krUnit('knight',{scale:.72,tint}); if(g){ const c=KR.part&&KR.part('p|flag'); } }
    if(g) return g; } return f({xbow:'archer',scout:'knight',guard:'spear'}[kind]||kind,col); };
  const h=spawnSoldier; spawnSoldier=function(k,b,o){ const u=h(k,b,o), a=lvSum('armory'); if(a&&u){ u.dmg*=1+Math.min(.2,.04*a); } return u; }; }

/* ---------- kadim bosslar ---------- */
const ANC=['Karakurt','Gökyaran','Demirpençe','Kan Hanı','Buz Yürek','Kül Efendisi'];
{ const f=spawnWave; spawnWave=function(){ const w0=S.wave; f(); if(S.wave===w0||S.wave%10||scMode()) return; const e0=enemies.find(e=>!e.fly&&e.hp>0); if(!e0) return; const k=['warlord','troll','necro'][Math.floor(S.wave/10)%3]; addEnemy(k,e0.mesh.position.x+2,e0.mesh.position.z,0,S.wave,3); const b=enemies[enemies.length-1]; b.hp*=.7; b.maxhp=b.hp; b.rew=400; b._ann=1; b.anc=ANC[Math.floor(Math.random()*ANC.length)]; setTimeout(()=>{ banner('🔥 KADİM '+b.anc.toLocaleUpperCase('tr-TR'),'Her 10 dalgada bir gelen efsane düşman!'); sfx('bell',.7); },2600); }; }

/* ---------- yeni karar olayları ---------- */
const DEC5=[
  ()=>{ const av=soldiers.filter(u=>!u.ally&&u.kind!=='hero'); if(av.length<5) return false; askDialog('✝️','Sefer çağrısı','Uzak diyardaki müttefikler yardım istiyor. 4 askerini 3 dakikalığına yollarsan ganimetle dönerler (biri dönmeyebilir).',[{label:'⚔️ 4 asker yolla',fn:()=>{ const l=soldiers.filter(u=>!u.ally&&u.kind!=='hero').slice(0,4); S.crus={t:S.time+180,k:l.map(u=>u.kind)}; l.forEach(u=>{ scene.remove(u.mesh); scene.remove(u.bar); if(u.ring) scene.remove(u.ring); soldiers.splice(soldiers.indexOf(u),1); }); toast('⚔️ 4 asker sefere çıktı. 3 dakika sonra dönecekler.','good'); }},{label:'Kalsınlar',fn:()=>{ S.kd.forEach(k=>k.rel=clamp(k.rel-4,-100,100)); }}]); },
  ()=>{ const g=Math.max(60,Math.floor(S.res.gold*.25)); askDialog('📯','Yüce Kral’ın vergisi',`Yüce Kral’ın elçisi ${g} altın vergi istiyor. Ödersen gözüne girersin; reddedersen halk seni över ama ticaret bir süre zayıflar.`,[{label:'🪙 Öde',cost:{gold:g},fn:()=>{ S.kd.forEach(k=>k.rel=clamp(k.rel+10,-100,100)); toast('📯 Vergi ödendi: bütün krallıklarla ilişki +10.','good'); }},{label:'✊ Reddet',fn:()=>{ S.festUntil=S.time+45; S.px=S.px||{wood:1,stone:1,food:1}; for(const k in S.px) S.px[k]=.75; toast('✊ Halk alkışlıyor! Ama pazar fiyatları düştü.','bad'); }}]); },
  ()=>{ if(S.pop<18) return false; askDialog('💍','Büyük düğün','İki büyük ailenin çocukları evleniyor. Şehir şölen bekliyor!',[{label:'🎉 Şölen ver',cost:{food:120,gold:40},fn:()=>{ S.festUntil=S.time+110; S.pop=Math.min(popCap,S.pop+4); toast('💍 Unutulmaz bir düğün! Refah arttı, 4 kişi yerleşti.','good'); }},{label:'Sade olsun'}]); },
  ()=>{ if(S.pop<30) return false; askDialog('🔥','Huzursuz mahalle','Bir mahalle yüksek vergilerden şikâyetçi, kalabalık meydanda toplandı.',[{label:'🗣️ Dinle ve yatıştır',cost:{gold:70},fn:()=>{ S.festUntil=S.time+40; toast('🗣️ Halk seni bağrına bastı.','good'); }},{label:'🛡️ Askerleri yolla',fn:()=>{ S.fearUntil=S.time+70; toast('🛡️ Meydan dağıtıldı, ama halk küstü.','bad'); }}]); },
  ()=>{ const q=GOODS.filter(k=>S.res[k]>=25); if(!q.length) return false; const k=q[Math.floor(Math.random()*q.length)], g=Math.round({plank:48,block:66,ale:62,wool:44,cloth:92,arms:170}[k]*1.6); askDialog('🐫','Uzak diyar kervanı',`Bir kervan 25 ${GN[k].toLocaleLowerCase('tr-TR')} için tam ${g} altın veriyor. Pazardan çok daha iyi bir fiyat!`,[{label:`🤝 Sat (+${g}🪙)`,cost:{[k]:25},fn:()=>{ S.res.gold+=g; sfx('coins',.5); toast('🐫 Alışveriş tamam: +'+g+' altın.','good'); }},{label:'Bana lazım'}]); },
  ()=>{ askDialog('🏗️','Gezgin ustalar','Ünlü bir usta loncası kapında. Ücret karşılığı bütün inşaatlarını hızlandırırlar.',[{label:'🔨 Tut',cost:{gold:90},fn:()=>{ let n=0; for(const b of blds){ if(b.prog<1){ b.prog=Math.min(.98,b.prog+.6); n++; } if(b.upT>0){ b.upT*=.35; n++; } } S.res.plank+=20; toast(`🏗️ Ustalar ${n} işi hızlandırdı ve 20 kereste bıraktı.`,'good'); }},{label:'Gerek yok'}]); }
];
{ const f=decisionEvent; decisionEvent=function(){ if(Math.random()<.55){ const l=DEC5.slice().sort(()=>Math.random()-.5); for(const e of l) if(e()!==false) return; } f(); }; }
{ const f=updateEvents; updateEvents=function(dt){ f(dt); const c=S.crus; if(c&&S.time>=c.t){ S.crus=null; const h=blds.find(b=>b.type==='hall'); if(!h) return; const l=c.k.slice(); if(Math.random()<.45) l.pop(); l.forEach(k=>{ const u=spawnSoldier(k,h); u.kills=4; creditKill({lastHit:u}); }); const g=220+S.era*90; S.res.gold+=g; S.res.arms+=6; toast(`⚔️ Sefer dönüşü! ${l.length} gazi asker, +${g} altın ve +6 silahla döndü.`,'good'); banner('SEFERDEN DÖNÜŞ',l.length+' gazi · +'+g+' altın'); } }; }

/* ---------- Köprübaşı senaryosu ---------- */
{ const f=setupScenarioPre; setupScenarioPre=function(){ f(); ensureGoods(); for(const k of GOODS) S.res[k]=150; if(S.mode==='sc_bridge'){ S.era=2; S.res=Object.assign(S.res,{wood:700,stone:600,food:600,gold:500,iron:80}); S.nextWave=150; } };
  const g=setupScenarioPost; setupScenarioPost=function(){ g(); if(S.mode!=='sc_bridge') return; const h=blds.find(b=>b.type==='hall'); const i=N/2-2; for(let j=0;j<N;j++) if(bridgeOk(i,j)){ placeBuilding('bridge',i,j,2,true); break; }
    camps.forEach(c=>{ if(c.z<0){ c.cleared=true; c.respawn=1e9; c.mesh.visible=false; c.guards.slice().forEach(q=>{ scene.remove(q.mesh); scene.remove(q.bar); const k=campGuards.indexOf(q); if(k>=0) campGuards.splice(k,1); }); c.guards.length=0; } });
    for(let k=0;k<7;k++) spawnSoldier(k%2?'archer':'spear',h); S.rally={x:-3,z:15}; S.rallyCustom=true; updateRallyFlag(); toast('🌉 Köprübaşı! Düşman güneyden, köprü ve iki geçitten gelecek. 7 dalgaya dayan. Köprüyü yıkmak da bir taktiktir!','raid'); };
  const o=scenObjective; scenObjective=function(){ return S.mode==='sc_bridge'?['Köprüyü 7 dalga boyunca tut: '+Math.min(7,S.wave)+'/7',S.wave>=7?(enemies.length?'Son dalga!':'Temizlendi!'):'Sıradaki dalga: '+Math.max(0,Math.ceil(S.nextWave))+' sn']:o(); };
  const t=scenarioTick; scenarioTick=function(dt){ t(dt); if(S.mode==='sc_bridge'&&!S.over){ if(S.wave<7) S.nextWave=Math.min(S.nextWave,S.wave?100:150); else { S.nextWave=1e9; if(!enemies.length){ S.winKind='scenario'; endGame(true); } } } }; }
CAMP.push({m:'sc_bridge',ic:'🌉',n:'Bölüm 6 · Köprübaşı',d:'Nehrin güneyinden gelen 7 dalgayı durdur.',intro:'Ejderhanın düşüşü sınırdaki kabileleri cesaretlendirdi. Güney ordusu nehre dayandı! Tek köprü ve iki sığ geçit var: nerede savaşacağına sen karar ver. İstersen köprüyü yık, isterse orada bir destan yaz.',outro:'Nehir bir daha düşman görmedi. İki yaka da artık senin sancağın altında. Tarihçiler bu günü "Köprübaşı Zaferi" diye yazacak.'});

/* ---------- kayıt ---------- */
{ const f=saveGame; saveGame=function(key){ if(S&&!S.over){ const x={}; for(const b of blds) if(b.cls||b.off) x[b.i+'_'+b.j]=[b.cls||0,b.off?1:0]; S.x5=x; } return f(key); };
  const g=loadGame; loadGame=function(key){ porterClear(); const ok=g(key); if(!ok||!S) return ok; ensureGoods(); const x=S.x5||{}; for(const b of blds){ const q=x[b.i+'_'+b.j]; if(q){ b.cls=q[0]; b.off=!!q[1]; } }
    let raw=null; try{ raw=JSON.parse(localStorage.getItem(key||SAVE_KEY)); }catch(e){} if(raw&&!raw.S.v5){ for(const k of GOODS) S.res[k]=60; S.v5=1; toast('🎁 5.0 güncellemesi: yeni üretim zincirlerine başlaman için her maldan 60 hediye!','good'); } titleQuiet(); rates=calcRates(); refreshUI(); return ok; };
  const snap=()=>{ if(window.KR&&KR.ready){ S.lastSeason=season(); applySeasonVisuals(S.lastSeason); KR.snowU.value=KR.snowTarget||0; GX.u.uSeason.value=KR.seasonTarget; } };
  { const l2=loadGame; loadGame=function(k){ const o=l2(k); if(o) snap(); return o; }; }
  const s=startNew; startNew=function(){ porterClear(); s(); snap(); ensureGoods(); if(S.mode==='sandbox') for(const k of GOODS) S.res[k]=99999; if(S.map==='river'&&!scMode()) setTimeout(()=>toast('🌉 Nehir Vadisi: düşman köprülerden ve iki sığ geçitten gelir. Köprü, 🛠️ Araçlar menüsünde.','good'),2500); if(S.map==='desert') setTimeout(()=>toast('🌴 Çöl Vahası: göle yakın çiftlikler %35 fazla, uzaktakiler %40 az üretir. Altın damarları bol.','good'),2500); if(S.map==='snow') setTimeout(()=>toast('🏔️ Karlı Geçit: yılın yarısı kış. Ambar, avcı ve kumaş hayat kurtarır.','good'),2500); }; }
function titleQuiet(){ if(!S.title){ const p=prestige(); let t=0; while(t<4&&p>=TITLES[t+1].p) t++; S.title=t; } }

/* ---------- hamallar: mallar el arabasıyla depoya taşınır ---------- */
var porters=[];
function porterClear(){ porters.forEach(p=>scene.remove(p.mesh)); porters.length=0; }
{ const f=clearWorld; clearWorld=function(){ porterClear(); f(); }; }
function mkPorter(){ const w=krUnit('villager',{scale:.6}); if(!w) return null; const c=KR.part('p|cart'); c.scale.setScalar(.72); c.position.set(0,0,-.70); w.add(c); scene.add(w); return {mesh:w,ph:0,cart:c}; }
function porterTick(dt){
  const src=blds.filter(b=>VSLOTS[b.type]&&b.prog>=1&&b.dep&&b.workers>0&&b.dd>1.5&&b.type!=='market'&&b.type!=='plaza'), hide=isNight()||raidNear(); const want=hide||PREFS.gfx==='low'?0:Math.min(MOBILE?3:7,Math.ceil(src.length/2));
  while(porters.length>want){ const p=porters.pop(); scene.remove(p.mesh); }
  if(porters.length<want){ const s=src[Math.floor(Math.random()*src.length)], p=mkPorter(); if(p){ p.src=s; p.dst=s.dep; p.mesh.position.set(s.cx,0,s.cz+s.s+.4); porters.push(p); } }
  for(const p of porters){ const m=p.mesh; if(!p.src||!blds.includes(p.src)||!blds.includes(p.dst)){ const s=src[Math.floor(Math.random()*src.length)]; if(!s) continue; p.src=s; p.dst=s.dep; p.back=1; }
    const t=p.back?p.src:p.dst, sp=(onRoad(m.position.x,m.position.z)?2.3:1.5); if(p.w>0){ p.w-=dt; KR.play(m,'idle'); } else { KR.play(m,'walk',false,1.05); if(stepToward(p,t.cx,t.cz+t.s*.6,sp,dt)<t.s*.55+.75){ p.w=1.2; if(p.back){ p.back=0; } else { p.back=1; if(Math.hypot(m.position.x-cam.x,m.position.z-cam.z)<30&&cam.dist<44){ const o=CONV[p.src.type], k=o?Object.keys(o.o)[0]:{farm:'food',lumber:'wood',quarry:'stone',mine:'gold',ironmine:'iron',hunter:'food',harbor:'food',bakery:'food',watermill:'food'}[p.src.type]||'gold'; floatText(m.position.x,1.6,m.position.z,'📦 '+RI[k]); } const s=src[Math.floor(Math.random()*src.length)]; if(s){ p.src=s; p.dst=s.dep; } } } }
    if(m.userData.ch) m.userData.ch.mixer.update(dt); }
}
/* ---------- yapıların ortam sesleri ---------- */
const AMB={blacksmith:['mine0',.10],armory:['mine1',.10],sawmill:['chop',.11],stonecut:['mine0',.10],lumber:['chop',.08],market:['coins',.06],plaza:['coins',.07],chapel:['bell',.05],cathedral:['bell',.08],monastery:['bell',.06],tavern:['door',.08],brewery:['door',.06],library:['book',.09],school:['book',.08],barracks:['sword',.06],watermill:['step',.08]};
let ambT=2;
function tick5(raw){ if(!S||S.over) return; const dt=S.paused?0:raw*Math.min(S.speed,3); if(KRU()&&dt) porterTick(dt);
  ambT-=raw; if(ambT<=0){ ambT=1.6+Math.random()*2.6; if(!S.paused&&cam.dist<30&&!isNight()){ const l=blds.filter(b=>AMB[b.type]&&b.prog>=1&&Math.hypot(b.cx-cam.x,b.cz-cam.z)<13); if(l.length){ const b=l[Math.floor(Math.random()*l.length)], a=AMB[b.type]; if(a[0]!=='bell'||Math.random()<.2) sfx(a[0],a[1]*(1.3-cam.dist/40),.9+Math.random()*.2,300); } } } }

/* ---------- arayüz ---------- */
const g5=k=>icoH(GP[k]||{wood:'p:planksp',stone:'p:stonesp',food:'p:wheat',iron:'p:ingot',gold:'p:coins'}[k],RI[k]);
function convTxt(t){ const c=CONV[t], l=o=>Object.keys(o).map(k=>RI[k]+' '+GN[k]).join(' + '); return (Object.keys(c.i).length?l(c.i)+' → ':'')+l(c.o); }
{ const f=renderInfo; renderInfo=function(b0){ f(b0); const b=b0||selected; if(!b||mode.k!=='select'||selV&&!b0||b.prog<1) return; const dy=$('i-dyn'), el=$('info'); if(!dy||el.style.display==='none') return; const row=(a,v)=>`<div class="row"><span>${a}</span><span>${v}</span></div>`; let h='';
  if(VSLOTS[b.type]&&b.dep) h+=row('Depoya uzaklık',Math.round(b.dd)+' birim · %'+Math.round(((b.lg||1)-1)*100).toString().replace('-','−'));
  if(CONV[b.type]){ const c=CONV[b.type], o=Object.keys(c.o)[0]; h+=row('Zincir',convTxt(b.type))+row('Üretim',b.st?`<span style="color:var(--bad)">${b.st}</span>`:'+'+(c.o[o]*(b.k5||0)).toFixed(2)+' '+RI[o]+'/sn'); }
  if(b.type==='house'){ const c=CLS5[b.cls||0]; h+=row('Sınıf',c.ic+' '+c.n)+`<div class="row"><small style="color:var(--mut)">${classNext(b)}</small></div>`; }
  if(h) dy.insertAdjacentHTML('beforeend',h);
  if(CONV[b.type]&&selected===b&&!b0){ let q=$('offBtn'); if(!q){ q=document.createElement('button'); q.id='offBtn'; q.className='btn'; q.style.cssText='width:100%;margin-top:6px'; const d=$('delBtn'); d?el.insertBefore(q,d):el.appendChild(q); } const tx=b.off?'▶ Üretimi başlat':'⏸ Üretimi durdur'; if(q.textContent!==tx) q.textContent=tx; q.onclick=()=>{ b.off=!b.off; rates=calcRates(); sfx('click',.3); renderInfo(); }; } }; }
let gdKey='';
{ const f=refreshUI; refreshUI=function(){ f(); if(!S) return; const el=$('c-goods'), on=S.mode!=='sandbox'&&(blds.some(b=>CONV[b.type])||GOODS.some(k=>S.res[k]>=1)); el.style.display=on?'':'none'; if(on){ const l=GOODS.filter(k=>S.res[k]>=1||rates[k]>0.001).slice(0,6), key=l.map(k=>k+Math.floor(S.res[k])).join(); if(key!==gdKey){ gdKey=key; el.innerHTML=l.map(k=>`<span class="gd" title="${GN[k]}">${g5(k)}<b>${fmt(S.res[k])}</b></span>`).join('')||'📦'; } }
  const t=$('eraName'); t.title='Unvan: '+TITLES[S.title||0].n; const p=$('c-pop').querySelector('small'); if(p) p.textContent=TITLES[S.title||0].n+(MOBILE?'':' · nüfus'); }; }
$('c-goods').onclick=()=>{ techTab='econ'; document.querySelectorAll('#techScreen .tabs [data-tab]').forEach(x=>x.classList.toggle('on',x.dataset.tab==='econ')); toggleTech(true); };
{ const st=document.createElement('style'); st.textContent=`#c-goods{gap:9px;cursor:pointer;color:inherit;font:inherit}#c-goods .gd{display:inline-flex;align-items:center;gap:3px}#c-goods .i3{width:24px;height:24px}#c-goods b{font-size:13px}.e5g{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin:8px 0 14px}.e5c{display:flex;gap:8px;align-items:center;padding:7px 9px;border:1px solid var(--edge);border-radius:9px;background:rgba(0,0,0,.18)}.e5c .i3{width:38px;height:38px}.e5c small{display:block;color:var(--mut)}.e5ch{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:5px 0;font-size:13px}.e5ch .i3{width:30px;height:30px}.e5ch i{opacity:.55;font-style:normal}@media(max-width:900px){#c-goods .gd:nth-child(n+4){display:none}}`; document.head.appendChild(st); }
function renderEcon(){
  const n=classCount(), p=S.pres||prestige(), t=S.title||0, nx=TITLES[t+1]; let h='';
  h+=`<div class="trow"><span class="ic">👑</span><div class="tx"><b>${window.LANG==='en'?'Title':'Unvan'}: ${TITLES[t].n}</b><small>Prestij ${p}${nx?' · '+(window.LANG==='en'?nx.n+' at '+nx.p:nx.n+' için '+nx.p):' · en yüksek unvan'} · nüfus, bina seviyeleri, sınıflar ve zaferlerle artar. Her unvan: vergi +%5, ordu sınırı +2.</small><div class="relbar"><i style="width:${nx?Math.round(clamp((p-TITLES[t].p)/(nx.p-TITLES[t].p),0,1)*100):100}%;background:var(--brass)"></i></div></div></div>`;
  h+='<p class="note" style="margin-top:12px">Mallar</p><div class="e5g">'+GOODS.map(k=>{ const r=rates[k]||0; return `<div class="e5c">${g5(k)}<div><b>${GN[k]} ${fmt(S.res[k]||0)}</b><small>${(r>=0?'+':'−')+Math.abs(r).toFixed(2)}/sn · en çok ${S.mode==='sandbox'?'∞':resCap(k)}</small></div></div>`; }).join('')+'</div>';
  const B5=k=>icoH('b:'+k,B[k].ic), ch=(...a)=>`<div class="e5ch">${a.join('<i>→</i>')}</div>`;
  h+='<p class="note">Üretim zincirleri</p>'+ch(g5('wood')+GN.wood,B5('sawmill')+B.sawmill.n,g5('plank')+GN.plank,'Sv3+ yükseltmeler')+ch(g5('stone')+GN.stone,B5('stonecut')+B.stonecut.n,g5('block')+GN.block,'Sv4+ yükseltmeler, Katedral, Saray, Harika')+ch(g5('food')+GN.food,B5('brewery')+B.brewery.n,g5('ale')+GN.ale,'Hanlar, Tüccar ve Soylu evleri')+ch(B5('fold')+B.fold.n,g5('wool')+GN.wool,B5('weaver')+B.weaver.n,g5('cloth')+GN.cloth,'Tüccar ve Soylu evleri, kış')+ch(g5('iron')+GN.iron+' + '+g5('plank')+GN.plank,B5('armory')+B.armory.n,g5('arms')+GN.arms,'Arbaletli, Kraliyet Muhafızı');
  h+='<p class="note" style="margin-top:12px">Halk sınıfları (ev sayısı)</p>'+CLS5.map((c,i)=>`<div class="trow"><span class="ic">${c.ic}</span><div class="tx"><b>${c.n}: ${n[i]}</b><small>${['Her ev burada başlar.','Ev Sv2 · yakında 2 ihtiyaç · bir Fırın → nüfus +1, vergi','Ev Sv3 · depoda bira ve kumaş → nüfus +3, çok vergi','Ev Sv4 · konak · Adliye · Manastır ya da Katedral → nüfus +5, en çok vergi'][i]}</small></div></div>`).join('');
  h+='<p class="note" style="margin-top:12px">Taşıma: üretim yapıları Şehir Merkezi, Depo, Ambar ya da Limana yakınsa %8 hızlı, uzaksa %22’ye kadar yavaş çalışır. Yol, uzaklığı kısaltır.</p>';
  const el=$('techBody'); el.innerHTML=h;
}
{ const f=renderTech; renderTech=function(){ if(techTab==='econ') return renderEcon(); f(); }; }
/* görev, başarım, ansiklopedi, ipucu */
QUESTS.splice(QUESTS.length-1,0,
  {id:'q5a',t:'Bir Biçki Evi kur ve 20 kereste üret 📏',chk:()=>cnt('sawmill')>=1&&S.res.plank>=20,rw:{gold:120,wood:80}},
  {id:'q5b',t:'Bir Zanaatkâr evin olsun 🔨',chk:()=>blds.some(b=>(b.cls||0)>=1),rw:{gold:120,food:100}},
  {id:'q5c',t:'Bira ve kumaş üret 🍺🧵',chk:()=>S.res.ale>=5&&S.res.cloth>=5,rw:{gold:200}},
  {id:'q5d',t:'Kont unvanını al 👑',chk:()=>(S.title||0)>=1,rw:{gold:150}},
  {id:'q5e',t:'Bir Soylu evin olsun 👑',chk:()=>blds.some(b=>b.cls===3),rw:{gold:400}});
ACH.push({id:'b1',n:'Zanaat Ustası',d:'Bütün üretim zincirlerini kur',chk:()=>['sawmill','stonecut','brewery','weaver','armory'].every(k=>cnt(k))},{id:'b2',n:'Soylu Mahallesi',d:'5 Soylu evin olsun',chk:()=>classCount()[3]>=5},{id:'b3',n:'İmparator',d:'İmparator unvanını al',chk:()=>(S.title||0)>=4},{id:'b4',n:'Köprüler Kralı',d:'Nehir Vadisi’nde 3 köprü kur',chk:()=>RV.bridges.length>=3},{id:'b5',n:'Kadim Avcı',d:'20. dalgaya ulaş',chk:()=>S.wave>=20});
ENC_S.push(['🏭 Üretim zincirleri','Biçki Evi kereste, Taşçı blok, Bira İmalathanesi bira, Dokumacı kumaş, Silahhane silah yapar. Yapıya tıklayıp üretimi durdurabilirsin.'],['🏘️ Halk sınıfları','Köylü → Zanaatkâr → Tüccar → Soylu. İhtiyacı karşılanan ev sınıf atlar; karşılanmayan bir süre sonra düşer.'],['📦 Taşıma','Hamallar malları el arabasıyla depoya taşır. Depo yakınsa ve yol varsa üretim hızlanır.'],['🌉 Nehir','Nehir Vadisi’nde düşman yalnızca köprülerden ve iki sığ geçitten geçebilir. Köprüyü yıkmak bir savunma taktiğidir.'],['👑 Unvanlar','Prestij arttıkça Lord, Kont, Dük, Kral ve İmparator olursun: vergi ve ordu sınırı artar.']);
TIPS.push('İpucu: Depo, üretim yapılarına yakınsa hepsi daha hızlı çalışır.','İpucu: Bira hanlarda satılır; hem altın hem refah getirir.','İpucu: Nehir Vadisi’nde köprüyü yıkarsan düşman geçitlere dolanır.','İpucu: Her 10 dalgada bir kadim bir düşman gelir. Muhafızlarını hazırla!');
document.querySelectorAll('#scenRow [data-m]').forEach(b=>{ if(!b.onclick&&b.dataset.m==='sc_bridge'){ const q=document.querySelector('#scenRow [data-m="sc_siege"]'); b.onclick=q&&q.onclick; } });
