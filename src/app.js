const COLORS=['#1d3a9e','#12a5a5','#f0b429','#d1495b','#5b8def','#7a5195','#2e9e5b','#ef8a3c','#3d5a80','#c06c84'];
const PRESETS=[
['Oddiy oila',{sex:'m',wives:1,son:2,dau:1,mother:1}],
['Minbariya (avl)',{sex:'m',wives:1,dau:2,father:1,mother:1}],
['Umariya',{sex:'f',husband:1,father:1,mother:1}],
['Ibn Masʼud masalasi',{sex:'m',dau:1,sd:1,fs:1}],
['Radd',{sex:'m',wives:1,mother:1,dau:1}],
['Mushtaraka',{sex:'f',husband:1,mother:1,mb:2,fb:1,mz:'shafii'}],
['Akdariya',{sex:'f',husband:1,mother:1,gf:1,fs:1,mz:'shafii'}],
['Bobo va aka-ukalar',{sex:'m',wives:1,gf:1,fb:2,mz:'hanbali'}],
['Homila',{sex:'m',wives:1,mother:1,son:1,unc_type:'homila',unc_rel:'child'}],
['Xunso',{sex:'m',son:1,dau:1,unc_type:'xunso',unc_rel:'child'}],
['Zavil-arhom',{sex:'m',wives:1,a_dsn:1,a_dsd:2,a_xola:1}],
['Munosaxa',{sex:'m',wives:1,son:2,dau:1,mun_on:true,mun_key:'son',b_mother:1,b_fb:1,b_fs:1}]];
const APPS=[
['Faroiz (Hilol Nashr)','iOS ilovasi, oʻzbek tilida (lotin va kirill). Merosni hisoblaydi.','Olingan andoza: oʻzbekcha faroiz atamalari, oddiy kiritish.'],
['Faraid – Inheritance Calculator','iOS, toʻrt mazhab (Hanafiy, Shofiʼiy, Molikiy, Hanbaliy), doiraviy diagramma va har natija uchun dalil.','Olingan andoza: mazhab tanlash, har ulush yonida dalil, rangli diagramma.'],
['iFaraid Calculator','iOS, shajara (oila daraxti) orqali qarindosh qoʻshish, masalalarni saqlash; Malayziya shofiʼiy amaliyoti.','Olingan andoza: kiritilganlarni saqlab qolish.'],
['Qistas','Mac dasturi: ulushlarni butun son va foizda, izoh bilan beradi.','Olingan andoza: «masala asli» va har kishiga butun sonli ulush.'],
['Sharia Wiz','Veb-kalkulyator: farz ulushlar, asaba tartibi, radd va avl.','Olingan andoza: hisob yoʻlini bosqichma-bosqich koʻrsatish.'],
['e-Faraid / K-Faraid (MAIS, Malayziya)','Rasmiy diniy kengash tizimi: merosxoʻrlar soni va qarindoshligi boʻyicha taqsimot.','Olingan andoza: tarika → qarz → vasiyat → meros ketma-ketligi.']];
const REF=[
['Er','1/2 yoki 1/4','Farzand yoʻq — 1/2; farzand bor — 1/4','Niso 12'],
['Xotin(lar)','1/4 yoki 1/8','Farzand yoʻq — 1/4; bor — 1/8; bir nechtasi teng boʻladi','Niso 12'],
['Ota','1/6, asaba yoki 1/6 + asaba','Oʻgʻil farzand bor — 1/6; faqat qiz bor — 1/6+qoldiq; farzand yoʻq — asaba','Niso 11; Buxoriy 6732'],
['Ona','1/3, 1/6 yoki qoldiqning 1/3','Farzand yoki 2+ birodar bor — 1/6; er/xotin + ota bilan — qoldiqning 1/3','Niso 11; Umar r.a. hukmi'],
['Bobo','Ota kabi','Ota yoʻq boʻlsa; aka-ukalar bilan — mazhablar farqi (pastda)','Ijmoʻ; Abu Bakr va Zayd r.a.'],
['Buvi(lar)','1/6','Ona yoʻq boʻlsa; ikki buvi sherik; otaning onasini ota mahrum qiladi (Hanbaliydan boshqa)','Abu Dovud 2894'],
['Qiz','1/2, 2/3 yoki asaba','Yolgʻiz — 1/2; 2+ — 2/3; oʻgʻil bilan — 2:1 asaba','Niso 11'],
['Oʻgʻilning qizi','1/2, 2/3, 1/6 yoki asaba','Qiz yoʻq — qiz kabi; bitta qiz bilan — 1/6; 2+ qiz bilan — mahrum (nevara oʻgʻil boʻlmasa)','Niso 11; Buxoriy 6736'],
['Tugʻishgan opa-singil','1/2, 2/3 yoki asaba','Farzand, ota, bobo yoʻq: yolgʻiz — 1/2; 2+ — 2/3; qizlar bilan — asaba','Niso 176; Buxoriy 6736'],
['Otasi bir opa-singil','1/2, 2/3, 1/6 yoki asaba','Bitta tugʻishgan opa-singil bilan — 1/6','Niso 176; ijmoʻ'],
['Onasi bir birodar','1/6 yoki 1/3','Farzand, ota, bobo yoʻq: yolgʻiz — 1/6; 2+ — 1/3, erkak-ayol teng','Niso 12']];
const MZT=[
['Bobo va aka-uka/opa-singillar','Bobo ularni mahrum qiladi (Abu Hanifa; Abu Bakr r.a.)','Muqosama — Zayd r.a. usuli','Muqosama; «Molikiya» masalasida bobo 1/3','Muqosama — Zayd r.a. usuli'],
['Akdariya (er, ona, bobo, opa-singil)','Opa-singil mahrum','Er 9, ona 6, bobo 8, opa-singil 4 (27 dan)','Shofiʼiy kabi','Shofiʼiy kabi'],
['Mushtaraka (er, ona, 2+ onasi bir, tugʻishgan aka-uka)','Tugʻishgan aka-uka mahrum','1/3 da hammasi teng sherik','Shofiʼiy kabi','Hanafiy kabi'],
['Ota tirik boʻlsa, otaning onasi','Mahrum','Mahrum','Mahrum','1/6 oladi'],
['Ortgan qism (radd)','Radd (turmush oʻrtogʻidan boshqaga)','Asli: bayt ul-mol; mutaaxxirlar: radd','Asli: bayt ul-mol; mutaaxxirlar: radd','Radd'],
['Zavil-arhom','Sinflar tartibi (ahl al-qaroba)','Tanzil (mutaaxxirlar)','Tanzil (mutaaxxirlar)','Tanzil'],
['Homila uchun zaxira','1 oʻgʻil yoki 1 qizdan koʻprogʻi','Son chegarasiz — eng ehtiyotli','Afzali kutish; aks holda Shofiʼiy kabi','2 oʻgʻil yoki 2 qizdan koʻprogʻi'],
['Xunso','Ikki holatdan kamrogʻi','Hammaga eng kami, qolgani toʻxtatiladi','Ikki holat oʻrtachasi','Umid boʻlmasa — oʻrtacha'],
['Birga halok boʻlganlar','Bir-biridan meros olmaydi','Bir-biridan meros olmaydi','Bir-biridan meros olmaydi','Asl molidan bir-biridan oladi']];
const ASABA=['Oʻgʻil (qizlar bilan 2:1)','Oʻgʻilning oʻgʻli (oʻgʻilning qizlari bilan)','Ota','Bobo','Tugʻishgan aka-uka (opa-singillar bilan); yoki qizlar bilan boʻlgan tugʻishgan opa-singil','Otasi bir aka-uka; yoki qizlar bilan boʻlgan otasi bir opa-singil','Tugʻishgan aka-ukaning oʻgʻli','Otasi bir aka-ukaning oʻgʻli','Tugʻishgan amaki','Otasi bir amaki','Tugʻishgan amakining oʻgʻli','Otasi bir amakining oʻgʻli'];
const HINT={homila:'Homila tirik tugʻilsa merosxoʻr boʻladi. Ehtimolli holatlar hisoblanib, har kimga eng kam ulushi beriladi, qolgani tugʻilguncha saqlanadi.',mafqud:'Yuqorida bedarak yoʻqolgan kishini sanamang — u shu yerda tanlanadi. Tirik va vafot etgan holatlar hisoblanadi.',xunso:'Yuqorida xunsoni sanamang. Erkak va ayol holatlari hisoblanib, mazhab qoidasi boʻyicha birlashtiriladi.'};
const $=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=x=>(Math.round(x*100)/100).toLocaleString('ru-RU',{maximumFractionDigits:2});
const money=x=>{const c=esc(st.cur||'');return fmt(x)+' '+c+(st.usd_on&&st.usd_rate>0?' <span class="usd">≈ $'+fmt(x/st.usd_rate)+'</span>':'')};
const pct=x=>(Math.round(x*10000)/100).toLocaleString('ru-RU')+'%';
const MKEYS=['estate','funeral','debt','will','mun_estate','usd_rate'];
const SEL=['unc_type','unc_rel','unc_key','mun_key','mun_rev'];
let st={};
function blank(){const o={sex:'m',mz:'hanafi',estate:120000000,cur:'soʻm',funeral:0,debt:0,will:0,unc_type:'none',unc_rel:'child',unc_key:'son',mun_on:false,mun_mode:'m',mun_key:'son',mun_rev:'father',mun_estate:0,b_sex:'m',usd_on:false,usd_rate:12000,usd_man:false};
 HEIRS.forEach(x=>{o[x.k]=0;o['b_'+x.k]=0});ARH.forEach(x=>o['a_'+x.k]=0);return o}
