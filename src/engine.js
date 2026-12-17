const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a||1};
const lcm=(a,b)=>a/gcd(a,b)*b;
class Fr{constructor(n,d=1){if(d<0){n=-n;d=-d}const g=gcd(n,d);this.n=n/g;this.d=d/g}
add(o){return new Fr(this.n*o.d+o.n*this.d,this.d*o.d)}sub(o){return new Fr(this.n*o.d-o.n*this.d,this.d*o.d)}
mul(o){return new Fr(this.n*o.n,this.d*o.d)}div(o){return new Fr(this.n*o.d,this.d*o.n)}
cmp(o){return this.n*o.d-o.n*this.d}val(){return this.n/this.d}s(){return this.d===1?''+this.n:this.n+'/'+this.d}}
const fr=(n,d)=>new Fr(n,d),ZERO=fr(0,1),ONE=fr(1,1);
const HEIRS=[
{k:'husband',l:'Er',g:'m',max:1,sex:'f',grp:'Turmush oʻrtogʻi'},
{k:'wives',l:'Xotin',g:'f',max:4,sex:'m',grp:'Turmush oʻrtogʻi'},
{k:'father',l:'Ota',g:'m',max:1,grp:'Ota-ona, bobo-buvi'},
{k:'mother',l:'Ona',g:'f',max:1,grp:'Ota-ona, bobo-buvi'},
{k:'gf',l:'Bobo (otaning otasi)',g:'m',max:1,grp:'Ota-ona, bobo-buvi'},
{k:'pgm',l:'Buvi (otaning onasi)',g:'f',max:1,grp:'Ota-ona, bobo-buvi'},
{k:'mgm',l:'Buvi (onaning onasi)',g:'f',max:1,grp:'Ota-ona, bobo-buvi'},
{k:'son',l:'Oʻgʻil',g:'m',max:30,grp:'Farzandlar va nevaralar'},
{k:'dau',l:'Qiz',g:'f',max:30,grp:'Farzandlar va nevaralar'},
{k:'ss',l:'Nevara (oʻgʻilning oʻgʻli)',g:'m',max:30,grp:'Farzandlar va nevaralar'},
{k:'sd',l:'Nevara qiz (oʻgʻilning qizi)',g:'f',max:30,grp:'Farzandlar va nevaralar'},
{k:'fb',l:'Tugʻishgan aka-uka',g:'m',max:30,grp:'Aka-uka, opa-singil'},
{k:'fs',l:'Tugʻishgan opa-singil',g:'f',max:30,grp:'Aka-uka, opa-singil'},
{k:'pb',l:'Otasi bir aka-uka',g:'m',max:30,grp:'Aka-uka, opa-singil'},
{k:'ps',l:'Otasi bir opa-singil',g:'f',max:30,grp:'Aka-uka, opa-singil'},
{k:'mb',l:'Onasi bir aka-uka',g:'m',max:30,grp:'Aka-uka, opa-singil'},
{k:'ms',l:'Onasi bir opa-singil',g:'f',max:30,grp:'Aka-uka, opa-singil'},
{k:'fbs',l:'Tugʻishgan aka-ukaning oʻgʻli',g:'m',max:30,grp:'Uzoqroq asabalar'},
{k:'pbs',l:'Otasi bir aka-ukaning oʻgʻli',g:'m',max:30,grp:'Uzoqroq asabalar'},
{k:'fu',l:'Tugʻishgan amaki',g:'m',max:30,grp:'Uzoqroq asabalar'},
{k:'pu',l:'Otasi bir amaki',g:'m',max:30,grp:'Uzoqroq asabalar'},
{k:'fus',l:'Tugʻishgan amakining oʻgʻli',g:'m',max:30,grp:'Uzoqroq asabalar'},
{k:'pus',l:'Otasi bir amakining oʻgʻli',g:'m',max:30,grp:'Uzoqroq asabalar'}];
const LBL=Object.fromEntries(HEIRS.map(x=>[x.k,x.l]));
const MZ={hanafi:'Hanafiy',shafii:'Shofiʼiy',maliki:'Molikiy',hanbali:'Hanbaliy'};
const SRC={
q11:'Niso surasi, 11-oyat',q12:'Niso surasi, 12-oyat',q176:'Niso surasi, 176-oyat',
asaba:'Buxoriy 6732, Muslim 1615',ibnmas:'Buxoriy 6736 (Ibn Masʼud r.a.)',
gm:'Abu Dovud 2894, Termiziy 2100, Ibn Moja 2724',
gmH:'Ibn Masʼud r.a. rivoyati (Termiziy, Faroiz abvobi): buvi oʻgʻli tirik boʻla turib 1/6 olgan — Hanbaliy mazhabi',
umar:'Umar r.a. hukmi, sahobalar ijmoʻi («Umariyatayn»)',
jadd:'Ijmoʻ: bobo ota oʻrnida; Abu Bakr va Ibn Abbos r.a. qavli — Hanafiy mazhabi',
zayd:'Zayd ibn Sobit r.a. usuli (muqosama); Ibn Qudoma, al-Mugʻniy, «Bobo aka-ukalar bilan» bobi',
akd:'«Akdariya» masalasi — Zayd ibn Sobit r.a. hukmi',
malikiya:'«Molikiya» masalasi — Imom Molik ijtihodi (ad-Dardir, ash-Sharh al-kabir)',
musht:'«Mushtaraka» — Umar r.a.ning keyingi hukmi (Bayhaqiy, as-Sunan al-kubro)',
awl:'Umar r.a. davrida sahobalar ijmoʻi («Avl»)',
radd:'Anfol surasi, 75-oyat; Ali va Ibn Masʼud r.a. qavli',
hajb:'Faroiz kitoblari, «Hajb» bobi'};
const ARH=[
{k:'dsn',l:'Qizning oʻgʻli',g:'m',cls:1,px:'dau'},{k:'dsd',l:'Qizning qizi',g:'f',cls:1,px:'dau'},
{k:'mgf',l:'Onaning otasi',g:'m',cls:2,px:'mother'},
{k:'fsn',l:'Opa-singilning oʻgʻli',g:'m',cls:3,px:'fs'},{k:'fsd',l:'Opa-singilning qizi',g:'f',cls:3,px:'fs'},
{k:'fbd',l:'Aka-ukaning qizi',g:'f',cls:3,px:'fb'},{k:'mbc',l:'Onasi bir aka-ukaning farzandi',g:'x',cls:3,px:'mb'},
{k:'amma',l:'Amma (otaning opa-singlisi)',g:'f',cls:4,px:'father'},{k:'amu',l:'Onasi bir amaki',g:'m',cls:4,px:'father'},
{k:'toga',l:'Togʻa',g:'m',cls:4,px:'mother'},{k:'xola',l:'Xola',g:'f',cls:4,px:'mother'}];
const ALBL=Object.fromEntries(ARH.map(x=>[x.k,x.l]));
const split21=(tot,ks,C,G)=>{const u=ks.reduce((a,k)=>a+C(k)*(G(k)==='m'?2:1),0);const o={};ks.forEach(k=>{if(C(k))o[k]=tot.mul(fr(C(k)*(G(k)==='m'?2:1),u))});return o};
function arhamDist(a,mz){const A=k=>Math.max(0,(a&&a[k])|0);const G=k=>ARH.find(x=>x.k===k).g;const out={},why=[];
if(!ARH.some(x=>A(x.k)))return null;
if(mz==='hanafi'){
 const cl=[1,2,3,4].find(c=>ARH.some(x=>x.cls===c&&A(x.k)));
 if(cl===1){Object.assign(out,split21(ONE,['dsn','dsd'],A,G));why.push('1-sinf (qizning farzandlari) boshqalardan oldin; erkakka ikki ayol ulushi')}
 else if(cl===2){out.mgf=ONE;why.push('2-sinf: onaning otasi')}
 else if(cl===3){const full=['fsn','fsd','fbd'].filter(k=>A(k));
  if(full.length){Object.assign(out,split21(ONE,full,A,G));why.push('3-sinf: tugʻishgan aka-uka/opa-singil farzandlari onasi bir birodar farzandidan kuchli; Abu Yusuf qavli boʻyicha shaxslar soniga qarab 2:1 (Imom Muhammad asllarga qarab boʻladi)')}
  else{out.mbc=ONE;why.push('3-sinf: onasi bir birodar farzandlari teng')}}
 else{const P=A('amma')?['amma']:A('amu')?['amu']:[];const Mm=['toga','xola'].filter(k=>A(k));
  const pt=P.length&&Mm.length?fr(2,3):P.length?ONE:ZERO,mt=ONE.sub(pt);
  if(P.length)Object.assign(out,split21(pt,P,A,G));if(Mm.length)Object.assign(out,split21(mt,Mm,A,G));
  why.push('4-sinf: ota tomoni (amma, amaki) 2/3, ona tomoni (togʻa, xola) 1/3'+(A('amma')&&A('amu')?'; tugʻishgan amma onasi bir amakidan kuchli':'')+'; erkakka ikki ayol ulushi')}
 return{out,why,m:'Ahl al-qaroba usuli (Hanafiy): sinflar tartibi — as-Sirojiyya, «Zavil-arhom» bobi'}}
const grp={};ARH.forEach(x=>{if(A(x.k))(grp[x.px]=grp[x.px]||[]).push(x.k)});
if(grp.mother&&A('mgf'))grp.mother=['mgf'];
const ph={sex:'m',mz};Object.keys(grp).forEach(p=>ph[p]=1);
const r=calc(ph);
r.rows.forEach(row=>{if(!row.f||!grp[row.k])return;const g=grp[row.k];const n=g.reduce((a,k)=>a+A(k),0);g.forEach(k=>out[k]=row.f.mul(fr(A(k),n)))});
Object.keys(grp).forEach(p=>{if(!r.rows.find(x=>x.k===p&&x.f&&x.f.n))why.push(grp[p].map(k=>ALBL[k]).join(', ')+' — ular oʻrnini bosgan '+LBL[p].toLowerCase()+' mahrum boʻlgani uchun mahrum')});
why.push('Har biri oʻzi orqali bogʻlangan merosxoʻr oʻrniga qoʻyiladi: '+Object.keys(grp).map(p=>grp[p].map(k=>ALBL[k]).join(', ')+' → '+LBL[p]).join('; ')+'. Bir guruh ichida erkak-ayol teng');
return{out,why,m:'Ahl at-tanzil usuli ('+MZ[mz]+', mutaaxxir ulamolar): Ibn Qudoma, al-Mugʻniy, «Zavil-arhom» bobi. Soddalashtirilgan: har guruh bitta vosita orqali deb olinadi'}}
function calc(h){
const mz=h.mz||'hanafi',HAN=mz==='hanafi';
const N=k=>Math.max(0,h[k]|0);const male=h.sex==='m';
const cnt={};HEIRS.forEach(x=>{cnt[x.k]=(x.sex&&x.sex!==h.sex)?0:N(x.k)});
const C=k=>cnt[k],G=k=>HEIRS.find(x=>x.k===k).g;
const sons=C('son'),dau=C('dau'),ss=C('ss'),sd=C('sd');
const maleDesc=sons+ss>0,femDesc=dau+sd>0,desc=maleDesc||femDesc;
const F=C('father')>0,GF=C('gf')>0&&!F,M=C('mother')>0;
const sib=C('fb')+C('fs')+C('pb')+C('ps')+C('mb')+C('ms');
const broN=C('fb')+C('pb'),sisN=C('fs')+C('ps'),mN=C('mb')+C('ms');
const fard={},why={},src={},excl={},typ={},notes=[],steps=[];
const setF=(k,f,w,s)=>{fard[k]=f;why[k]=w;src[k]=s};
const ex=(k,w)=>{if(C(k)>0)excl[k]=w};
let spouseKey=null;
if(!male&&C('husband')){spouseKey='husband';setF('husband',desc?fr(1,4):fr(1,2),desc?'Marhumaning farzandi (yoki oʻgʻlining farzandi) bor — 1/4':'Farzand yoʻq — 1/2',SRC.q12)}
if(male&&C('wives')){spouseKey='wives';setF('wives',desc?fr(1,8):fr(1,4),(desc?'Farzand bor — 1/8':'Farzand yoʻq — 1/4')+(C('wives')>1?', xotinlar oʻrtasida teng':''),SRC.q12)}
const spF=spouseKey?fard[spouseKey]:ZERO;
const malikiya=mz==='maliki'&&GF&&!desc&&mN>=2&&broN>0&&spouseKey==='husband'&&(M||C('pgm')||C('mgm'));
const jadd=GF&&!maleDesc&&!HAN&&broN+sisN>0&&!malikiya;
let fatherAsaba=false,gfAsaba=false;
if(F){if(maleDesc)setF('father',fr(1,6),'Oʻgʻil farzand bor — faqat 1/6',SRC.q11);
 else if(femDesc){setF('father',fr(1,6),'Faqat qiz farzand bor — 1/6 + qoldiq (asaba)',SRC.q11+'; '+SRC.asaba);fatherAsaba=true}
 else fatherAsaba=true}
if(C('gf')){if(F)ex('gf','Ota bor — bobo mahrum');
 else if(!jadd){if(maleDesc)setF('gf',fr(1,6),'Ota yoʻq, oʻgʻil farzand bor — 1/6 (ota oʻrnida)',SRC.jadd.split(';')[0]);
  else if(femDesc){setF('gf',fr(1,6),'Ota yoʻq, faqat qiz farzand bor — 1/6 + qoldiq',SRC.jadd.split(';')[0]);gfAsaba=true}
  else gfAsaba=true}}
if(M){if(desc)setF('mother',fr(1,6),'Farzand bor — 1/6',SRC.q11);
 else if(sib>=2)setF('mother',fr(1,6),'Ikki va undan ortiq aka-uka/opa-singil bor — 1/6',SRC.q11);
 else if(F&&spouseKey){const f=ONE.sub(spF).div(fr(3,1));setF('mother',f,'Umariya masalasi: turmush oʻrtogʻi ulushidan keyingi qoldiqning 1/3 qismi = '+f.s(),SRC.umar)}
 else setF('mother',fr(1,3),'Farzand ham, 2+ birodar ham yoʻq — 1/3',SRC.q11)}
const gms=[];
if(C('pgm')){if(M)ex('pgm','Ona bor — buvilar mahrum');else if(F&&mz!=='hanbali')ex('pgm','Ota bor — otaning onasi mahrum ('+MZ[mz]+')');else gms.push('pgm')}
if(C('mgm')){if(M)ex('mgm','Ona bor — buvilar mahrum');else gms.push('mgm')}
gms.forEach(k=>setF(k,fr(1,6*gms.length),(gms.length>1?'Ikki buvi 1/6 ni teng boʻlishadi':'Ona yoʻq — buvi 1/6')+(k==='pgm'&&F?' (Hanbaliy: oʻgʻli — ota tirik boʻlsa ham oladi)':''),k==='pgm'&&F?SRC.gmH:SRC.gm));
if(dau&&!sons)setF('dau',dau===1?fr(1,2):fr(2,3),dau===1?'Yolgʻiz qiz, oʻgʻil yoʻq — 1/2':'Ikki va undan ortiq qiz, oʻgʻil yoʻq — 2/3',SRC.q11);
if(sons){ex('ss','Oʻgʻil bor — nevaralar mahrum');ex('sd','Oʻgʻil bor — nevaralar mahrum')}
else if(sd&&!ss){if(dau===0)setF('sd',sd===1?fr(1,2):fr(2,3),'Qiz farzand yoʻq — qiz oʻrnida '+(sd===1?'1/2':'2/3'),SRC.q11);
 else if(dau===1)setF('sd',fr(1,6),'Bitta qiz 1/2 oldi — nevara qiz(lar)ga 2/3 ni toʻldirish uchun 1/6',SRC.ibnmas);
 else ex('sd','Ikki+ qiz 2/3 ni toʻliq oldi, nevara qizni asaba qiluvchi nevara oʻgʻil yoʻq')}
if(mN){const r=desc?'Farzand (yoki nevara) bor':F?'Ota bor':GF?'Bobo bor':null;
 if(r){ex('mb',r+' — onasi bir birodarlar mahrum');ex('ms',r+' — onasi bir birodarlar mahrum')}
 else{const t=mN===1?fr(1,6):fr(1,3);['mb','ms'].forEach(k=>C(k)&&setF(k,t.mul(fr(C(k),mN)),(mN===1?'Yolgʻiz — 1/6':'Ikki va undan ortiq — 1/3, erkak-ayol teng')+' (kalola)',SRC.q12))}}
const blk=maleDesc?'Oʻgʻil yoki nevara oʻgʻil bor':F?'Ota bor':(GF&&!jadd)?(malikiya?'Bobo bor («Molikiya» masalasi)':'Bobo bor (Hanafiy: bobo birodarlarni mahrum qiladi)'):null;
let fsMG=false,psMG=false;
if(blk){['fb','fs','pb','ps'].forEach(k=>ex(k,blk+' — mahrum'))}
else if(!jadd){
 if(C('fs')&&!C('fb')){if(femDesc)fsMG=true;else setF('fs',C('fs')===1?fr(1,2):fr(2,3),C('fs')===1?'Yolgʻiz tugʻishgan opa-singil — 1/2':'Ikki+ tugʻishgan opa-singil — 2/3',SRC.q176)}
 const pBlk=C('fb')?'Tugʻishgan aka-uka bor':fsMG?'Tugʻishgan opa-singil qizlar bilan asaba boʻldi':null;
 if(pBlk){ex('pb',pBlk+' — mahrum');ex('ps',pBlk+' — mahrum')}
 else if(C('ps')&&!C('pb')){
  if(C('fs')>=2)ex('ps','Ikki+ tugʻishgan opa-singil 2/3 ni oldi, asaba qiluvchi aka-uka yoʻq');
  else if(femDesc)psMG=true;
  else if(C('fs')===1)setF('ps',fr(1,6),'Bitta tugʻishgan opa-singil 1/2 oldi — 2/3 ni toʻldirish uchun 1/6',SRC.q176+'; ijmoʻ');
  else setF('ps',C('ps')===1?fr(1,2):fr(2,3),'Tugʻishgan opa-singil yoʻq — '+(C('ps')===1?'1/2':'2/3'),SRC.q176)}}
const FAR=['fbs','pbs','fu','pu','fus','pus'];
if(jadd)FAR.forEach(k=>ex(k,'Bobo bor — mahrum'));
// grandfather with siblings (Zayd ibn Thabit method)
if(jadd){
 const fk0=Object.keys(fard),Fd=fk0.reduce((a,k)=>a.add(fard[k]),ZERO);
 if(spouseKey==='husband'&&fard.mother&&fard.mother.cmp(fr(1,3))===0&&fk0.length===2&&sisN===1&&broN===0){
  const sk=C('fs')?'fs':'ps';fard.husband=fr(9,27);fard.mother=fr(6,27);
  setF('gf',fr(8,27),'Akdariya: bobo 1/6, opa-singil 1/2 (avl 9 ga), soʻng ikkalasining ulushi (4/9) 2:1 boʻlinadi',SRC.akd);
  setF(sk,fr(4,27),'Akdariya: bobo bilan birga 2:1',SRC.akd);typ.gf=typ[sk]='Akdariya';
  steps.push({t:'Akdariya',d:'Er 1/2, ona 1/3, bobo 1/6, opa-singil 1/2 → avl 9; bobo va opa-singil ulushi (1+3=4) ular oʻrtasida 2:1 → masala 27: er 9, ona 6, bobo 8, opa-singil 4.',s:SRC.akd})}
 else{
  const R=ONE.sub(Fd),units=2+2*broN+sisN;let g,how;
  if(!fk0.length){const a=fr(2,units),b=fr(1,3);if(a.cmp(b)>=0){g=a;how='muqosama (aka-uka kabi) foydaliroq'}else{g=b;how='butun molning 1/3 qismi foydaliroq'}}
  else if(R.cmp(fr(1,6))<=0){g=fr(1,6);how='farz ulushlardan keyin 1/6 dan kam qoldi — bobo 1/6 oladi'}
  else{const c=[[R.mul(fr(2,units)),'muqosama'],[R.div(fr(3,1)),'qoldiqning 1/3 qismi'],[fr(1,6),'butun molning 1/6 qismi']].sort((x,y)=>y[0].cmp(x[0]))[0];g=c[0];how=c[1]+' foydaliroq'}
  setF('gf',g,'Bobo aka-uka/opa-singillar bilan: '+how,SRC.zayd);typ.gf='Muqosama';
  steps.push({t:'Bobo va birodarlar (muqosama)',d:'Bobo bir aka-uka kabi hisoblanib (birlik: bobo 2, aka-uka 2, opa-singil 1; jami '+units+'), unga eng foydali variant beriladi: '+how+' = '+g.s()+'.'+(C('fb')+C('fs')&&C('pb')+C('ps')?' «Muʼodda»: otasi bir birodarlar bobo bilan sanoqqa kiritiladi, lekin ulushi tugʻishganlarga qaytadi.':''),s:SRC.zayd});
  let Sx=R.sub(g);if(Sx.cmp(ZERO)<0)Sx=ZERO;const sk=['fb','fs','pb','ps'];
  const give=(o,w)=>Object.keys(o).forEach(k=>{setF(k,o[k],w,SRC.zayd);typ[k]='Muqosama'});
  if(!Sx.n)sk.forEach(k=>ex(k,'Boboga 1/6 berilgach hech narsa qolmadi'));
  else if(C('fb')){give(split21(Sx,['fb','fs'],C,G),'Bobo bilan muqosama: qolgani tugʻishgan birodarlarga 2:1');ex('pb','Muʼodda: sanoqqa kirdi, ulushi tugʻishgan aka-ukaga');ex('ps','Muʼodda: sanoqqa kirdi, ulushi tugʻishgan aka-ukaga')}
  else if(C('fs')&&C('pb')+C('ps')){const cap=C('fs')===1?fr(1,2):fr(2,3);const fsS=Sx.cmp(cap)<0?Sx:cap;give({fs:fsS},'Muʼodda: tugʻishgan opa-singil oʻz farzigacha ('+cap.s()+') oladi');const rest=Sx.sub(fsS);
   if(rest.n>0)give(split21(rest,['pb','ps'],C,G),'Muʼodda: tugʻishgan opa-singildan ortgani otasi bir birodarlarga');else{ex('pb','Muʼodda: tugʻishgan opa-singil farzini olgach hech narsa qolmadi');ex('ps','Muʼodda: tugʻishgan opa-singil farzini olgach hech narsa qolmadi')}}
  else give(split21(Sx,sk.filter(k=>C(k)),C,G),'Bobo bilan muqosama: qolgani erkakka ikki ayol ulushi')}}
const ranks=[
 [()=>sons>0,['son','dau'],'Oʻgʻil(lar) asaba; qizlar ular bilan birga: oʻgʻilga ikki qiz ulushi',SRC.q11],
 [()=>ss>0&&!sons,['ss','sd'],'Nevara oʻgʻil asaba; nevara qizlar u bilan 2:1',SRC.q11+'; '+SRC.asaba],
 [()=>fatherAsaba,['father'],'Ota asaba (qoldiqni oladi)',SRC.q11+'; '+SRC.asaba],
 [()=>gfAsaba,['gf'],'Bobo asaba (ota oʻrnida)',malikiya?SRC.malikiya:SRC.jadd],
 [()=>!blk&&!jadd&&C('fb')>0,['fb','fs'],'Tugʻishgan aka-uka asaba; opa-singil u bilan 2:1',SRC.q176],
 [()=>fsMG,['fs'],'Tugʻishgan opa-singil qiz(lar) bilan «asaba maʼal-gʻayr»',SRC.ibnmas],
 [()=>!blk&&!jadd&&!C('fb')&&!fsMG&&C('pb')>0,['pb','ps'],'Otasi bir aka-uka asaba; opa-singil u bilan 2:1',SRC.q176],
 [()=>psMG,['ps'],'Otasi bir opa-singil qiz(lar) bilan «asaba maʼal-gʻayr»',SRC.ibnmas],
 ...FAR.map(k=>[()=>!jadd&&C(k)>0,[k],LBL[k]+' — eng yaqin erkak asaba',SRC.asaba])];
let win=null;for(const r of ranks)if(r[0]()){win=r;break}
const asabaKeys=win?win[1].filter(k=>C(k)>0):[];
if(win){const wl=LBL[win[1][0]];FAR.forEach(k=>{if(C(k)&&!asabaKeys.includes(k)&&!excl[k])excl[k]='Yaqinroq asaba ('+wl+') bor — mahrum'})}
const fk=Object.keys(fard);
let S=fk.reduce((a,k)=>a.add(fard[k]),ZERO);
let asl=fk.reduce((a,k)=>lcm(a,fard[k].d),1);
steps.unshift({t:'Farz ulushlar',d:fk.map(k=>LBL[k]+': '+fard[k].s()).join(', ')||'Farz ulush egasi yoʻq'});
const fin={};fk.forEach(k=>fin[k]=fard[k]);
let mode='normal',arhamShare=ZERO,baytShare=ZERO,res=ZERO,arh=null;
if(fk.length)steps.push({t:'Masalaning asli',d:'Maxrajlarning EKUKi = '+asl+'. Farz ulushlar yigʻindisi = '+S.mul(fr(asl,1)).s()+'/'+asl});
if(S.cmp(ONE)>0){mode='awl';fk.forEach(k=>fin[k]=fard[k].div(S));
 steps.push({t:'Avl (ulushlarni mutanosib kamaytirish)',d:'Ulushlar yigʻindisi 1 dan oshdi: masala '+asl+' dan '+S.mul(fr(asl,1)).s()+' ga «avl» qilinadi. Har kimning ulushi mutanosib kamayadi.'+(asabaKeys.length?' Asabaga hech narsa qolmadi.':''),s:SRC.awl})}
const hasArh=h.arh&&ARH.some(x=>(h.arh[x.k]|0)>0);
const jum=mz==='shafii'||mz==='maliki';
if(win){res=ONE.sub(S);if(res.cmp(ZERO)<0)res=ZERO;
 const units=asabaKeys.reduce((a,k)=>a+C(k)*(G(k)==='m'?2:1),0);
 asabaKeys.forEach(k=>{const u=C(k)*(G(k)==='m'?2:1);fin[k]=(fin[k]||ZERO).add(res.mul(fr(u,units)));
  why[k]=(why[k]?why[k]+'; ':'')+win[2];src[k]=(src[k]?src[k]+'; ':'')+win[3]});
 steps.push({t:'Asaba (qoldiq)',d:res.cmp(ZERO)>0?'Qoldiq '+res.s()+' — '+asabaKeys.map(k=>LBL[k]).join(' va ')+(asabaKeys.length>1?' oʻrtasida erkakka ikki ayol ulushi hisobida':'')+' beriladi.':'Farz ulushlardan keyin hech narsa qolmadi.',s:SRC.asaba});
 if(jum&&win[1][0]==='fb'&&!res.n&&spouseKey==='husband'&&mN>=2&&(fard.mb||fard.ms)){
  const pool=(fin.mb||ZERO).add(fin.ms||ZERO),heads=mN+C('fb')+C('fs');
  ['mb','ms','fb','fs'].forEach(k=>{if(C(k)){fin[k]=pool.mul(fr(C(k),heads));typ[k]='Mushtaraka';why[k]='Mushtaraka: tugʻishgan va onasi bir birodarlar 1/3 ni boshiga teng boʻlishadi (hammasi bir onadan)';src[k]=SRC.musht}});
  steps.push({t:'Mushtaraka',d:'Tugʻishgan aka-ukalar ham ona tomondan qarindosh boʻlgani uchun onasi bir birodarlar bilan 1/3 da teng sherik qilinadi ('+MZ[mz]+').',s:SRC.musht})}}
else if(S.cmp(ONE)<0){
 const others=fk.filter(k=>k!==spouseKey);
 if(others.length){mode='radd';const rem=ONE.sub(spF);const so=others.reduce((a,k)=>a.add(fard[k]),ZERO);
  others.forEach(k=>fin[k]=rem.mul(fard[k]).div(so));
  steps.push({t:'Radd (ortgan qismni qaytarish)',d:'Asaba yoʻq, '+ONE.sub(S).s()+' ortib qoldi. U '+(spouseKey?'turmush oʻrtogʻidan tashqari ':'')+'farz egalariga ulushlari nisbatida qaytariladi'+(spouseKey?' (turmush oʻrtogʻiga radd qilinmaydi)':'')+'.',s:SRC.radd});
  if(jum)notes.push(MZ[mz]+' mazhabining asl qavlida ortgan qism bayt ul-molga beriladi. Bayt ul-mol shariat boʻyicha tartibli boʻlmagani uchun mutaaxxir '+MZ[mz].toLowerCase()+' ulamolar radd bilan fatvo berganlar — hisob shu fatvo boʻyicha.')}
 else{const rest=ONE.sub(spF);
  if(hasArh){mode='arham';arhamShare=rest;arh=arhamDist(h.arh,mz);
   steps.push({t:'Zavil-arhom',d:(spouseKey?'Turmush oʻrtogʻi oʻz ulushini oldi. ':'')+'Farz egasi ham, asaba ham yoʻq — '+rest.s()+' zavil-arhomga. '+arh.m+'. '+arh.why.join('. ')+'.',s:SRC.radd});
   if(jum)notes.push(MZ[mz]+' mazhabining asl qavlida zavil-arhom emas, bayt ul-mol oladi; mutaaxxir ulamolar fatvosi bilan zavil-arhomga beriladi.')}
  else if(spouseKey){mode='raddSpouse';fin[spouseKey]=ONE;steps.push({t:'Turmush oʻrtogʻiga radd',d:'Boshqa merosxoʻr ham, zavil-arhom ham yoʻq. Mutaaxxir ulamolar fatvosiga koʻra (bayt ul-mol tartibli boʻlmagani uchun) qoldiq turmush oʻrtogʻiga qaytariladi.',s:'Ibn Obidin, «Radd al-muhtor», Faroiz kitobi'})}
  else{mode='bayt';baytShare=ONE;steps.push({t:'Bayt ul-mol',d:'Hech qanday merosxoʻr koʻrsatilmagan. Shariatda bunday mol bayt ul-molga (umum manfaatiga) oʻtadi.'})}}}
if(GF&&!maleDesc&&broN+sisN>0){if(HAN)notes.push('Bobo va aka-uka/opa-singillar: Abu Hanifa (Abu Bakr, Ibn Abbos r.a.) fikricha bobo ularni mahrum qiladi. Imomayn (Abu Yusuf, Muhammad), Shofiʼiy, Molikiy va Hanbaliy — Zayd ibn Sobit r.a. qavli boʻyicha muqosama qiladi. Boshqa mazhabni tanlab solishtiring.');
 else if(malikiya)notes.push('«Molikiya»: agar bobo boʻlmaganida onasi bir birodarlar 1/3 ni olib, aka-ukaga hech narsa qolmas edi; shuning uchun bobo 1/3 ni oladi va aka-ukalar mahrum (Imom Molik). Shofiʼiy va Hanbaliyda bobo 1/6, aka-uka 1/6.');
 else notes.push('Hanafiy mazhabida (Abu Hanifa) bobo aka-uka va opa-singillarni mahrum qiladi; bu yerda '+MZ[mz]+' boʻyicha Zayd ibn Sobit r.a. usuli qoʻllandi.')}
if(spouseKey==='husband'&&(M||gms.length)&&mN>=2&&C('fb')>0&&!desc&&!F&&!GF&&!res.n)notes.push(jum?'«Mushtaraka»: Hanafiy va Hanbaliy mazhabida tugʻishgan aka-ukalar bu yerda mahrum boʻlar edi.':'«Mushtaraka» (Himoriya): '+MZ[mz]+' mazhabida tugʻishgan aka-ukalar mahrum. Shofiʼiy va Molikiy mazhabida ular onasi bir birodarlar bilan 1/3 da sherik boʻladi.');
if(mode==='radd'&&spouseKey)notes.push('Turmush oʻrtogʻiga radd qilinmasligi — toʻrt mazhab ittifoqi.');
if(C('pgm')&&F&&!M&&mz!=='hanbali')notes.push('Hanbaliy mazhabida otaning onasi ota tirik boʻlsa ham 1/6 oladi.');
const rows=[];
HEIRS.forEach(x=>{const k=x.k;if(!C(k))return;
 if(excl[k]&&!fin[k]){rows.push({k,l:x.l,c:C(k),ex:excl[k],s:SRC.hajb});return}
 const f=fin[k]||ZERO;rows.push({k,l:x.l,c:C(k),f,per:f.div(fr(C(k),1)),w:why[k]||'',s:src[k]||'',type:typ[k]||(asabaKeys.includes(k)?(fard[k]?'Farz + asaba':'Asaba'):'Farz')})});
if(arh)ARH.forEach(x=>{const c=(h.arh[x.k]|0);if(!c)return;const f=arh.out[x.k]?arhamShare.mul(arh.out[x.k]):null;
 if(f&&f.n)rows.push({k:'a_'+x.k,l:x.l,c,f,per:f.div(fr(c,1)),w:'Zavil-arhom',s:arh.m,type:'Zavil-arhom'});else rows.push({k:'a_'+x.k,l:x.l,c,ex:'Zavil-arhom ichida yaqinrogʻi bor',s:arh.m})});
if(baytShare.n)rows.push({k:'bayt',l:'Bayt ul-mol',c:1,f:baytShare,per:baytShare,w:'Merosxoʻr yoʻq',s:'',type:'—'});
let base=1;rows.forEach(r=>{if(r.per)base=lcm(base,r.per.d)});
return{rows,mode,asl,S,base,steps,notes,mz,sum:rows.reduce((a,r)=>r.f?a.add(r.f):a,ZERO)}}
// ---- uncertain heir: fetus (homila), missing (mafqud), hermaphrodite (xunso)
const REL={child:['son','dau','farzandi'],sonchild:['ss','sd','oʻgʻlining farzandi'],full:['fb','fs','tugʻishgan birodari'],pat:['pb','ps','otasi bir birodari'],mat:['mb','ms','onasi bir birodari']};
function scen(u,mz){const[mk,fk]=REL[u.rel]||REL.child;
 if(u.type==='xunso')return[{l:'Erkak deb',a:{[mk]:1},who:mk},{l:'Ayol deb',a:{[fk]:1},who:fk}];
 if(u.type==='mafqud')return[{l:'Vafot etgan deb',a:{}},{l:'Tirik deb',a:{[u.key]:1},who:u.key}];
 const L=[[0,0],[1,0],[0,1]];
 if(mz==='hanbali')L.push([2,0],[0,2],[1,1]);
 if(mz==='shafii'||mz==='maliki')for(let m=0;m<=4;m++)for(let f=0;f<=4-m;f++)if(m+f>1)L.push([m,f]);
 return L.map(([m,f])=>({l:m+f?[m&&m+' oʻgʻil',f&&f+' qiz'].filter(Boolean).join(' + ')+(u.rel!=='child'?' ('+REL[u.rel][2]+')':''):'Tirik tugʻilmasa',a:{[mk]:m,[fk]:f},m,f,mk,fk}))}
function calcU(h){const u=h.unc;if(!u||!u.type||u.type==='none'||(u.type==='mafqud'&&!u.key))return calc(h);
 const mz=h.mz||'hanafi',S=scen(u,mz);
 const R=S.map(s=>{const hh=Object.assign({},h);Object.keys(s.a).forEach(k=>hh[k]=(hh[k]|0)+s.a[k]);return calc(hh)});
 const base=calc(h);const keys=HEIRS.filter(x=>(h[x.k]|0)>0&&!(x.sex&&x.sex!==h.sex)).map(x=>x.k);
 const per=(r,k,extra)=>{const row=r.rows.find(x=>x.k===k);if(!row||!row.f)return ZERO;return row.f.div(fr(row.c,1))};
 const arhK=base.rows.filter(x=>x.k.startsWith('a_')).map(x=>x.k);
 const all=keys.concat(arhK);
 let use,special=null,steps=[],notes=[...base.notes];
 const tbl=S.map((s,i)=>({l:s.l,mode:R[i].mode,v:Object.fromEntries(R[i].rows.filter(x=>x.f).map(x=>[x.k,x.f]))}));
 const minPer=k=>R.reduce((a,r)=>{const p=per(r,k);return a===null||p.cmp(a)<0?p:a},null);
 const cntK=k=>{const row=base.rows.find(x=>x.k===k);return row?row.c:(h[k]|0)};
 let rows=[];
 const mk=(k,f,w,s,t)=>{const b=base.rows.find(x=>x.k===k)||R.map(r=>r.rows.find(x=>x.k===k)).find(Boolean);const c=cntK(k);
  return f&&f.n?{k,l:b.l,c,f,per:f.div(fr(c,1)),w,s,type:t}:{k,l:b.l,c,ex:w||'Barcha ehtimollarning birida mahrum — hozircha ulush berilmaydi',s:''}};
 if(u.type==='xunso'&&mz==='hanafi'){
  const xs=R.map((r,i)=>per(r,S[i].who));const pick=xs[0].cmp(xs[1])<=0?0:1;const r=R[pick];
  rows=r.rows.map(x=>Object.assign({},x));const xr=rows.find(x=>x.k===S[pick].who);
  if(xr){if(xr.c>1){xr.c-=1;xr.f=xr.f.sub(xs[pick]);xr.per=xr.f.div(fr(xr.c,1))}else rows.splice(rows.indexOf(xr),1)}
  special={k:'xunso',l:'Xunso',c:1,f:xs[pick],per:xs[pick],w:'Abu Hanifa: xunsoga ikki holatdan kamrogʻi — '+S[pick].l.toLowerCase()+' hisoblanadi',s:'as-Sirojiyya, «Xunso» bobi',type:'Xunso'};
  steps.push({t:'Xunso (Hanafiy)',d:'Erkak deb: '+xs[0].s()+', ayol deb: '+xs[1].s()+'. Xunsoga kamrogʻi beriladi va qolganlar shu holat boʻyicha oladi.',s:special.s})}
 else if(u.type==='xunso'&&(mz==='maliki'||mz==='hanbali')){
  const avg=k=>per(R[0],k).add(per(R[1],k)).div(fr(2,1));
  rows=all.map(k=>{const c=cntK(k);return mk(k,avg(k).mul(fr(c,1)),'Ikki holat (erkak/ayol) ulushlarining oʻrtachasi','Ibn Qudoma, al-Mugʻniy, «Xunso» bobi','Oʻrtacha')});
  const xf=per(R[0],S[0].who).add(per(R[1],S[1].who)).div(fr(2,1));
  special={k:'xunso',l:'Xunso',c:1,f:xf,per:xf,w:'Erkak va ayol ulushining yarmi yigʻindisi',s:mz==='maliki'?'Molikiy: Ibn Abbos r.a. qavli':'Hanbaliy: holati aniqlanishidan umid boʻlmasa',type:'Xunso'};
  steps.push({t:'Xunso ('+MZ[mz]+')',d:'Har bir merosxoʻrga ikki holatdagi ulushining oʻrtachasi beriladi.'+(mz==='hanbali'?' Agar holati aniqlanishidan umid boʻlsa (balogʻatdan oldin), Hanbaliy mazhabida ham Shofiʼiy kabi eng kamini berib, qolgani toʻxtatiladi.':''),s:special.s})}
 else{
  rows=all.map(k=>{const c=cntK(k);const m=minPer(k);return mk(k,m.mul(fr(c,1)),'Barcha ehtimollardagi eng kam ulush beriladi','Ehtiyot qoidasi: '+(u.type==='homila'?'homila':u.type==='mafqud'?'mafqud':'xunso')+' bobi','Eng kam (vaqtincha)')});
  let given=rows.reduce((a,r)=>r.f?a.add(r.f):a,ZERO);
  if(u.type==='xunso'){const xm=R.reduce((a,r,i)=>{const p=per(r,S[i].who);return a===null||p.cmp(a)<0?p:a},null);if(xm.n){rows.push({k:'xunso',l:'Xunso',c:1,f:xm,per:xm,w:'Ikki holatdan kamrogʻi',s:'Shofiʼiy: an-Navaviy, Minhoj',type:'Xunso'});given=given.add(xm)}}
  const rest=ONE.sub(given);
  const L={homila:'Homila uchun zaxira (mavquf)',mafqud:'Bedarak yoʻqolgan uchun zaxira (mavquf)',xunso:'Toʻxtatilgan qism (mavquf)'}[u.type];
  if(rest.n)special={k:'reserve',l:L,c:1,f:rest,per:rest,w:u.type==='homila'?'Tugʻilgach haqiqiy holat boʻyicha qayta hisoblanadi; ortgani boshqalarga qaytariladi':u.type==='mafqud'?'Uning taqdiri aniqlangach (yoki qozi vafotiga hukm qilgach) qayta hisoblanadi':'Holati aniqlangach taqsimlanadi',s:'',type:'Mavquf'};
  steps.push({t:{homila:'Homila',mafqud:'Bedarak yoʻqolgan (mafqud)',xunso:'Xunso ('+MZ[mz]+')'}[u.type],d:S.length+' ta ehtimol hisoblandi. Har bir merosxoʻrga ularning eng kami beriladi'+(rest.n?', qolgan '+rest.s()+' qism toʻxtatiladi':'')+'.',s:''})}
 if(u.type==='homila')notes.push({hanafi:'Hanafiy (Abu Yusuf qavli, fatvo shunga): homila uchun bitta oʻgʻil yoki bitta qiz ulushidan koʻprogʻi zaxiralanadi.',hanbali:'Hanbaliy: homila uchun ikki oʻgʻil yoki ikki qiz ulushidan koʻprogʻi zaxiralanadi.',shafii:'Shofiʼiy: homila soni chegaralanmagan; bu yerda 4 tagacha ehtimol hisoblandi, ulushi oʻzgaradiganlarga eng kami beriladi.',maliki:'Molikiy: afzali — tugʻilguncha taqsimotni kechiktirish. Zarurat boʻlsa, bu yerdagi kabi eng kam ulushlar beriladi (4 tagacha ehtimol).'}[mz]);
 if(u.type==='mafqud')notes.push({hanafi:'Hanafiy: mafqud tengdoshlari vafot etguncha (zohir rivoyat), keyingi fatvoda — qozi belgilagan muddat (koʻpincha 90 yosh) kutiladi.',shafii:'Shofiʼiy: qozi ijtihodi bilan vafotiga hukm qilinguncha kutiladi.',maliki:'Molikiy: halokat ehtimoli yuqori holatda 4 yil (Umar r.a. hukmi), boshqa holatda 70–80 yoshgacha.',hanbali:'Hanbaliy: halokat ehtimoli yuqori boʻlsa 4 yil, aks holda 90 yoshgacha kutiladi.'}[mz]);
 rows=rows.filter(Boolean);if(special)rows.push(special);
 let bb=1;rows.forEach(r=>{if(r.per)bb=lcm(bb,r.per.d)});
 return{rows,mode:base.mode,unc:u.type,asl:base.asl,base:bb,steps:base.steps.concat(steps),notes,mz,tbl,sum:rows.reduce((a,r)=>r.f?a.add(r.f):a,ZERO)}}