const DEF=Object.assign(blank(),{funeral:2000000,debt:8000000,wives:1,son:2,dau:1,mother:1});
const row=(id,l,max,sex)=>`<div class="hr" data-id="${id}" ${sex?`data-sex="${sex}"`:''}><span>${l}</span><div class="step"><button type="button" data-d="-1" data-t="${id}" aria-label="${l}: kamaytirish">−</button><input type="number" id="${id}" min="0" max="${max}" inputmode="numeric" aria-label="${l} soni"><button type="button" data-d="1" data-t="${id}" aria-label="${l}: koʻpaytirish">+</button></div></div>`;
const grid=(pre,open)=>[...new Set(HEIRS.map(x=>x.grp))].map((g,i)=>`<details class="grp" ${i<open?'open':''}><summary>${g}</summary>${HEIRS.filter(x=>x.grp===g).map(x=>row(pre+x.k,x.l,x.max,x.sex)).join('')}</details>`).join('');
$('heirs').innerHTML=grid('h-',3);$('bheirs').innerHTML=grid('b-',2);
$('arhs').innerHTML=ARH.map(x=>row('a-'+x.k,x.l,30)).join('');
const opts=(list)=>list.map(x=>`<option value="${x.k}">${x.l}</option>`).join('');
$('unc-key').innerHTML=opts(HEIRS);$('mun-key').innerHTML=opts(HEIRS);$('mun-rev').innerHTML=opts(HEIRS.filter(x=>['husband','wives','father','mother','gf','pgm','mgm','son','dau','ss','sd','fb','fs','pb','ps','mb','ms'].includes(x.k)));
$('presets').innerHTML='<span class="ex" style="width:100%">Namuna masalalar:</span>'+PRESETS.map((p,i)=>`<button type="button" class="btn" data-p="${i}">${p[0]}</button>`).join('');
$('apps').innerHTML=APPS.map(a=>`<article><h3>${a[0]}</h3><p>${a[1]}</p><p class="took">${a[2]}</p></article>`).join('');
$('ref').innerHTML=REF.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('');
$('mzt').innerHTML=MZT.map(r=>`<tr>${r.map((c,i)=>i?`<td>${c}</td>`:`<td><b>${c}</b></td>`).join('')}</tr>`).join('');
$('asabalist').innerHTML=ASABA.map(a=>`<li>${a}</li>`).join('');
const fid=k=>k.replace('_','-');
function toForm(){$('sex-'+st.sex).checked=true;$('bsex-'+st.b_sex).checked=true;$('munm-'+st.mun_mode).checked=true;
 MKEYS.forEach(k=>$(fid(k)).value=fmtIn(String(st[k]||0).replace('.',',')));$('cur').value=st.cur;$('mun-on').checked=!!st.mun_on;$('usd-on').checked=!!st.usd_on;
 SEL.forEach(k=>$(fid(k)).value=st[k]);
 HEIRS.forEach(x=>{$('h-'+x.k).value=st[x.k]||0;$('b-'+x.k).value=st['b_'+x.k]||0});ARH.forEach(x=>$('a-'+x.k).value=st['a_'+x.k]||0);
 if(st.unc_type!=='none')$('d-unc').open=true;if(st.mun_on)$('d-mun').open=true;if(ARH.some(x=>st['a_'+x.k]))$('d-arh').open=true;vis()}