// ---- munosaxa & those who died together
function calcM(hA,m,distA){
 const out=[],steps=[],notes=[];const mz=hA.mz||'hanafi';const k=m.key;
 const hB=Object.assign({},m.hB,{mz});
 const A=calc(hA);const rowB=A.rows.find(x=>x.k===k);
 const push=(src,r,amt,skip)=>r.rows.forEach(x=>{if(x.k===skip)return;if(x.f&&x.f.n)out.push({src,l:x.l,c:x.c,per:amt*x.per.val(),f:x.f});else if(x.ex)out.push({src,l:x.l,c:x.c,ex:x.ex})});
 if(!m.gharqa){
  if(!rowB||!rowB.f){notes.push('Tanlangan merosxoʻr 1-marhumdan meros olmaydi (mahrum), shuning uchun munosaxa yoʻq.');push('1-marhumdan',A,distA);return{out,steps,notes,A}}
  const shB=rowB.per;const B=calc(hB);
  A.rows.forEach(x=>{if(x.f&&x.f.n){if(x.k===k){if(x.c>1)out.push({src:'1-marhumdan',l:x.l,c:x.c-1,per:distA*x.per.val(),f:x.per.mul(fr(x.c-1,1))})}else out.push({src:'1-marhumdan',l:x.l,c:x.c,per:distA*x.per.val(),f:x.f})}});
  const tot=distA*shB.val()+(+m.estateB||0);
  push('2-marhumdan',B,tot);
  steps.push({t:'1-marhum taqsimoti',d:'2-marhum ('+LBL[k]+') ulushi: '+shB.s()+' = '+fmtN(distA*shB.val())});
  steps.push({t:'2-marhumning merosi',d:'Uning 1-marhumdan olgan ulushi'+(+m.estateB?' va oʻz mol-mulki ('+fmtN(+m.estateB)+')':'')+' = '+fmtN(tot)+' — uning oʻz merosxoʻrlariga boʻlinadi. Har bir merosxoʻr ulushi 1-marhum molida: '+B.rows.filter(x=>x.f&&x.f.n).map(x=>x.l+' '+shB.mul(x.f).s()).join(', ')+'.',s:'Munosaxa — as-Sirojiyya, «Munosaxa» bobi'});
  return{out,steps,notes,A,B,shB,bTot:tot}}
 const hA2=Object.assign({},hA,{[k]:Math.max(0,(hA[k]|0)-1)});
 if(mz!=='hanbali'){const A2=calc(hA2),B=calc(hB);push('1-marhumdan',A2,distA);push('2-marhumdan',B,+m.estateB||0);
  steps.push({t:'Birga halok boʻlganlar ('+MZ[mz]+')',d:'Kim oldin vafot etgani nomaʼlum boʻlgani uchun ular bir-biridan meros olmaydi: har birining moli faqat tirik merosxoʻrlariga boʻlinadi.',s:'Zayd ibn Sobit r.a. hukmi (Yamoma va Harra halokatlari); jumhur'});
  return{out,steps,notes,A:A2,B,bTot:+m.estateB||0}}
 const rev=m.rev;const A1=calc(hA);const sB=(A1.rows.find(x=>x.k===k)||{}).per||ZERO;
 const B0=calc(hB);const hB2=Object.assign({},hB,{[rev]:(hB[rev]|0)+1});const B1=calc(hB2);const sA=rev?((B1.rows.find(x=>x.k===rev)||{}).per||ZERO):ZERO;
 const A2=calc(hA2);const EB=+m.estateB||0;
 A1.rows.forEach(x=>{if(x.f&&x.f.n){if(x.k===k){if(x.c>1)out.push({src:'1-marhumdan',l:x.l,c:x.c-1,per:distA*x.per.val(),f:x.per.mul(fr(x.c-1,1))})}else out.push({src:'1-marhumdan',l:x.l,c:x.c,per:distA*x.per.val(),f:x.f})}});
 push('1-marhumning 2-marhumga tushgan ulushidan',B0,distA*sB.val());
 B1.rows.forEach(x=>{if(x.k===rev)return;if(x.f&&x.f.n)out.push({src:'2-marhumdan',l:x.l,c:x.c,per:EB*x.per.val(),f:x.f})});
 push('2-marhumning 1-marhumga tushgan ulushidan',A2,EB*sA.val());
 steps.push({t:'Birga halok boʻlganlar (Hanbaliy)',d:'Har biri ikkinchisining asl molidan (meros orqali kelganidan emas) meros oladi: 2-marhumga 1-marhumdan '+sB.s()+', 1-marhumga 2-marhumdan '+sA.s()+'. Bu ulushlar har birining tirik merosxoʻrlariga oʻtadi.',s:'Ali va Umar r.a. qavli; Ibn Qudoma, al-Mugʻniy, «Gʻarqo» bobi'});
 notes.push('Hanbaliy mazhabida bu usul merosxoʻrlar vafot tartibi haqida oʻzaro daʼvo qilmasa qoʻllanadi; daʼvo boʻlsa — jumhur kabi bir-biridan meros olmaydi.');
 if(!rev)notes.push('1-marhumning 2-marhumga nisbatan kimligini tanlang — aks holda teskari ulush hisoblanmaydi.');
 return{out,steps,notes,A:A1,B:B0,bTot:distA*sB.val()}}
const fmtN=x=>(Math.round(x*100)/100).toLocaleString('ru-RU',{maximumFractionDigits:2});
if(typeof module!=='undefined')module.exports={calc,calcU,calcM,HEIRS,ARH,MZ,fr};