function vis(){document.querySelectorAll('#heirs .hr[data-sex]').forEach(e=>e.hidden=e.dataset.sex!==st.sex);
 document.querySelectorAll('#bheirs .hr[data-sex]').forEach(e=>e.hidden=e.dataset.sex!==st.b_sex);
 $('l-rel').hidden=!(st.unc_type==='homila'||st.unc_type==='xunso');$('l-key').hidden=st.unc_type!=='mafqud';
 $('unc-hint').textContent=HINT[st.unc_type]||'';$('mun-box').hidden=!st.mun_on;$('usd-box').hidden=!st.usd_on;$('usd-src').textContent=st.usd_src||'Taxminiy kurs — Markaziy bankning kunlik kursini kiriting.';$('l-rev').hidden=!(st.mun_mode==='g'&&st.mz==='hanbali');
 document.querySelectorAll('.hr').forEach(e=>e.classList.toggle('on',(+$(e.dataset.id).value)>0))}
function save(){try{localStorage.setItem('meros-v2',JSON.stringify(st))}catch(e){}}
const num=i=>Math.max(0,parseFloat($(i).value.replace(/[\s\u00a0\u202f]/g,'').replace(',','.'))||0),cnt=(i,m)=>Math.min(m,Math.max(0,parseInt($(i).value)||0));
function read(){st.sex=$('sex-f').checked?'f':'m';st.b_sex=$('bsex-f').checked?'f':'m';st.mun_mode=$('munm-g').checked?'g':'m';
 MKEYS.forEach(k=>st[k]=num(fid(k)));st.cur=$('cur').value;st.mun_on=$('mun-on').checked;st.usd_on=$('usd-on').checked;SEL.forEach(k=>st[k]=$(fid(k)).value);
 HEIRS.forEach(x=>{st[x.k]=cnt('h-'+x.k,x.max);st['b_'+x.k]=cnt('b-'+x.k,x.max)});ARH.forEach(x=>st['a_'+x.k]=cnt('a-'+x.k,30))}
function input(mz){const h={sex:st.sex,mz:mz||st.mz,arh:{}};HEIRS.forEach(x=>h[x.k]=st[x.k]);ARH.forEach(x=>h.arh[x.k]=st['a_'+x.k]);
 if(st.unc_type!=='none'&&!st.mun_on)h.unc={type:st.unc_type,rel:st.unc_rel,key:st.unc_key};return h}
function bars(rows,dist,cur){const live=rows.filter(x=>x.f&&x.f.n>0);
 return[`<div class="strip">${live.map((x,i)=>`<i style="width:${x.f.val()*100}%;background:${COLORS[i%COLORS.length]}" title="${esc(x.l)}"></i>`).join('')}</div>`,
 `<div class="rows">${live.map((x,i)=>`<div class="row"><div class="t"><b>${esc(x.l)}${x.c>1?' × '+x.c:''}</b><span><b>${x.f.s()}</b> · ${pct(x.f.val())} · ${money(dist*x.f.val())}</span></div><div class="bar"><i style="width:${x.f.val()*100}%;background:${COLORS[i%COLORS.length]}"></i></div><div class="w">${esc(x.type)}: ${esc(x.w)}</div>${x.s?`<div class="s">Dalil: ${esc(x.s)}</div>`:''}</div>`).join('')||'<p class="ex">Chap tomonda kamida bitta merosxoʻrni belgilang yoki namuna masalani tanlang.</p>'}</div>`].join('')}
const exList=rows=>{const ex=rows.filter(x=>x.ex);return ex.length?`<h3 style="margin-top:20px">Mahrum yoki toʻxtatilganlar</h3><ul class="ex">${ex.map(x=>`<li><b>${esc(x.l)}</b> — ${esc(x.ex)}</li>`).join('')}</ul>`:''};
const MODE={normal:'Oddiy',awl:'Avl',radd:'Radd',arham:'Zavil-arhom',raddSpouse:'Radd (turmush oʻrtogʻiga)',bayt:'Bayt ul-mol'};
function render(){vis();const cur=esc(st.cur||'');
 const net=Math.max(0,st.estate-st.funeral-st.debt),cap=net/3,will=Math.min(st.will,cap),dist=net-will;
 const n=[];if(st.will>cap)n.push('Vasiyat qolgan molning 1/3 qismidan ('+fmt(cap)+' '+st.cur+') oshdi — faqat 1/3 hisobga olindi. Ortiqchasi merosxoʻrlarning roziligi bilan ijro etiladi (Buxoriy 2742).');
 if(st.funeral+st.debt>st.estate)n.push('Qarz va dafn xarajatlari meros miqdoridan oshdi — merosxoʻrlarga hech narsa qolmaydi.');
 if(st.mun_on&&st.unc_type!=='none')n.push('Munosaxa yoqilganda maxsus holat (homila/mafqud/xunso) hisobga olinmaydi — ularni alohida hisoblang.');
 const pre={t:'Mol-mulkdan haqlarni ayirish',d:`${fmt(st.estate)} − dafn ${fmt(st.funeral)} − qarz ${fmt(st.debt)} − vasiyat ${fmt(will)} = ${fmt(dist)} ${st.cur}`,s:'Niso 11–12; Termiziy 2094'};
 let steps,txt=['Meros taqsimoti — '+MZ[st.mz]+' mazhabi','Marhum: '+(st.sex==='m'?'erkak':'ayol'),'Taqsimlanadigan meros: '+fmt(dist)+' '+st.cur,''];
 if(st.mun_on){const hB={sex:st.b_sex};HEIRS.forEach(x=>hB[x.k]=st['b_'+x.k]);
  const r=calcM(input(),{key:st.mun_key,hB,estateB:st.mun_estate,gharqa:st.mun_mode==='g',rev:st.mun_rev},dist);
  $('o-title').textContent=st.mun_mode==='g'?'Birga halok boʻlganlar':'Munosaxa natijasi';
  const tot=r.out.reduce((a,x)=>a+(x.per!=null?x.per*x.c:0),0);
  $('figs').innerHTML=`<div><small>1-marhum merosi</small><b>${money(dist)}</b></div><div><small>2-marhumning oʻz moli</small><b>${money(st.mun_estate)}</b></div><div><small>Mazhab</small><b>${MZ[st.mz]}</b></div>`;
  $('rows').innerHTML='<h3>1-marhum taqsimoti</h3>'+bars(r.A.rows,dist,cur)+(r.B?'<h3>2-marhumning merosxoʻrlari</h3>'+bars(r.B.rows,r.bTot||0,cur):'');
  const live=r.out.filter(x=>x.per!=null&&x.per>0);
  $('tbl').innerHTML=`<h3>Yakuniy taqsimot</h3><div class="scroll"><table class="stack"><thead><tr><th>Merosxoʻr</th><th>Qayerdan</th><th>Soni</th><th>Har biriga summa</th></tr></thead><tbody>${live.map(x=>`<tr><td>${esc(x.l)}</td><td>${esc(x.src)}</td><td class="n">${x.c}</td><td class="n">${money(x.per)}</td></tr>`).join('')}<tr><td><b>Jami</b></td><td></td><td></td><td class="n"><b>${money(tot)}</b></td></tr></tbody></table></div><p class="ex">Bir kishi ikki marhumdan ham meros olsa (masalan, 1-marhumning xotini 2-marhumning onasi), uning summalarini qoʻshing.</p>`;
  $('excl').innerHTML=exList(r.out.filter(x=>x.ex).map(x=>({l:x.l+' ('+x.src+')',ex:x.ex})));
  n.push(...(r.A.notes||[]),...r.notes);steps=[pre,...r.A.steps,...r.steps];$('cmp').innerHTML='';tabs(null);
  txt.push(...live.map(x=>`${x.l} (${x.src})${x.c>1?' — '+x.c+' kishi, har biriga':':'} ${fmt(x.per)} ${st.cur}`))}
 else{const r=calcU(input());const live=r.rows.filter(x=>x.f&&x.f.n>0);
  $('o-title').textContent=live.length?'Natija':'Merosxoʻrlarni kiriting';
  const mt=r.unc?{homila:'Homila',mafqud:'Mafqud',xunso:'Xunso'}[r.unc]+' · '+MODE[r.mode]:MODE[r.mode];
  $('figs').innerHTML=`<div><small>Taqsimlanadigan meros</small><b>${money(dist)}</b></div><div><small>Masala asli (umumiy maxraj)</small><b>${r.base}</b></div><div><small>${MZ[st.mz]} · masala turi</small><b>${r.mode==='normal'&&!r.unc?mt:`<span class="badge">${mt}</span>`}</b></div>`;
  $('rows').innerHTML=bars(r.rows,dist,cur);
  $('tbl').innerHTML=(live.length?`<div class="scroll"><table class="stack"><thead><tr><th>Merosxoʻr</th><th>Soni</th><th>Har biriga ulush</th><th>Har biriga summa</th></tr></thead><tbody>${r.rows.filter(x=>x.f).map(x=>`<tr><td>${esc(x.l)}</td><td class="n">${x.c}</td><td class="n">${x.per.mul(fr(r.base,1)).s()}/${r.base} (${pct(x.per.val())})</td><td class="n">${money(dist*x.per.val())}</td></tr>`).join('')}</tbody></table></div>`:'')+
   (r.tbl?`<h3 style="margin-top:20px">Ehtimollar (${r.tbl.length})</h3><div class="scroll"><table class="stack"><thead><tr><th>Holat</th><th>Taqsimot</th></tr></thead><tbody>${r.tbl.map(t=>`<tr><td>${esc(t.l)}</td><td>${Object.entries(t.v).map(([k,f])=>esc((HEIRS.find(x=>x.k===k)||ARH.find(x=>'a_'+x.k===k)||{l:k}).l)+' '+f.s()).join(', ')}</td></tr>`).join('')}</tbody></table></div>`:'');
  $('excl').innerHTML=exList(r.rows);
  n.push(...r.notes.filter(x=>typeof x==='string'));steps=[pre,...r.steps];
  const all=Object.keys(MZ).map(m=>calcU(input(m)));const ks=[];all.forEach(a=>a.rows.forEach(x=>{if(!ks.find(k=>k.k===x.k))ks.push({k:x.k,l:x.l})}));
  const cell=(a,k)=>{const x=a.rows.find(y=>y.k===k);return x&&x.f&&x.f.n?x.f.s():'—'};
  const diff=ks.some(k=>new Set(all.map(a=>cell(a,k.k))).size>1);
  tabs(all);$('cmp').innerHTML=live.length?(diff?`<h3 style="margin-top:20px">Toʻrt mazhabda solishtirish</h3><div class="scroll"><table class="stack"><thead><tr><th>Merosxoʻr</th>${Object.keys(MZ).map(m=>`<th class="${m===st.mz?'cur':''}">${MZ[m]}</th>`).join('')}</tr></thead><tbody>${ks.map(k=>`<tr><td>${esc(k.l)}</td>${all.map((a,i)=>`<td class="n ${Object.keys(MZ)[i]===st.mz?'cur':''}">${cell(a,k.k)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:'<p class="ex" style="margin-top:16px">Bu masalada toʻrt mazhab natijasi bir xil.</p>'):'';
  if(st.usd_on&&st.usd_rate>0)txt.splice(3,0,'Dollarda: $'+fmt(dist/st.usd_rate)+' (1 $ = '+fmt(st.usd_rate)+' '+st.cur+')');
  txt.push('Masala turi: '+mt,...r.rows.filter(x=>x.f).map(x=>`${x.l}${x.c>1?' ('+x.c+' kishi)':''}: ${x.f.s()} = ${fmt(dist*x.f.val())} ${st.cur}${x.c>1?'; har biriga '+fmt(dist*x.per.val()):''}${x.s?' — '+x.s:''}`),...r.rows.filter(x=>x.ex).map(x=>x.l+': mahrum — '+x.ex))}
 $('notes').innerHTML=n.map(t=>`<div class="note">${esc(t)}</div>`).join('');
 $('how').innerHTML=steps.map(s=>`<li><b>${esc(s.t)}.</b> ${esc(s.d)}${s.s?`<small>${esc(s.s)}</small>`:''}</li>`).join('');
 st._txt=txt.join('\n');save();try{if(location.hash!=='#'+HASH[st.mz])history.replaceState(null,'','#'+HASH[st.mz])}catch(e){}}
const HASH={hanafi:'hanafiy',shafii:'shofiiy',maliki:'molikiy',hanbali:'hanbaliy'};
function tabs(all){const sig=a=>a?a.rows.map(x=>x.k+':'+(x.f?x.f.s():'-')).join('|'):'';const cur=all?all[Object.keys(MZ).indexOf(st.mz)]:null;
 document.querySelectorAll('#mzbar button').forEach((b,i)=>{const m=b.dataset.m,on=m===st.mz;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;
  const d=all&&sig(all[i])!==sig(cur);b.classList.toggle('df',!!d);b.querySelector('small').textContent=!all?'':on?'tanlangan':d?'natija boshqacha':'bir xil'})}
function setMz(m,focus){if(!MZ[m])return;st.mz=m;render();if(focus)$('mz-'+m).focus()}
$('mzbar').addEventListener('click',e=>{const b=e.target.closest('button[data-m]');if(b)setMz(b.dataset.m)});
$('mzbar').addEventListener('keydown',e=>{const ks=Object.keys(MZ),i=ks.indexOf(st.mz);const j=e.key==='ArrowRight'?i+1:e.key==='ArrowLeft'?i-1:e.key==='Home'?0:e.key==='End'?3:null;if(j===null)return;e.preventDefault();setMz(ks[(j+4)%4],true)});
const fromHash=()=>{const m=Object.keys(HASH).find(k=>'#'+HASH[k]===location.hash);return m};
addEventListener('hashchange',()=>{const m=fromHash();if(m&&m!==st.mz){st.mz=m;render()}});
function fmtIn(v){v=v.replace(/[^\d.,]/g,'');const p=v.search(/[.,]/);let i=p<0?v:v.slice(0,p),d=p<0?null:v.slice(p+1).replace(/[.,]/g,'').slice(0,2);
 i=i.replace(/^0+(?=\d)/,'').replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0');return i+(d===null?'':','+d)}
function monFix(e){const v=e.value,c=e.selectionStart??v.length,k=v.slice(0,c).replace(/[^\d.,]/g,'').length,f=fmtIn(v);if(f===v)return;e.value=f;
 let n=0,p=0;while(p<f.length&&n<k){if(/[\d.,]/.test(f[p]))n++;p++}try{e.setSelectionRange(p,p)}catch(x){}}
function update(e){if(e&&e.target&&e.target.classList&&e.target.classList.contains('mon'))monFix(e.target);if(e&&e.target&&e.target.id==='usd-rate'){st.usd_man=true;st.usd_src='Kurs qoʻlda kiritilgan.'}read();render()}
$('f').addEventListener('input',update);$('f').addEventListener('change',update);
$('f').addEventListener('submit',e=>e.preventDefault());
$('f').addEventListener('click',e=>{const b=e.target.closest('button[data-d]');if(b){const i=$(b.dataset.t);i.value=Math.max(0,(parseInt(i.value)||0)+ +b.dataset.d);update()}
 const p=e.target.closest('button[data-p]');if(p){st=Object.assign(blank(),{estate:st.estate||120000000,cur:st.cur||'soʻm',mz:st.mz,usd_on:st.usd_on,usd_rate:st.usd_rate,usd_man:st.usd_man,usd_src:st.usd_src},PRESETS[p.dataset.p][1]);toForm();render()}});
$('reset').addEventListener('click',()=>{const u={usd_on:st.usd_on,usd_rate:st.usd_rate,usd_man:st.usd_man,usd_src:st.usd_src};st=Object.assign(blank(),u);toForm();render()});
$('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(st._txt||'');$('cmsg').textContent='Nusxalandi'}catch(e){$('cmsg').textContent='Nusxalab boʻlmadi'}});
function start(d){let s=d&&d.st;if(!s){try{s=JSON.parse(localStorage.getItem('meros-v2'))}catch(e){}}
 if(!s){try{const o=JSON.parse(localStorage.getItem('meros-v1'));if(o){delete o.arham;s=o}}catch(e){}}
 st=Object.assign(blank(),s||DEF);const hm=fromHash();if(hm)st.mz=hm;toForm();render();liveRate()}
async function liveRate(){if(st.usd_man)return;for(const u of['https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json','https://latest.currency-api.pages.dev/v1/currencies/usd.json']){
 try{const r=await fetch(u);if(!r.ok)continue;const j=await r.json();const v=+(j.usd&&j.usd.uzs);if(!(v>0))continue;if(st.usd_man)return;
  st.usd_rate=Math.round(v*100)/100;st.usd_src='Avtomatik kurs, '+String(j.date||'').split('-').reverse().join('.')+' (ochiq valyuta API). Kerak boʻlsa oʻzgartiring.';$('usd-rate').value=fmtIn(String(st.usd_rate).replace('.',','));render();return}catch(e){}}}
window.claude?.hot?.snapshot?.(()=>({st}));
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
