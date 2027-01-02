{
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const eur=n=>new Intl.NumberFormat('fr-FR',{maximumFractionDigits:0}).format(Math.round(n))+' €';
const fr=n=>String(n).replace('.',',');
const main=document.getElementById('main');
const CB=Object.fromEntries(CANDS.map(c=>[c.id,c]));
const VB=Object.fromEntries(VOTES.map(v=>[v.id,v]));
CANDS.forEach(c=>Object.assign(c,EXTRA[c.id]||{}));
CANDS.forEach(c=>Object.assign(c,EXTRA[c.id]||{}));
const ORD=PROF_ORDER.map(id=>CB[id]).filter(c=>c&&!c.retire);
const profOf=c=>PROFILS[c.id]||{p:'nc',why:''};
const grpOf=c=>{const p=profOf(c).p;return p==='dx'?'d':p};
const ALKEY={RN:'Rassemblement national',REN:'Ensemble pour la République (Renaissance)',LR:'Droite républicaine (LR)',HOR:'Horizons',DEM:'Les Démocrates (MoDem)',SOC:'Socialistes',ECO:'Écologistes',GDR:'Communistes (GDR)',LFI:'La France insoumise',UDR:'UDR (Ciotti)',LIOT:'LIOT'};
const govOf=c=>{if(!c.grp)return null;const r=ALIGN2.find(x=>x[1]===c.grp);return r?r[2]:null};
const PROG={complet:['v','Programme complet'],partiel:['o','Premières propositions'],aucun:['r','Aucun programme'],'':['g','Non renseigné']};
const CHF={oui:['v','Entièrement chiffré'],detail:['v','Budget détaillé'],obj:['o','Chiffrage sommaire'],partiel:['o','Chiffrage sommaire'],non:['r','Pas de chiffrage'],nt:['g','Chiffrage non trouvé']};
const progP=c=>c.old?(c.prog&&c.prog.s==='partiel'?['o',`Mesures 2026, le reste de ${c.old.y}`]:['r',`Programme de ${c.old.y} seulement`]):PROG[c.prog.s];
const LVL={v:'Favorable au plus grand nombre',o:'Effets mitigés',r:'Défavorable au plus grand nombre',g:'Non évaluable',n:'Non coloré',x:'Pas encore vérifié'};
const RIGHTS=new Set(['institutions','justice','egalite','discrim','laicite','immigration','handicap','famille']);
const LVR={v:"Pour l'égalité des droits",o:'Effets mitigés',r:'Recul des droits'};
const lvl=(c,tid)=>RIGHTS.has(tid)&&LVR[c]?LVR[c]:LVL[c];
const PL={P:'Pour',C:'Contre',A:'Abst.',N:'Non votant'};
let st={sort:'ordre',hide:true,col:true,lcalc:'smic',vals:{}};
try{Object.assign(st,JSON.parse(localStorage.getItem('pa27b')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('pa27b',JSON.stringify(st))}catch(e){}};
const ORD0=ORD.slice();
const ALEA=(a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a})(ORD0.slice());
let ORDRE='alea';
const SBLACK=(()=>{try{return ['2027-04-17','2027-04-18','2027-05-01','2027-05-02'].includes(new Date().toLocaleDateString('fr-CA',{timeZone:'Europe/Paris'}))}catch(e){return false}})();
/* v17 : moyenne des sondages retenus (« moins de 1 % » compté 0,5) */
const SAVG=Object.fromEntries(Object.entries(SOND.v).map(([id,a])=>{const xs=a.filter(x=>x!=null);return [id,{m:xs.reduce((s,x)=>s+x,0)/xs.length,n:xs.length,a}]}));
const sOk=c=>!!SAVG[c.id]&&!c.retire;
function applyOrd(){let a;if(ORDRE==='gd')a=ORD0.slice();else if(ORDRE==='dg')a=ORD0.filter(c=>grpOf(c)!=='nc').reverse().concat(ORD0.filter(c=>grpOf(c)==='nc'));
  else if(ORDRE==='sond')a=ALEA.filter(sOk).sort((x,y)=>SAVG[y.id].m-SAVG[x.id].m).concat(ALEA.filter(c=>!sOk(c)&&!c.retire),ALEA.filter(c=>c.retire));
  else a=ALEA.slice();ORD.splice(0,ORD.length,...a)}
applyOrd();
const colNote=()=>`<p class="note colnote">Couleurs : <span class="vc v"><b>favorable</b></span> ou <span class="vc r"><b>défavorable</b></span> au plus grand nombre, ou à l'égalité des droits selon le thème. C'est un choix de valeurs, publié dans <a href="#methode">notre grille</a> ; on peut masquer les couleurs.</p>`;
const pill=(c,t)=>`<span class="pill ${c}"><i></i>${esc(t)}</span>`;
const posFor=(v,c)=>v.cand?v.cand[c.id]:(c.grp?v.pos[c.grp]:undefined);
const isIns=(v,c)=>!!(v.ins&&c.grp&&v.ins.includes(c.grp)&&posFor(v,c)==='C');
const vcls=(v,p)=>!p||p==='N'?'':v.good==null?'':p===v.good?'v':p==='A'?'o':'r';
const vchip=(v,c,lab)=>{const p=posFor(v,c);if(!p)return '';const ins=isIns(v,c);
  return `<span class="vc ${ins?'ins':vcls(v,p)}" title="${esc(v.t+' ('+v.d+') : '+(ins?'contre, mesure jugée insuffisante':PL[p]))}">${esc(lab)} : <b>${ins?'Contre, jugé insuffisant':esc(PL[p]||'—')}</b></span>`};
const vcell=(v,c)=>{const q=posFor(v,c),ins=isIns(v,c);return `<td><span class="vc ${ins?'ins':vcls(v,q)}"><b>${ins?'Contre*':esc(PL[q]||'—')}</b></span></td>`};
const pspec=p=>`<span class="spec" aria-hidden="true">${PROF_SCALE.map(k=>`<s class="${k===p||(p==='dx'&&k==='d')?'on':(p==='dx'&&k==='ed'?'half':'')}"></s>`).join('')}</span>`;
const minLab=c=>c.bloc==='h'?'Aucune étiquette':BLOCS[c.bloc]+(c.id==='melenchon'?' (contestée par LFI)':'');
const blocTag=c=>{const pr=profOf(c);return `<span class="tags"><span class="ttag">${pr.p!=='nc'?pspec(pr.p):''}<span><small>Programme</small>${esc(PROF_LAB[pr.p])}${pr.prov?' (provisoire)':''}</span></span><span class="ttag"><span><small>Ministère de l'Intérieur</small>${esc(minLab(c))}</span></span></span>`};
const whoH=c=>`<span class="whoT"><b>${esc(c.nom)}</b><span class="pty"><i></i>${esc(c.parti)}</span>${blocTag(c)}</span>`;
function baro(id){
  const c=CB[id],rows=[];let pts=0;
  for(const [prom,vid,exp,why] of (BARO[id]||[])){const v=VB[vid];const act=posFor(v,c);if(!act||act==='N')continue;const s=act===exp?1:act==='A'?.5:0;pts+=s;rows.push({prom,v,exp,act,s,why})}
  return {pts,n:rows.length,rows};
}
const rel=n=>n>=8?'Mesure solide':n>=4?'Indicatif':n?'Trop peu de votes':'';
const COHL={v:'tout voté en cohérence',o:'des écarts',r:"au moins un tiers d'écarts"};
const cohLvl=b=>!b.n?null:b.pts>=b.n?'v':(b.n-b.pts)*3>=b.n?'r':'o';
const cohHtml=id=>{const b=baro(id);if(!b.n)return `<div class="coh note">Pas de député : rien à vérifier à l'Assemblée</div>`;const l=cohLvl(b);return `<div class="coh c-${l}"><span>Cohérence dit / voté</span><b>${fr(b.pts)} sur ${b.n}</b><span class="meter"><span style="width:${(b.pts/b.n*100).toFixed(0)}%"></span></span><span class="cl">${COHL[l]}</span></div>`};
const demoOf=c=>DEMO[c.id]||{l:'x',why:'',u:[]};
const thermo=(c,big)=>{const l=demoOf(c).l;return `<span class="thermo t-${l}${big?' big':''}"><span class="tl">Démocratie</span><span class="tg" aria-hidden="true"><s></s><s></s><s></s></span><b>${esc(DEMO_LAB[l])}</b></span>`};
const TH_THR=[[4,3],[3,2],[1,1],[0,0],[-2,-1],[-5,-2]];
const nf=x=>String(Math.round(x*10)/10).replace('.',',');
const nf2=x=>String(Math.round(x*100)/100).replace('.',',');const sgnF=v=>v>0?'+'+nf2(v):v<0?'−'+nf2(Math.abs(v)):'0';
const thOf=(k,c)=>{const T=TH[k],z=T.d[c.id];if(!z)return {l:'x',d:null,why:'',u:[]};let t=0,any=false;for(const [dk,,,w] of T.dom){const v=z.d[dk];if(v){t+=w*(v[0]+v[1]);if(v[0]||v[1])any=true}}if(!any)return {l:'g',t:0,d:z.d,why:z.why,sec:z.sec,u:z.u||[]};let n=-3;for(const [m,l] of (T.thr||TH_THR)){if(t>=m){n=l;break}}let top=false,cap=false,miss=[];if(k==='clim'){const ok=x=>z.d[x]&&z.d[x][0]>0&&z.d[x][3];if(t>=7){if(ok('agr')&&ok('eau')){n=3;top=true}else miss=['agr','eau'].filter(x=>!ok(x))}if(n>1&&!(z.d.agr&&z.d.agr[0]>0)){n=1;cap=true}}return {l:String(n),n,t,cap,top,miss,d:z.d,why:z.why,sec:z.sec,u:z.u||[]}};
const thEval=c=>TH_ORDER.some(k=>TH[k].d[c.id]);
const climOf=c=>thOf('clim',c);
const cgauge=l=>{const n=+l,f=i=>l==='0'?(i===2||i===3?'fo':''):l==='g'||l==='x'?'':n>0?(i>=3&&i<3+n?'fv':''):(i>=3+n&&i<3?'fr':'');return `<span class="cg${l==='g'||l==='x'?' cx':''}" aria-hidden="true">${[0,1,2,3,4,5].map(i=>`<s class="${f(i)}"></s>`).join('')}</span>`};
const sgn=v=>v>0?'+'+v:v<0?'−'+Math.abs(v):'0';
const thermoT=(k,c,big)=>{const l=thOf(k,c).l;return `<span class="thermo${big?' big':''}"><span class="tl">${esc(TH[k].lab)}</span>${cgauge(l)}<b>${esc(CLIM_LAB[l])}</b></span>`};
const thermoC=(c,big)=>thermoT('clim',c,big);
const thPt=(v,w)=>{const a=w*v[0],b=w*v[1];return {cls:a&&b?'mx':a+b>0?'pv':a+b<0?'pr':'',txt:a&&b?sgnF(a)+' '+sgnF(b):sgnF(a+b)}};
const thDom=(k,d,compact)=>{if(!d)return '';const T=TH[k];return compact?`<div class="sub cdc">${T.dom.map(([dk,t,,w])=>{const p=thPt(d[dk]||[0,0],w);return `<span class="${p.cls}">${esc(t)} ${p.txt}</span>`}).join('')}</div>`:`<ul class="cdom">${T.dom.map(([dk,t,h,w])=>{const v=d[dk]||[0,0,''];const p=thPt(v,w);return `<li><span class="cpt ${p.cls}">${p.txt}</span><div><b>${esc(t)}</b> <span class="note">(${esc(h)})</span>${k==='clim'&&v[3]&&v[0]?' <span class="cq">moyens prévus</span>':''}<div>${esc(v[2]||'')}</div></div></li>`}).join('')}</ul>`};
const climDom=(d,compact)=>thDom('clim',d,compact);
const MARI='<svg class="mari" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="24.4" cy="24" rx="5.8" ry="6.7"/><path d="M18.7 19.6C15.6 20.8 14.4 24 15.8 26.6C13.6 28.4 14 32 17 33.4C15.6 35 16.2 36.6 17.8 37"/><path d="M30.1 19.6C33.2 20.8 34.4 24 33 26.6C35.2 28.4 34.8 32 31.8 33.4C33.2 35 32.6 36.6 31 37"/><path d="M21.8 30.3V33.8M27 30.3V33.8"/><path d="M11.8 43C12.2 38 15.4 35.2 21.8 34.2L24.4 37.4L27 34.2C33.4 35.2 36.6 38 37 43"/></g><path fill="#e1000f" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" d="M17.2 20C17 16.8 17.6 14.4 18.6 13C17 13.2 15.4 14 14.6 15.4C14.4 11.4 17.6 8 22.4 7.2C27.8 6.4 32 9.6 32.4 14.2C32.6 16.2 32.2 18.4 31.6 20C27 18.6 21.8 18.6 17.2 20Z"/><path fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" d="M18.6 13C20.4 11.2 23.2 10.6 25.4 11.4"/><circle cx="28.6" cy="15.6" r="2.5" fill="#e1000f" stroke="#fff" stroke-width="1"/><circle cx="28.6" cy="15.6" r="1.6" fill="#fff"/><circle cx="28.6" cy="15.6" r="0.9" fill="#000091"/></svg>';
const DSTEP=[['r','Menace'],['o','Mesures autoritaires'],['v','Démocratique']];
const demoBox=(c,big)=>{const l=demoOf(c).l;return `<div class="dbox d-${l}${big?' big':''}"><div class="dbox-h">${MARI}<span class="dbox-t">Démocratie</span>${big?'':'<span class="tq" data-go="democratie" title="Le thermomètre démocratique : en savoir plus" aria-hidden="true">?</span>'}</div><div class="dbox-s" role="img" aria-label="Démocratie : ${esc(DEMO_LAB[l])}">${DSTEP.map(([k,t])=>`<span class="${k===l?'on':''}">${t}</span>`).join('')}</div>${l==='x'?'<p class="dbox-x">Pas encore évalué</p>':''}</div>`};
const thermoRow=c=>`<div class="thrs">${thEval(c)?TH_ORDER.map(k=>`<div class="thr">${thermoT(k,c)}<span class="tq" data-go="${TH[k].route}" title="${esc(TH[k].titre)} : en savoir plus" aria-hidden="true">?</span></div>`).join(''):`<div class="thr"><span class="thermo"><span class="tl">Devise, santé, pouvoir d'achat, services publics, climat</span><b>pas encore évalués</b></span><span class="tq" data-go="methode" title="Pourquoi : la méthode" aria-hidden="true">?</span></div>`}</div>`;
const cocBlock=(c,size)=>DEV[c.id]?`<div class="cocb"><div class="cocb-t"><span>Liberté, égalité, fraternité</span><span class="tq" data-go="devise" title="La devise : en savoir plus" aria-hidden="true">?</span></div>${cocSvg(c,size)}${cocLeg(c)}</div>`:'';
const thSrc=u=>u&&u.length?' Sources : '+u.map(q=>`<a href="${esc(q[1])}">${esc(q[0])}</a>`).join(' · '):'';
const thTot=(k,d)=>{const T=TH[k];let x=`Total : <b>${sgnF(d.t)}</b> sur +${T.max}`;if(k==='clim'){if(d.top)x+=' ; des moyens prévus pour l\'agriculture et pour l\'eau';else if(d.miss&&d.miss.length)x+=` ; pas de moyens prévus pour ${d.miss.map(m=>m==='agr'?'l\'agriculture':'l\'eau').join(' ni pour ')} : la note ne peut pas être « très favorable »`;if(d.cap)x+=' ; sans mesure pour l\'agriculture, la note ne peut pas dépasser « plutôt favorable »'}return x+'.'};
const thPanel=(k,c)=>{const T=TH[k],d=thOf(k,c);return `<details class="panel demo thp ${st.col?'':'nocol'}"><summary><span class="row" style="justify-content:space-between;align-items:center;width:100%"><b>${esc(T.lab)}</b>${thermoT(k,c,1)}</span></summary>${d.d?`<p class="note" style="margin:6px 0 0">${thTot(k,d)}</p>${thDom(k,d.d)}`:''}${d.why?`<p style="margin:8px 0 0">${esc(d.why)}</p>`:''}${d.sec?`<p class="secu"><b>Qui paie ?</b> ${esc(d.sec)}</p>`:''}<p class="note" style="margin:6px 0 0"><b>${esc(CLIM_LAB[d.l])}</b> : ${esc(TH_DEF[d.l])}${thSrc(d.u)}</p><p style="margin:8px 0 0"><a class="savoir" href="#${T.route}">En savoir plus : la règle et toutes les candidatures</a></p></details>`};
const climPanel=c=>thPanel('clim',c);
const devS=(c,w)=>{const z=DEV[c.id];return z?DEV_SUB[w].reduce((a,[s])=>a+((z[w][s]||[0])[0]),0):null};
const cocSvg=(c,size)=>{const R={l:13,e:25,f:37};let s=`<svg class="coc" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="49" class="coc-bg"/>`;for(const w of ['f','e','l']){const r=R[w],C=2*Math.PI*r,v=devS(c,w);s+=`<circle cx="50" cy="50" r="${r}" class="coc-tr"/>`;if(v>0)s+=`<circle cx="50" cy="50" r="${r}" class="coc-a coc-${w}" stroke-dasharray="${(C*v/3).toFixed(2)} ${C.toFixed(2)}" transform="rotate(-90 50 50)"/>`;else if(v<0)s+=`<circle cx="50" cy="50" r="${r}" class="coc-n" stroke-dasharray="${(C*-v/3).toFixed(2)} ${C.toFixed(2)}" transform="translate(100 0) scale(-1 1) rotate(-90 50 50)"/>`}return s+'</svg>'};
const cocLeg=c=>`<span class="cocl">${['l','e','f'].map(w=>`<span><i class="k-${w}"></i>${esc(DEV_W[w][0])} <b>${sgnF(devS(c,w))}</b></span>`).join('')}</span>`;
const cocWrap=(c,size)=>`<span class="cocw" role="img" aria-label="Devise : ${['l','e','f'].map(w=>DEV_W[w][0]+' '+sgnF(devS(c,w))).join(', ')}">${cocSvg(c,size)}${cocLeg(c)}</span>`;
const devDom=(c,w)=>{const z=DEV[c.id];return `<ul class="cdom">${DEV_SUB[w].map(([s,t,h])=>{const v=z[w][s]||[0,''];return `<li><span class="cpt ${v[0]>0?'pv':v[0]<0?'pr':''}">${sgnF(v[0])}</span><div><b>${esc(t)}</b> <span class="note">(${esc(h)})</span><div>${esc(v[1]||'')}</div></div></li>`}).join('')}</ul>`};
const devPanel=c=>{const z=DEV[c.id];if(!z)return `<div class="panel demo"><b>Liberté, égalité, fraternité</b><p class="note" style="margin:6px 0 0">${esc(typeof DEV_VAGUE!=='undefined'&&DEV_VAGUE[c.id]?'Trop vague. '+DEV_VAGUE[c.id]:TH_DEF.x)}</p></div>`;return `<div class="cocb cocb-p">${cocBlock(c,150).replace(/^<div class="cocb">|<\/div>$/g,'')}</div><details class="panel demo thp ${st.col?'':'nocol'}"><summary><span class="row" style="justify-content:space-between;align-items:center;width:100%"><b>Le détail de la devise</b><span class="note">liberté, égalité, fraternité</span></span></summary>${['l','e','f'].map(w=>`<h4 class="devh"><i class="k-${w}"></i>${esc(DEV_W[w][0])} : ${sgnF(devS(c,w))}</h4>${devDom(c,w)}`).join('')}${z.why?`<p style="margin:8px 0 0">${esc(z.why)}</p>`:''}<p class="note" style="margin:6px 0 0">${thSrc(z.u).replace(/^ /,'')}</p><p style="margin:8px 0 0"><a class="savoir" href="#devise">En savoir plus : comment lire la cocarde, la règle et toutes les candidatures</a></p></details>`};
const thPanels=c=>`<h3 class="thh">Démocratie, devise et thermomètres</h3><p class="note" style="margin:0 0 8px">Les mêmes grilles pour toutes les candidatures. Touchez un thermomètre pour voir le détail.</p>${demoPanel(c)}${devPanel(c)}${thEval(c)?TH_ORDER.map(k=>thPanel(k,c)).join(''):`<div class="panel demo"><b>Santé, pouvoir d'achat, services publics, climat</b><p class="note" style="margin:6px 0 0">${esc(TH_DEF.x)}</p></div>`}`;
const pct=m=>fr(Math.round(m*10)/10)+'\u00a0%';
const ordFr=(k,f)=>k===1?(f?'1re':'1er'):k+'e';
function pollLine(c){
  if(c.retire)return '';
  if(!SAVG[c.id])return `<div class="pl"><small>${c.f?'Pas testée':'Pas testé'} dans les sondages retenus</small></div>`;
  const s=SAVG[c.id],k=ORD.filter(sOk).findIndex(x=>x.id===c.id)+1,mx=Math.max(35,...Object.keys(SAVG).filter(id=>CB[id]&&!CB[id].retire).map(id=>SAVG[id].m));
  return `<div class="pl"><span class="rk">${ordFr(k,c.f)}</span><span class="pc">${pct(s.m)}</span><span class="pbar" aria-hidden="true"><i style="width:${(100*s.m/mx).toFixed(1)}%"></i></span><small>en moyenne, ${s.n} sondage${s.n>1?'s':''}</small></div>`}
function sondBox(){
  const P=SOND.polls,t=ORD.filter(sOk),a=t[1],b=t[2];
  const gap=a&&b?Math.round((SAVG[a.id].m-SAVG[b.id].m)*10)/10:null;
  const gapTxt=gap!=null&&gap<3?` <b>Attention</b> : ${fr(gap)}\u00a0point${gap>=2?'s':''} seulement séparent la 2e place (${esc(a.nom)}, ${pct(SAVG[a.id].m)}) de la 3e (${esc(b.nom)}, ${pct(SAVG[b.id].m)}). C'est dans la marge d'erreur : l'ordre peut s'inverser.`:'';
  const cell=(id,i)=>{const x=SAVG[id].a[i];return x==null?'—':((SOND.lt1[id]||[]).includes(i)?'&lt;\u00a01':fr(x))};
  const tab=`<div class="scroll"><table><thead><tr><th>Candidature</th>${P.map(p=>`<th class="n">${esc(p.i)}<br><small>${esc(p.d)}</small></th>`).join('')}<th class="n">Moyenne</th></tr></thead><tbody>${t.map(c=>`<tr><td>${esc(c.nom)}</td>${P.map((p,i)=>`<td class="n">${cell(c.id,i)}</td>`).join('')}<td class="n"><b>${pct(SAVG[c.id].m)}</b></td></tr>`).join('')}</tbody></table></div>`;
  const srcs=P.map(p=>`<a href="${esc(p.u)}">${esc(p.i)} (${esc(p.m)}), ${esc(p.d)}, ${esc(p.n)} inscrit·es, ${esc(p.h)}</a>${p.u2?` · <a href="${esc(p.u2)}">détail des petits scores</a>`:''}`).join(' ; ');
  return `<div class="panel sbox"><b>Classement selon les sondages, au ${esc(SOND.maj)}</b>
  <p>Moyenne des ${P.length} derniers sondages de décembre, un par institut, qui testent ensemble les quatre candidatures de la droite et du centre. Les deux premiers seraient au second tour si l'on votait aujourd'hui. Un sondage est une photographie du moment, pas une prédiction.${gapTxt}</p>
  <details><summary>Méthode, limites et détail des ${P.length} sondages</summary><ul><li>Les quatre candidatures de la droite et du centre, toutes maintenues, sont celles de Gabriel Attal, Édouard Philippe, Bruno Retailleau et David Lisnard. Les sondages qui ne les testent pas ensemble, comme celui d'Odoxa (2–3 déc.), ne sont pas comptés. Une candidature testée dans moins de sondages a sa moyenne calculée sur ceux-là.</li><li>À près de quatre mois du vote, beaucoup peuvent encore changer d'avis. ${esc(SOND.marge)}</li><li>Ipsos et Elabe, réalisés avant le 13 décembre, testaient encore Marine Tondelier (2,5\u00a0% et 1,5\u00a0%), qui soutient désormais Jean-Luc Mélenchon.</li><li>${esc(SOND.seul)} <span class="sub">${SOND.seulU.map(q=>`<a href="${esc(q[1])}">${esc(q[0])}</a>`).join(' · ')}</span></li></ul>${tab}<p class="note">En % des suffrages exprimés. «\u00a0&lt;\u00a01\u00a0» : moins de 1\u00a0%, compté 0,5 dans la moyenne. Sources : ${srcs}.</p></details></div>`}
const demoPanel=c=>{const d=demoOf(c);return `<div class="panel demo ${st.col?'':'nocol'}">${demoBox(c,1)}<p style="margin:8px 0 0">${esc(d.why||DEMO_DEF.x)}</p><p class="note" style="margin:6px 0 0"><b>${esc(DEMO_LAB[d.l])}</b> : ${esc(DEMO_DEF[d.l])}${d.u&&d.u.length?' Sources : '+d.u.map(q=>`<a href="${esc(q[1])}">${esc(q[0])}</a>`).join(' · '):''}</p><p style="margin:8px 0 0"><a class="savoir" href="#democratie">En savoir plus : la Ve République, ses leviers et notre méthode</a></p></div>`};
const KEY4=[['smic22','Hausser le Smic'],['zucman25','Taxer les ultra-riches'],['abro25','Abroger les 64 ans'],['immig23','Loi immigration 2023']];
const nb=(k,w)=>k?`${k} ${w}${k>1?'s':''}`:`aucune ${w}`;

const md=v=>(v>0?'+':v<0?'−':'')+fr(Math.abs(v))+' Md€';
function budHtml(id,compact){
  const b=BUD[id]||{none:'Aucun budget publié.'};
  if(b.none)return compact?`<div class="note bnone">Budget : ${esc(b.none)}</div>`:`<div class="bud none"><b>Pas de budget chiffré</b><span class="note">${esc(b.none)}</span></div>`;
  const sav=b.d!=null&&b.d<0;
  const s=(b.r!=null&&b.d!=null)?Math.round((b.r-b.d)*10)/10:null;
  const q='<b class="qn">?</b>',amt=v=>fr(Math.abs(v))+' Md€';
  if(compact)return `<div class="note">Budget : recettes ${b.r!=null?md(b.r):q} · ${sav?'économies '+amt(b.d):'dépenses '+(b.d!=null?md(b.d):q)} · solde ${s!=null?`<b class="${s>=0?'okv':'qn'}">${b.sTxt&&s>=0?'au plus ':''}${md(s)}</b>`:q}</div>`;
  const mx=Math.max(Math.abs(b.r||0),Math.abs(b.d||0))||1;
  const line=(cls,lab,v,txt,abs)=>`<div class="bl ${cls}"><span>${lab}</span>${v!=null?`<i style="width:${(100*Math.abs(v)/mx).toFixed(1)}%"></i><b>${abs?amt(v):md(v)}</b>`:'<i style="width:0"></i><b class="q">?</b>'}<small>${esc(txt)}</small></div>`;
  const sol=b.sTxt?`<div class="bs ${s!=null&&s>=0?'ok':'ko'}">${esc(b.sTxt)}</div>`:s!=null?(s>=0?`<div class="bs ok">Solde : ${md(s)} pour réduire le déficit et la dette</div>`:`<div class="bs ko">Solde : ${md(s)} : le déficit et la dette augmentent</div>`)
    :sav?`<div class="bs ko">Solde : ? Sans le chiffrage des recettes, y compris des baisses d'impôts promises, impossible de calculer l'effet sur le déficit et la dette.</div>`
    :`<div class="bs ko">Solde : ? Impossible de calculer l'effet sur la dette, il manque ${b.r==null&&b.d==null?'les recettes et les dépenses':b.r==null?'les recettes':'les dépenses'}.</div>`;
  const dep=sav?line('eco','Économies',b.d,`${b.dl} : des dépenses publiques en moins. Ce ne sont pas des recettes.`,1):line('dep','Dépenses',b.d,b.dl);
  return `<div class="bud">${line('rec','Recettes',b.r,b.rl)}${dep}${sol}<span class="note">${esc(b.n||'')}</span>${b.crit?`<div class="note"><b>Ce qu'en disent des économistes et la presse :</b> ${esc(b.crit[0])} <a href="${esc(b.crit[1])}">source</a></div>`:(b.r!=null||b.d!=null)?`<div class="note"><b>Ce qu'en disent des économistes et la presse :</b> nous n'avons pas encore trouvé d'évaluation de ce chiffrage par des économistes indépendants.</div>`:''}</div>`;
}
function cnavHtml(c){const i=ORD.findIndex(x=>x.id===c.id);if(i<0)return '';const pv=ORD[(i-1+ORD.length)%ORD.length],nx=ORD[(i+1)%ORD.length];
  return `<div class="cnav" role="navigation" aria-label="Candidat·e précédent·e ou suivant·e"><a href="#c-${pv.id}">← ${esc(pv.nom)}</a><span class="note">${i+1} / ${ORD.length}</span><a href="#c-${nx.id}">${esc(nx.nom)} →</a></div>`}
function card(c){const p=progP(c),h=CHF[c.ch[0]];
  const g=c.grp?`<div class="row"><span class="lbl">Votes de son camp à l'Assemblée</span>${KEY4.map(([id,l])=>vchip(VB[id],c,l)).join('')}</div>`:'';
  return `<a class="card" style="--pc:${c.col}" href="#c-${c.id}">${whoH(c)}${ORDRE==='sond'?pollLine(c):''}${c.flag?`<div class="note"><b>${esc(c.flag)}</b></div>`:''}${demoBox(c)}${cocBlock(c,96)}${thermoRow(c)}<div class="row">${pill(p[0],p[1])}${pill(h[0],h[1])}</div>${g}${govOf(c)!=null?`<div class="note">Son groupe vote <b>${govOf(c)} % des projets de la macronie</b></div>`:''}${cohHtml(c.id)}${budHtml(c.id,1)}</a>`}
function clsBox(){return `<details class="panel clsbox"><summary><b>Comment nous rangeons les programmes de gauche à droite</b></summary>
  <p>Nous jugeons chaque programme sur ce qu'il propose, avec la même grille pour tous, et pas sur l'étiquette que le candidat ou la candidate se donne. Deux questions, reprises du politiste italien Norberto Bobbio : <b>l'égalité</b> (le programme réduit-il les inégalités, les accepte-t-il, ou en crée-t-il de nouvelles dans la loi ?) et <b>la démocratie</b> (protège-t-il l'État de droit et les juges, ou les affaiblit-il ?).</p>
  <ul><li><b>Extrême gauche</b> : renverser le capitalisme par une révolution des travailleur·euses.</li><li><b>Gauche radicale</b> : changer de système par les urnes, en donnant plus de pouvoir aux citoyen·nes.</li><li><b>Gauche</b> : réduire les inégalités (impôts des plus riches, salaires, services publics).</li><li><b>Centre</b> : des mesures dans les deux sens.</li><li><b>Droite</b> : accepter les inégalités (économies, baisses d'impôts, retraite plus tardive).</li><li><b>Extrême droite</b> : inscrire des discriminations dans la loi, selon la nationalité, l'origine ou la religion, et affaiblir les juges pour les imposer.</li></ul>
  <p>C'est un choix assumé, qui peut placer quelqu'un ailleurs que là où il se situe lui-même. Exemple : Dominique de Villepin, longtemps une figure de la droite, est rangé au centre, car son programme mêle un impôt fortement progressif sur le patrimoine et un accueil des migrant·es conditionné aux retours. À l'inverse, Gabriel Attal et Édouard Philippe, que le ministère de l'Intérieur classe au centre, sont rangés à droite, car leurs programmes acceptent davantage les inégalités et comportent des mesures discriminatoires.</p>
  <p class="note">L'étiquette officielle du ministère de l'Intérieur reste affichée sur chaque carte, pour comparer. Les candidatures dont nous n'avons pas encore lu le programme avec cette grille sont à part : « non classables pour l'instant ». <a href="#methode">Toute la méthode</a></p></details>`}
function vHome(){
  const ob=(k,t)=>`<button type="button" data-ordre="${k}" aria-pressed="${ORDRE===k}"><b>${t}</b></button>`;
  const ret=CANDS.filter(c=>c.retire),nd=CANDS.filter(c=>c.nondecl&&!c.retire);
  const head=`<div class="hero"><h1 class="hn hn2"><b>${CANDS.length-ret.length-nd.length}</b> candidatures déclarées</h1><p class="hq hq2">Dans quel ordre les voir ?</p></div>
  <div class="ordb" role="group" aria-label="Ordre d'affichage des candidatures">${ob('alea','Tirage au sort')}${ob('gd','Gauche → droite')}${ob('dg','Droite → gauche')}${SBLACK?'':ob('sond','Sondages')}</div>
  <p class="note hnote">Par défaut, l'ordre est tiré au sort à chaque visite : on lit davantage les premiers noms. <a href="#methode">Pourquoi</a></p>`;
  const notes=`${ret.map(c=>`<p class="note hnote">${esc(c.nom)} ne se présente plus (${esc((c.flag||'').replace(/^./,x=>x.toLowerCase()))}). <a href="#c-${c.id}">Sa page reste consultable</a>.</p>`).join('')}${nd.map(c=>`<p class="note hnote">${esc(c.nom)} n'a pas encore déclaré sa candidature : elle n'est pas comptée. <a href="#c-${c.id}">Sa page est consultable</a>.</p>`).join('')}`;
  const grid=cs=>`<div class="grid ${st.col?'':'nocol'}">${cs.map(card).join('')}</div>`;
  let body;
  if(ORDRE==='alea')body=grid(ORD);
  else if(ORDRE==='sond'){const t=ORD.filter(sOk),nt=ORD.filter(c=>!sOk(c)&&!c.retire),rt=ORD.filter(c=>c.retire);
    const gp=(lab,cs,note)=>cs.length?`<div class="bh"><span>${esc(lab)}</span></div>${note||''}${grid(cs)}`:'';
    body=gp('Les deux premiers dans les sondages',t.slice(0,2))+gp('Les autres candidatures testées',t.slice(2))+gp('Pas testées dans ces sondages',nt,`<p class="note" style="margin:0 0 8px">Dans un ordre tiré au sort.</p>`)+gp(rt.length>1?'Candidatures retirées':'Candidature retirée',rt)}
  else{const gs=ORDRE==='gd'?PROF_GROUPS:PROF_GROUPS.filter(g=>g[0]!=='nc').reverse().concat(PROF_GROUPS.filter(g=>g[0]==='nc'));
    body=gs.map(([k,lab])=>{const cs=ORD.filter(c=>grpOf(c)===k);return cs.length?`<div class="bh">${k!=='nc'?pspec(k):''}<span>${esc(lab)}</span></div>${grid(cs)}`:''}).join('')}
  const oth=OTHERS.length?`<h3>Autres candidatures annoncées</h3><div class="scroll"><table><thead><tr><th>Candidat</th><th>Mouvement</th><th>Bloc (ministère)</th><th>Programme</th></tr></thead><tbody>${OTHERS.map(o=>{const p=PROG[o[2]];return `<tr><td>${esc(o[0])}</td><td>${esc(o[1])}</td><td>${o[3]?esc(BLOCS[o[3]]):'—'}</td><td>${pill(p[0],p[1])}</td></tr>`}).join('')}</tbody></table></div>`:'';
  return head+(ORDRE==='sond'?sondBox():ORDRE==='alea'?'':clsBox())+body+`
  ${notes}${oth}${OTHERS.length?`<p class="note">Ces candidatures n'ont pas encore leur page : <a href="https://votons-2027.fr/candidats">liste de votons-2027.fr</a>.</p>`:''}<p class="note">Il faudra 500 parrainages d'élus avant le 12 mars 2027 pour figurer sur la liste officielle. Pas encore candidats : François Hollande décidera fin janvier (<a href="${SRC.hollandeJanv}">LCP, 17 déc.</a>) ; Xavier Bertrand prépare une candidature indépendante sans l'avoir déclarée (<a href="${SRC.bertrandIndep}">Parlons politique</a>). Bernard Cazeneuve soutient Raphaël Glucksmann depuis le 18 décembre (<a href="${SRC.cazeneuveGlu}">LCP</a>). Autres sources : <a href="${SRC.liste}">liste LCP</a>, <a href="${SRC.progs}">état des programmes</a>, <a href="${SRC.blocsMI}">blocs du ministère</a>.</p>`;
}

/* ---------- v40 : accueil qui montre les résultats d'abord ; la démarche est dans « À propos » ---------- */
const ACT=()=>ORD.filter(c=>!c.retire&&!c.nondecl);
const VIDE=/^(Aucune mesure|Rien dans|Rien n|Pas de mesure(?! précise)|N'en parle)/i;
const vide=x=>!x||x[2]==='x'||(x[2]==='g'&&VIDE.test(String(x[0]).trim()));
const parle=tid=>ACT().filter(c=>!vide(POS[tid][c.id])).length;
const IC=d=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${d}</svg>`;
const ICO={accueil:IC('<path d="M3 11l9-7 9 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-6h4v6"/>'),
 gens:IC('<circle cx="9" cy="8" r="3"/><path d="M3.5 20c0-3.2 2.5-5.8 5.5-5.8s5.5 2.6 5.5 5.8"/><circle cx="17" cy="9" r="2.4"/><path d="M16 14.3c2.7.3 4.6 2.6 4.6 5.7"/>'),
 sujets:IC('<rect x="3.5" y="4" width="7.5" height="7" rx="1"/><rect x="13" y="4" width="7.5" height="7" rx="1"/><rect x="3.5" y="13" width="7.5" height="7" rx="1"/><rect x="13" y="13" width="7.5" height="7" rx="1"/>'),
 toi:IC('<rect x="3" y="6.5" width="18" height="12.5" rx="2"/><path d="M3 10.5h18"/><circle cx="16.5" cy="14.8" r="1.3"/>'),
 th:IC('<path d="M10 4.5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z"/><path d="M12 9v7.5"/>'),
 vote:IC('<rect x="4" y="12" width="16" height="8" rx="1"/><path d="M8 12V4.5h8V12"/><path d="M10 8.3l1.5 1.5L14.3 7"/>'),
 loupe:IC('<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>')};
const BBAR=[['accueil','accueil','Accueil'],['candidats','gens','Candidats'],['comparer','sujets','Sujets'],['effets','toi','Pour vous'],['comprendre','th','Thermo\u00admètres']];
const TOP=['salaires','retraites','sante','immigration','securite','climat','logement','impots','education','services'];
const THL=()=>[...TH_ORDER.map(k=>[TH[k].route,TH[k].lab]),['devise','Liberté, égalité, fraternité'],['democratie','Démocratie']];
function vAccueil(){
  const n=ACT().length;
  const tile=(h,ic,t,x)=>`<a class="tile" href="#${h}">${ICO[ic]}<span><b>${t}</b><small>${x}</small></span></a>`;
  const sh=(t,h,l)=>`<div class="sh"><h2>${t}</h2>${h?`<a href="#${h}">${l}</a>`:''}</div>`;
  return `<h1 class="sr">Comparateur de programmes, présidentielle 2027</h1>
  <div class="hsearch">${ICO.loupe}<label for="hq" class="sr">Chercher un·e candidat·e ou un sujet</label><input id="hq" type="search" placeholder="Chercher un nom ou un sujet" autocomplete="off" enterkeyhint="search"></div><div id="hres" aria-live="polite"></div>
  <div class="tiles">${tile('candidats','gens',`Les ${n} candidatures`,'Fiches, programmes, votes de leur camp')}${tile('effets','toi','Ce que ça change pour vous','Salaire, retraite, aides, selon votre situation')}${tile('comparer','sujets','Comparer par sujet',`${THEMES.length} sujets, côte à côte`)}${tile('barometre','vote','Promesses et votes','Ce qu\'ils promettent, ce que leur camp a voté')}</div>
  <section>${sh('Les grands sujets','comparer','Tous les sujets')}<div class="hs">${TOP.map(id=>{const t=THEMES.find(x=>x.id===id);return t?`<a class="subj" href="#comparer-${id}"><b>${esc(t.t)}</b><small>${parle(id)} candidat·es en parlent</small></a>`:''}).join('')}</div></section>
  <section>${sh('Les thermomètres','comprendre','Tout comprendre')}<p class="note">Chaque programme noté avec la même grille, de très défavorable à très favorable.</p><div class="tiles th">${THL().map(([h,l])=>`<a class="tile sm" href="#${h}">${ICO.th}<span><b>${esc(l)}</b></span></a>`).join('')}</div></section>
  <section>${sh('Les candidatures','candidats','Toutes les fiches')}<p class="note">${ORDRE==='alea'?'Dans un ordre tiré au sort à chaque visite.':'Dans l\'ordre choisi sur la page Candidats.'}</p><div class="names">${ACT().map(c=>`<a href="#c-${c.id}" style="--pc:${c.col}"><i></i><b>${esc(c.nom)}</b><small>${esc(c.parti)}</small></a>`).join('')}</div></section>
  <p class="note hmeta">Site citoyen, non officiel, fait par le collectif <a href="#apropos">Voter sur pièces</a> · <a href="#methode">Comment nous évaluons</a></p>`;
}
function hSearch(q){
  const n=norm(q).split(/\s+/).filter(Boolean);const ok=x=>{const s=norm(x);return n.every(w=>s.includes(w))};
  const r=[...CANDS.filter(c=>ok(c.nom+' '+c.parti)).map(c=>[`c-${c.id}`,c.nom,c.parti+(c.retire?' · candidature retirée':'')]),
    ...THEMES.filter(t=>ok(t.t)).map(t=>[`comparer-${t.id}`,t.t,`Sujet · ${parle(t.id)} candidat·es en parlent`]),
    ...THL().filter(x=>ok(x[1]+' thermomètre')).map(x=>[x[0],'Thermomètre : '+x[1],'Chaque programme noté avec la même grille']),
    ...FICHES.filter(f=>ok(f.t)).map(f=>[`savoir-${f.id}`,f.t,'En savoir plus'])].slice(0,10);
  return r.length?`<ul class="hres">${r.map(([h,t,x])=>`<li><a href="#${h}"><b>${esc(t)}</b><small>${esc(x)}</small></a></li>`).join('')}</ul>`:`<p class="note">Rien ne correspond. Essayez un nom ou un mot comme « retraite », « école », « climat ».</p>`;
}


function vCand(c){
  const p=progP(c),h=CHF[c.ch[0]];
  const f=[['Né(e) en',c.ne],['Formation',c.form],['Métier hors politique',c.metier],['Ce qui l\'a porté',c.monte],['Parcours',c.parcours],['Fiscalité',c.fisc]].filter(x=>x[1]);
  const pr=profOf(c);const gv=govOf(c);
  const aff=[c.grp?`Assemblée : groupe ${esc(GRP[c.grp])}${c.grpNote?' ('+esc(c.grpNote)+')':''}`:'Assemblée : aucun député',c.pe?`Parlement européen : ${esc(c.pe)}`:''].filter(Boolean).join(' · ');
  const eq=c.equipe.length?`<ul class="list">${c.equipe.map(e=>`<li><b>${esc(e[0])}</b><div class="sub">${esc(e[1])}</div></li>`).join('')}</ul>`:`<div class="empty-box">Aucune équipe publique connue à ce jour.</div>`;
  const pos=THEMES.filter(t=>POS[t.id][c.id][2]!=='x').map(t=>{const x=POS[t.id][c.id];const vs=t.votes.map(id=>{const v=VB[id];return vchip(v,c,v.s||(v.t.length>34?v.t.slice(0,32)+'…':v.t))}).join('');
    return `<li><div class="row" style="justify-content:space-between"><b>${esc(t.t)}</b>${x[2]==='n'?'':pill(x[2],lvl(x[2],t.id))}</div>${x[2]==='x'?'':`<div>${esc(x[0])}</div>`}${x[1]?`<div class="sub">${esc(x[1])}</div>`:''}${moreBtn(t.id,c.id,x)}${vs?`<div class="row" style="margin-top:6px">${vs}</div>`:''}</li>`}).join('');
  const b=baro(c.id);
  const bl=cohLvl(b);
  const bHtml=b.n?`<div class="row ${st.col?'':'nocol'}" style="gap:14px;align-items:baseline"><span class="score">${fr(b.pts)} / ${b.n}</span>${pill(bl,COHL[bl].replace(/^./,m=>m.toUpperCase()))}<span class="note">${rel(b.n)}</span></div><ul class="list">${b.rows.map(rowB).join('')}</ul>`:`<div class="empty-box">Ni député ni vote à vérifier : on ne peut confronter aucune promesse à des actes.</div>`;
  const PG=Object.values(PRGS).find(p=>p.cid===c.id);const lfi=PG?`<p><a class="btn k" href="#${PG.base}">Explorer les ${PG.ALL.length} mesures clés, les profils et le calculateur →</a></p>`:'';
  return `<a class="back" href="#candidats">← Tous les candidats</a>${cnavHtml(c)}<p class="note" style="margin:0 0 8px">Astuce : glissez vers la gauche ou la droite pour changer de candidat·e.</p>
  <div class="phead" style="--pc:${c.col}"><h1 class="pname">${esc(c.nom)}</h1><span class="pty big"><i></i>${esc(c.parti)}</span>${blocTag(c)}<div class="note" style="margin-top:6px">${esc(c.statut)}</div></div>
  <p class="note verif">${c.docs?`Vérifiée sur le site officiel de la candidature le ${esc(c.docs.d)}.`:`Pas encore vérifiée sur le site officiel de la candidature : informations tirées de la presse et de votons-2027.fr (novembre-décembre 2026). Nous vérifions les candidatures dans l'ordre des intentions de vote.`} Page mise à jour le 27 déc. 2026.</p>
  ${c.old?`<div class="oldprog" role="note"><b>${c.prog&&c.prog.s==='partiel'?`Mesures 2026, le reste de ${esc(c.old.y)}`:`Programme de ${esc(c.old.y)}, pas de 2027`}</b><p>${esc(c.old.t)}</p></div>`:''}
  <div class="panel"><b>Profil du programme : ${esc(PROF_LAB[pr.p])}${pr.prov?' (provisoire)':''}.</b> ${esc(pr.why)}${pr.u?` <a href="${esc(pr.u)}">source</a>`:''}<div class="note" style="margin-top:6px">Étiquette du ministère de l'Intérieur : ${esc(minLab(c))}.${c.blocNote?' '+esc(c.blocNote):''}${c.blocU?` <a href="${esc(c.blocU)}">source</a>`:''}</div></div>
  ${thPanels(c)}
  <p class="note">${aff}${gv!=null?` · son groupe vote ${gv} % des projets de la macronie (<a href="#alignement">détail</a>)`:''}</p>
  <h3>Qui est-ce ?</h3><dl class="facts">${f.map(x=>`<dt>${esc(x[0])}</dt><dd>${esc(x[1])}</dd>`).join('')}</dl>
  ${c.partiH?`<h3>Son parti</h3><div class="panel">${[].concat(c.partiH).map(x=>`<p>${esc(x)}</p>`).join('')}</div>`:''}
  ${c.soutiens?`<h3>Soutiens</h3><p>${esc(c.soutiens)}</p><p class="note">${(c.soutiensU||[]).map(s=>`<a href="${esc(s[1])}">${esc(s[0])}</a>`).join(' · ')}</p>`:''}<h3>Équipe et appuis</h3>${eq}${c.appuis?`<p class="note">${esc(c.appuis)}</p>`:''}
  <h3>Programme</h3><div class="row">${pill(p[0],p[1])}${pill(h[0],h[1])}${pill('g','Évaluation indépendante : pas encore')}</div><p>${esc(c.prog.t)}${c.prog.u?` · <a href="${esc(c.prog.u)}">lire</a>`:''}</p>${c.docs?`<div class="panel"><b>Ce qui est publié, vérifié sur son site le ${esc(c.docs.d)}</b><p style="margin:6px 0">${esc(c.docs.t)}</p><div class="note">${c.docs.u.map(x=>`<a href="${esc(x[1])}">${esc(x[0])}</a>`).join(' · ')}</div></div>`:`<p class="note">Pas encore vérifié sur le site officiel de la candidature.</p>`}
  <h4>Budget : recettes, dépenses et dette</h4>${budHtml(c.id)}<dl class="facts"><dt>Chiffrage du candidat</dt><dd>${esc(c.ch[1])}${c.ch[2]?` · <a href="${esc(c.ch[2])}">source</a>`:''}</dd><dt>Évaluations extérieures</dt><dd>${esc(EVAL.t)}${EVAL.u?` · <a href="${esc(EVAL.u)}">source</a>`:''}</dd></dl>${lfi}
  ${SPECIAL[c.id]?specialH(SPECIAL[c.id]):''}
  <h3>${esc((SPECIAL[c.id]||{}).posT||'Ses positions, thème par thème')}</h3>${colNote()}${(SPECIAL[c.id]||{}).posNote?`<p class="note">${esc(SPECIAL[c.id].posNote)}</p>`:''}<div class="${st.col?'':'nocol'}"><ul class="list">${pos}</ul></div>${(()=>{const u=THEMES.filter(t=>POS[t.id][c.id][2]==='x').map(t=>t.t);return u.length?`<p class="note">Pas encore vérifié pour cette candidature : ${esc(u.join(', '))}.</p>`:''})()}
  ${ailHtml(c)}
  <h3>Baromètre : ses promesses face aux votes</h3>${c.grp?`<p class="note">Votes retenus : ceux du groupe ${esc(GRP[c.grp])} à l'Assemblée${c.grpNote?` (${esc(c.grpNote)})`:''}. Une candidature ne vote pas toujours elle-même : nous retenons le groupe de son parti, ou à défaut celui qui soutient officiellement sa candidature. C'est une approximation, la même pour tous.</p>`:''}${bHtml}
  <h3>Condamnations</h3>${casierBox()}
  <h3>Les autres candidatures</h3><p class="note">Pour comparer, avec les mêmes règles : <a href="#comparer">le comparateur thème par thème</a>.</p><ul class="others">${ORD.filter(o=>o.id!==c.id).map(o=>`<li><a href="#c-${o.id}">${esc(o.nom)}</a> <span class="note">${esc(o.parti)}</span></li>`).join('')}</ul>
  <h3>Sources</h3><ul class="note">${c.src.map(s=>`<li><a href="${esc(s[1])}">${esc(s[0])}</a></li>`).join('')}<li>Positions : documents datés cités ci-dessus, via <a href="https://votons-2027.fr/themes/economie">votons-2027.fr</a></li><li>Votes : <a href="https://datan.fr">Datan</a> et Assemblée nationale</li><li>Classement : <a href="${SRC.blocsMI}">blocs du ministère de l'Intérieur</a></li></ul>`;
}
function rowB(r){const ok=r.s===1,half=r.s===.5;const cls=ok?'v':half?'o':'r';
  return `<li><div class="row" style="justify-content:space-between"><b>${esc(r.prom)}</b>${pill(cls,ok?'Cohérent':half?'Abstention':'Écart')}</div><div class="sub">Vote : ${esc(r.v.t)} (${esc(r.v.d)}) — attendu ${esc(PL[r.exp].toLowerCase())}, voté ${esc(PL[r.act].toLowerCase())} · <a href="${esc(r.v.u)}">détail</a></div>${r.why?`<div class="sub">${esc(r.why)}</div>`:''}</li>`}

function vSujets(){
  const L=THEMES.map(t=>[t,parle(t.id)]);
  return `<p class="kick">Leurs propositions par sujet</p><h2>Les sujets</h2><p class="note" style="margin-top:0">${THEMES.length} sujets. Pour chacun : ce que propose chaque candidature, l'effet évalué, ce que leurs élus ont voté, et qui n'en parle pas.</p>
  <div class="sujets">${L.map(([t,n])=>`<a class="subj" href="#comparer-${t.id}"><b>${esc(t.t)}</b><small>${n} candidat·es en parlent</small></a>`).join('')}</div>`;
}
function vComp(tid){
  if(!tid||!THEMES.some(x=>x.id===tid))return vSujets();
  const t=THEMES.find(x=>x.id===tid);
  const chips=THEMES.map(x=>`<a class="chip" href="#comparer-${x.id}" aria-current="${x.id===t.id}">${esc(x.t)}</a>`).join('');
  const rank={v:0,o:1,g:3,r:2,n:1,x:4};
  let list=(st.sort==='spectre'?ORD0:ORD).map(c=>({c,x:POS[t.id][c.id],b:baro(c.id)}));
  const vid=list.filter(o=>vide(o.x));
  if(st.hide)list=list.filter(o=>!vide(o.x));
  if(st.sort==='impact')list.sort((a,b)=>rank[a.x[2]]-rank[b.x[2]]);
  const lap=o=>o.b.n?(o.b.pts+1)/(o.b.n+2):-1;
  if(st.sort==='coh')list.sort((a,b)=>lap(b)-lap(a));
  const offers=list.map(({c,x,b})=>{const vs=t.votes.map(id=>{const v=VB[id];return vchip(v,c,v.d.split(' ').slice(-1)[0]+' · '+(v.s||(v.t.length>26?v.t.slice(0,24)+'…':v.t)))}).join('');
    return `<div class="offer ${x[2]==='g'||x[2]==='x'?'empty':''}" style="--pc:${c.col}"><a class="who" href="#c-${c.id}" style="text-decoration:none">${whoH(c)}</a>
    <div><div class="tx">${esc(x[0])}</div>${x[1]?`<div class="src">${esc(x[1])}</div>`:''}${x[3]?`<div class="why">${esc(x[3])}</div>`:''}${moreBtn(t.id,c.id,x)}${vs?`<div class="row" style="margin-top:8px">${vs}</div>`:''}</div>
    <div class="side">${x[2]==='n'?pill('g','Non coloré'):pill(x[2],lvl(x[2],t.id))}${b.n?`<span class="note">Cohérence ${fr(b.pts)}/${b.n} : ${COHL[cohLvl(b)]}</span>`:`<span class="note">Aucun vote à vérifier</span>`}</div></div>`}).join('');
  const cols=ORD.filter(c=>c.grp||c.id==='zemmour');
  const hasIns=t.votes.some(id=>VB[id].ins);
  const vt=t.votes.length?`<h3>Ce que leurs élus ont voté sur ce thème</h3><div class="scroll"><table><thead><tr><th>Vote</th>${cols.map(c=>`<th>${esc(c.nom.split(' ').slice(-1)[0])}</th>`).join('')}</tr></thead><tbody>${t.votes.map(id=>{const v=VB[id];return `<tr><td class="vt"><a href="${esc(v.u)}">${esc(v.t)}</a><div class="note">${esc(v.ch)}, ${esc(v.d)} · ${esc(v.res)}</div>${v.note?`<div class="note">${esc(v.note)}${v.insU?` <a href="${esc(v.insU)}">source</a>`:''}</div>`:''}</td>${cols.map(c=>vcell(v,c)).join('')}</tr>`}).join('')}</tbody></table></div>${hasIns?`<p class="note">* Contre jugé insuffisant : le groupe a voté contre une mesure allant dans le sens de sa promesse mais moins loin, et il a voté la version plus forte quand elle a été soumise au vote. Ni coloré, ni compté.</p>`:''}`:`<p class="note">Pas de vote retenu sur ce thème pour l'instant.</p>`;
  return `<a class="back" href="#comparer">← Tous les sujets</a><p class="kick">Leurs propositions par sujet</p><h2 style="margin-top:2px">${esc(t.t)}</h2>
  <div class="ctl"><label for="thm">Changer de sujet</label><select id="thm">${THEMES.map(x=>`<option value="${x.id}"${x.id===t.id?' selected':''}>${esc(x.t)}</option>`).join('')}</select></div>
  <p class="cnt"><b>${parle(t.id)} candidat·es en parlent</b> sur ${ACT().length}</p>
  <details class="opts"><summary>Options d'affichage</summary><div class="ctl"><label for="srt">Ordre</label><select id="srt"><option value="ordre"${!['spectre','coh','impact'].includes(st.sort)?' selected':''}>comme à l'accueil (tirage au sort par défaut)</option><option value="spectre"${st.sort==='spectre'?' selected':''}>de l'extrême gauche à l'extrême droite (programme)</option><option value="coh"${st.sort==='coh'?' selected':''}>par cohérence dit / voté</option><option value="impact"${st.sort==='impact'?' selected':''}>par effet pour le plus grand nombre</option></select>
  <label><input type="checkbox" id="hide"${st.hide?' checked':''}> Masquer ceux qui n'en parlent pas</label><label><input type="checkbox" id="col"${st.col?' checked':''}> Couleurs d'évaluation</label></div></details>
  ${t.neutral?'':colNote()}
  ${t.neutral?`<p class="note">Thème non coloré : ${esc(t.nw||'les effets se répartissent trop différemment selon les situations pour être classés.')}</p>`:''}
  ${t.note?`<div class="panel">${t.note}</div>`:''}
  ${fichesFor(t.id).length?`<div class="row">${fichesFor(t.id).map(f=>`<a class="savoir" href="#savoir-${f.id}">En savoir plus : ${esc(f.s||f.t)}</a>`).join('')}</div>`:''}
  ${t.id==='santenv'?`<div class="panel"><b>Ce que dit la science.</b> L'Inserm (2021) établit une présomption forte de lien entre l'exposition professionnelle aux pesticides et les lymphomes non hodgkiniens, le myélome multiple, le cancer de la prostate et la maladie de Parkinson, et relie l'exposition des mères pendant la grossesse à des leucémies et tumeurs cérébrales de l'enfant (<a href="${SRC.inserm}">Inserm</a>). Le CIRC (OMS) classe le PFOA, un PFAS, cancérogène pour l'humain (<a href="${SRC.iarc}">CIRC, 2023</a>). Pour l'acétamipride de la loi Duplomb, le risque étudié est surtout neurologique, pas le cancer (<a href="${SRC.aceAN}">Assemblée nationale</a>).<div class="note" style="margin-top:6px">En Europe, le règlement qui visait à diviser par deux l'usage des pesticides a été enterré le 22 nov. 2023 (299 contre, 207 pour) : la droite le jugeait trop contraignant, la gauche a refusé une version vidée de sa substance (<a href="${SRC.sur23}">source</a>). Votes européens affichés : position des élus du parti de chaque candidat.</div></div>`:''}
  ${t.id==='institutions'?`<div class="panel"><b>Le thermomètre démocratique.</b> Pour chaque candidature, une couleur résume ce que le programme ferait aux juges, au Parlement, aux élections et aux libertés, avec la même règle pour tous. <a class="savoir" href="#democratie">La Ve République, ses leviers et notre méthode</a></div>`:''}
  ${(()=>{const n=ORD.filter(c=>POS[t.id][c.id][2]!=='x').length;return n<ORD.length?`<p class="note">Thème vérifié pour ${n} candidatures sur ${ORD.length}. Les autres portent la mention « Pas encore vérifié » : nous n'avons pas encore cherché, ce qui ne veut pas dire qu'il n'y a aucune proposition.</p>`:''})()}
  ${t.id==='justice'?`<div class="panel"><b>Où est l'argent de la fraude ?</b> La fraude sociale est estimée à 14 Md€ par an, dont 52 % aux cotisations (surtout le travail dissimulé, côté employeurs et indépendants) et 36 % aux prestations (<a href="${SRC.hcfips}">HCFiPS, janv. 2026</a>). L'évasion fiscale coûterait 80 à 120 Md€ par an selon des estimations d'associations et de syndicats reprises par l'Assemblée nationale ; la France n'en a pas d'estimation officielle (<a href="${SRC.evasion}">vie-publique.fr</a>). En 2025, les contrôles fiscaux ont réclamé 17,1 Md€ (<a href="${SRC.controleFiscal}">ministère de l'Économie</a>).</div>`:''}
  ${t.id==='discrim'?`<div class="panel"><b>Ce que montrent les données.</b> Les jeunes hommes perçus comme noirs ou arabes avaient 20 fois plus de risques d'être contrôlés par la police (<a href="${SRC.ddd2017}">Défenseur des droits, 2017</a>) ; dans l'enquête de 2024, ils restent 4 fois plus exposés à un contrôle et 12 fois plus à un contrôle poussé, avec fouille ou palpation (<a href="${SRC.ddd2024}">Défenseur des droits, 2025</a>). La Cour européenne des droits de l'homme a condamné la France pour contrôle d'identité discriminatoire le 26 juin 2025 (<a href="${SRC.cedh2025}">vie-publique.fr</a>). En 2024, le Conseil constitutionnel a jugé contraire à la Constitution une proposition qui conditionnait des prestations sociales des étrangers à cinq ans de résidence ou 30 mois de travail (<a href="${SRC.ripCC}">vie-publique.fr</a>).</div>`:''}
  ${t.id==='securite'?`<p class="note">Les grenades de désencerclement utilisées en maintien de l'ordre sont classées en catégorie A2, celle des « matériels de guerre » (<a href="${SRC.grenadesA2}">Politis</a>).</p>`:''}
  ${t.id==='services'?'<p class="note">Baisser un impôt ou supprimer des postes change ce que l\'État peut financer : moins de recettes, c\'est moins de services publics ou plus de dette. Vert : plus de services publics ; rouge : moins d\'agents ou de services.</p>':''}
  ${t.id==='impots'?'<p class="note">Équité de l\'impôt : on regarde qui paie, selon ses revenus et son patrimoine. Vert : l\'effort demandé augmente avec la richesse.</p>':''}
  <div class="${st.col?'':'nocol'}">${offers}${(()=>{const g=vid.filter(o=>o.x[2]!=='x'),x=vid.filter(o=>o.x[2]==='x');const l=a=>a.map(o=>`<a href="#c-${o.c.id}">${esc(o.c.nom)}</a>`).join(', ');
    return st.hide&&vid.length?`<div class="rien">${g.length?`<p><b>Rien trouvé dans les documents de :</b> ${l(g)}.</p>`:''}${x.length?`<p><b>Pas encore vérifié :</b> ${l(x)}.</p>`:''}<p class="note">Ne rien trouver ne veut pas dire que la personne n'a pas d'avis : seulement que ce n'est pas écrit dans ses documents. Le détail de ce qui a été lu est sur sa fiche.</p></div>`:''})()}${vt}</div>
  <p class="note">Sources : indiquées sur chaque ligne, d'abord les sites et documents officiels des candidatures. Sans programme 2027, on prend les documents de campagne de 2026, puis le programme de 2022, et la ligne le dit.</p>
  <p><a class="btn k" href="mailto:${esc(SITE.contact)}?subject=${encodeURIComponent('Erreur ou oubli : '+t.t)}">Signaler une erreur ou un oubli</a></p>`;
}

function vBaro(){
  const all=ORD.map(c=>({c,b:baro(c.id)}));
  const yes=all.filter(o=>o.b.n).sort((x,y)=>y.b.pts/y.b.n-x.b.pts/x.b.n||y.b.n-x.b.n||y.b.pts-x.b.pts),no=all.filter(o=>!o.b.n);
  return `<h2>Les paroles sont aussi des actes</h2><p class="lead">Pour chaque promesse écrite d'un candidat, on cherche un vote de son camp qui la teste. Cohérent : 1 point. Abstention : ½. Vote inverse : 0, avec le motif déclaré quand il existe. Un « contre » jugé insuffisant, quand le groupe a voté la version plus forte, n'est pas compté. Couleurs : vert si tout a été voté en cohérence, orange s'il y a des écarts, rouge si au moins un tiers des votes s'écartent des promesses. Classement : d'abord la part de votes cohérents, puis, à égalité, le nombre de votes vérifiés.</p><p class="note">Une candidature ne vote pas toujours elle-même : nous retenons les votes du groupe de son parti à l'Assemblée, ou à défaut du groupe qui soutient officiellement sa candidature (par exemple le groupe socialiste pour Raphaël Glucksmann). Sans groupe, pas de baromètre : c'est le cas de David Lisnard.</p>
  <div class="${st.col?'':'nocol'}">${yes.map(({c,b})=>`<details class="brow-wrap"><summary class="brow c-${cohLvl(b)}" style="cursor:pointer;list-style:none;--pc:${c.col}"><span><b>${esc(c.nom)}</b><br><span class="note">${esc(GRP[c.grp])} · programme : ${esc(PROF_LAB[profOf(c).p].toLowerCase())}</span></span><span class="score" style="font-size:28px">${fr(b.pts)}/${b.n}</span><span class="meter"><span style="width:${(b.pts/b.n*100).toFixed(0)}%"></span></span><span class="note rel">${rel(b.n)} · <b style="color:var(--ink)">${COHL[cohLvl(b)]}</b> · <span class="more">détail</span></span></summary><ul class="list">${b.rows.map(rowB).join('')}</ul></details>`).join('')}</div>
  <h3>Rien à vérifier</h3><p class="note">Pas de député, donc aucun vote pour confronter les promesses : ${no.map(o=>esc(o.c.nom)).join(', ')}. Pour Éric Zemmour, seuls des votes européens existent.</p>
  <div class="panel" style="margin-top:16px"><b>À lire avec prudence.</b> L'échantillon dépend des votes que nous avons retenus (votes marquants décryptés par Datan, loi immigration 2023, Smic 2022, pacte européen 2024, résolution pour l'abrogation des 64 ans en 2025). Un programme détaillé offre plus de promesses à tester : comparez les nombres de votes, pas seulement les scores.</div>`;
}

function hbar(lab,val,max,txt,sub,col){return `<div class="mbar"><span>${col?`<i class="sw" style="background:${col}"></i>`:''}${esc(lab)}</span><b>${esc(txt)}</b><div class="tr"><div class="fl" style="width:${(100*val/max).toFixed(1)}%${col?';background:'+col:''}"></div></div>${sub?`<small>${sub}</small>`:''}</div>`}
const frh=h=>fr(h)+' h';
const RADIOS=new Set(['France Info','France Culture','France Inter','Radio Classique','BFM Business','RMC','RTL','Europe 1','Sud Radio']);
function vMedia(){
  const A=ARCOM,mj=A.jt[0][1],sum=a=>a.reduce((s,x)=>s+x,0),B=v=>MBLOC.map((b,i)=>[b[0],v[i],b[1]]);
  const ab=[0,0,0,0,0];let oth=0;const allP=[...A.parties,...A.small];
  allP.forEach(p=>{const i=ABLOC[p[0]];if(i==null)oth+=p[1];else ab[i]+=p[1]});
  const othN=allP.filter(p=>ABLOC[p[0]]==null).map(p=>p[0]);
  const pAll=TDP.all.map(v=>100*v/sum(TDP.all)),pPol=100*sum(TDP.pol)/sum(TDP.all),cv=TDP.critVol,cvT=sum(cv);
  const cn=TDP.chan.find(c=>c[0]==='CNews'),fi=TDP.chan.find(c=>c[0]==='franceinfo');
  const chans=TDP.chan.map(([n,v])=>`<div class="stkrow"><div class="row" style="justify-content:space-between"><b>${esc(n)}</b><span class="note">gauche radicale ${v[0]} % · extrême droite ${v[4]} %</span></div>${stack(B(v))}</div>`).join('');
  const pers=A.pers.map((p,i)=>`<li><b>${i+1}. ${esc(p[0])}</b> <span class="sub" style="display:inline">${esc(p[1].startsWith('Président')?'Président de la République':p[1])} · ${fr(p[2])} h</span></li>`).join('');
  const chTab=A.chans.map(r=>`<tr><td>${esc(r[0]==='franceinfo:'?'franceinfo':r[0])} <span class="note">${RADIOS.has(r[0])?'radio':'télé'}</span></td><td>${fr(r[1])} h</td><td>${r[2]} %</td><td>${r[3]} %</td><td>${r[4]} %</td><td>${r[5]} %</td><td>${r[6]} %</td></tr>`).join('');
  const pcd=v=>v.toFixed(1).replace('.',',');const chBars=CH25.map(([n,v,col])=>hbar(n,v,CH25[0][1],pcd(v)+' %','',col)).join('');
  const owners=OWNP.map(o=>`<li class="crow" style="--pc:${o.c}"><b>${esc(o.t)}</b>${o.p.map(x=>`<p style="margin:6px 0 0">${esc(x)}</p>`).join('')}<div class="sub">${o.s.map(s=>`<a href="${esc(s[1])}">${esc(s[0])}</a>`).join(' · ')}</div></li>`).join('');
  const arcomPie=donut([...B(ab),['Autres et sans étiquette',oth,'#a3a39c']],{title:"Arcom : les responsables politiques seulement",cap:`Toutes chaînes et radios nationales, nuit comprise, ${esc(A.months)}. Président et gouvernement, comptés à part : ${fr(A.exec)} h. « Autres » : ${esc(othN.join(', '))}.`});
  return `<h2>Présence médiatique</h2>
  <p class="lead">Ce que l'on voit et entend chaque jour façonne nos opinions, souvent sans qu'on s'en rende compte. Savoir qui possède les médias, qui y parle et sur quel ton aide à garder son libre arbitre.</p>
  <h3>1. Qui possède la télévision ?</h3>
  <p>On mesure le poids d'une chaîne par sa part d'audience : la part du temps passé devant la télévision par l'ensemble des téléspectateur·ices qui revient à cette chaîne. Ici, les chaînes sont regroupées par propriétaire.</p>
  ${donut(OWN,{title:"Part d'audience de la télévision en 2025, par propriétaire",cap:`Médiamétrie, via <a href="${SRC.aud25}">Ozap</a>. « Autres chaînes » est calculé par différence.`})}
  <p>Quatre groupes privés font plus de la moitié de l'audience de la télévision. Leurs propriétaires dirigent aussi de grandes entreprises : BTP, télécoms, transport maritime, logistique. La presse suit le même mouvement : <i>Le Figaro</i> appartient à la famille Dassault (aviation, armement), <i>Les Échos</i> et <i>Le Parisien</i> à Bernard Arnault (LVMH), le <i>JDD</i> et Europe 1 au groupe Bolloré. <span class="note"><a href="${SRC.acrimed}">Carte « Qui possède quoi » d'Acrimed et du Monde diplomatique</a> · <a href="${SRC.louisHachette}">L'Essentiel de l'éco</a></span></p>
  <div class="panel"><b>Pourquoi il faut en parler.</b> Le propriétaire d'un média en choisit la direction, qui décide des sujets, des invité·es et du ton. Quand quelques-unes des plus grandes fortunes du pays possèdent une grande partie des médias, les sujets qui touchent à leurs intérêts (impôts des plus riches, droit du travail, règles imposées à leurs entreprises) risquent d'être présentés d'abord de leur point de vue. Un rapport de l'Assemblée nationale (février 2026) constate que la concentration des médias atteint en France des niveaux rarement observés. <span class="note"><a href="${SRC.anConc}">Assemblée nationale</a></span></div>
  <p>Ces choix ont des effets mesurables. Aux États-Unis, l'arrivée de Fox News dans une ville y a fait gagner aux républicain·es 0,4 à 0,7 point aux élections. <span class="note"><a href="${SRC.fox}">DellaVigna et Kaplan, 2007</a></span></p>
  <h4>Qui sont les propriétaires ?</h4><ul class="list">${owners}</ul>

  <h3>2. Qui parle vraiment ?</h3>
  <p>Deux façons de mesurer le temps de parole, l'une au-dessus de l'autre.</p>
  ${donut(B(TDP.all),{title:'Temps de parole autour de sujets politiques',cap:`Tout le monde compte : politiques, animateur·ices, chroniqueur·ses et invité·es, dans les émissions de débat de 13 chaînes et radios, pondéré par l'audience. Du 27 octobre au 27 novembre 2026. <a href="${SRC.tdp}">tempsdeparole.org</a>`})}
  ${arcomPie}
  <h4>Ce que montre la comparaison</h4>
  <p>Les deux photos ne se ressemblent pas, parce qu'elles ne comptent pas la même chose. L'Arcom, le gendarme de l'audiovisuel, ne compte que les responsables politiques, et a longtemps compté la nuit ; tempsdeparole.org compte tout le monde, chroniqueur·ses compris, mais classe les propos automatiquement. La réalité de ce que l'on entend se situe sans doute entre les deux. Trois raisons expliquent pourquoi la photo de l'Arcom paraît plus équilibrée :</p>
  <ul class="list">
  <li><b>Les chroniqueur·ses ne comptent pas.</b> Un·e éditorialiste qui critique un parti n'est compté·e pour personne. En février 2024, le Conseil d'État a demandé à l'Arcom de juger l'équilibre de tous les intervenant·es, pas seulement des politiques. <span class="sub"><a href="${SRC.ce2024}">Conseil d'État</a> · <a href="${SRC.ceRsf}">Public Sénat</a></span></li>
  <li><b>La nuit sert à équilibrer les comptes.</b> En septembre 2026, environ 80 % des bandeaux citant LFI sur CNews ont été diffusés entre 23 h et 7 h ; aux heures de grande écoute, LFI n'avait que 4 % des bandeaux, contre plus de 45 % pour l'extrême droite. Le service public l'a fait aussi : début 2026, plus de 70 % du temps de parole du RN sur franceinfo passait entre minuit et 5 h 59. Depuis le 1er octobre 2026, l'Arcom ne compte plus la nuit. <span class="sub"><a href="${SRC.rsfNuit}">RSF</a> · <a href="${SRC.arcomRF}">Arcom, via La Libre</a> · <a href="${SRC.arcomNuit}">nouvelle règle</a></span></li>
  <li><b>Des sanctions lentes.</b> C8 a cumulé 35 sanctions et 7,69 millions d'euros d'amendes avant de perdre sa fréquence, fin février 2025 ; Cyril Hanouna, son animateur vedette, présente depuis septembre 2025 une émission quotidienne sur W9, du groupe M6. En juin 2026, l'Arcom a mis en demeure, pour la première fois, CNews pour manque de pluralisme et Radio France pour sous-représentation du RN en journée. <span class="sub"><a href="${SRC.c8}">Assemblée nationale</a> · <a href="${SRC.c8w9}">Ozap</a> · <a href="${SRC.arcomCN}">CNews</a> · <a href="${SRC.arcomRF}">Radio France</a></span></li>
  </ul>
  <div class="panel"><b>À prendre avec précaution.</b> Ce site est anonyme et ne publie pas ses données brutes. Les propos y sont transcrits et classés automatiquement par des intelligences artificielles (Voxtral de Mistral, Claude d'Anthropic), sans vérification humaine annoncée. Il donne en revanche des marges d'erreur et pondère par les audiences de Médiamétrie. <a href="${SRC.tdpMethode}">Sa méthode</a></div>
  <details class="dmed"><summary>Les chiffres détaillés de l'Arcom</summary>
  <h4>Aux heures de forte audience : les journaux de TF1, France 2, France 3 et M6</h4>
  ${A.jt.slice(0,8).map(p=>hbar(p[0],p[1],mj,fr(p[2])+' %','',PCOL[p[0]]||'#8a8a83')).join('')}
  <p class="note">Part du temps de parole des partis dans ces journaux, selon l'Arcom, ${esc(A.months)}. Président et gouvernement, à part : ${fr(A.execJt)} h.</p>

  <h4>Tous les partis, toutes chaînes et radios, nuit comprise</h4>${A.parties.map(p=>hbar(p[0],p[1],A.parties[0][1],fr(p[2])+' %',`${fr(p[1])} h · télé ${fr(p[3])} h, radio ${fr(p[4])} h`,PCOL[p[0]]||'#8a8a83')).join('')}
  <h4>Chaîne par chaîne</h4><p class="note">Part de chaque parti dans le temps de parole des partis.</p>
  <div class="scroll"><table><thead><tr><th>Chaîne</th><th>Total</th><th>RN</th><th>LFI</th><th>Renaissance</th><th>LR</th><th>PS</th></tr></thead><tbody>${chTab}</tbody></table></div>
  <h4>Les personnalités les plus entendues</h4><ul class="list">${pers}</ul></details>

  <h3>3. Sur quel ton ?</h3>
  <p>Chaque barre se lit chaîne par chaîne : elle répartit les critiques de fond entendues sur la chaîne, c'est-à-dire les propos négatifs tenus à l'encontre d'un camp politique, selon le camp visé. Exemple : sur CNews, sur 100 critiques de fond, ${cn?cn[1][0]:'?'} visent la gauche radicale ; sur franceinfo, ${fi?fi[1][4]:'?'} visent l'extrême droite.</p>
  ${legRow()}${chans}
  <p>Toutes chaînes confondues, la gauche radicale reçoit ${Math.round(100*cv[0]/cvT)} % des critiques de fond, pour ${pc1(pAll[0])} % du temps de parole. Sur 100 phrases qui la nomment, ${TDP.crit[0]} la critiquent sur le fond, contre ${TDP.crit[4]} pour l'extrême droite et ${TDP.crit[3]} pour la droite.</p>
  <p class="note">Toutes les chaînes ne penchent pas du même côté : sur CNews et Europe 1, la gauche radicale reçoit environ la moitié des critiques de fond ; sur franceinfo et France Inter, la première cible est l'extrême droite. <a href="${SRC.tdp}">tempsdeparole.org</a> · <a href="${SRC.tdpMethode}">méthode</a></p>
  <p class="note">Données : tempsdeparole.org, fichiers mensuels de l'Arcom, RSF, Médiamétrie ; calculs de ce site.</p>`;
}
function vAlign(){
  const rows=ALIGN2.slice().sort((a,b)=>b[2]-a[2]);
  const SH={REN:'EPR',DEM:'MoDem',LR:'LR',HOR:'Horizons',LIOT:'LIOT',RN:'RN',UDR:'UDR',SOC:'PS',ECO:'Écolos',GDR:'GDR',LFI:'LFI'};
  const cols=rows.map(r=>`<div class="ccol" title="${esc(r[0])} : ${r[2]} %"><i style="height:${r[2]}%;background:${GCOL[r[1]]||'#8a8a83'}"></i><b style="bottom:calc(${r[2]}% + 3px)">${r[2]}</b></div>`).join('');
  const cOf=g=>CANDS.find(c=>c.grp===g),sur=c=>c.nom.replace(/^\S+\s/,'');
  const labs=rows.map(r=>{const c=cOf(r[1]);return `<span><em>${esc(SH[r[1]]||r[1])}<small>${c?esc(sur(c)):'—'}</small></em></span>`}).join('');
  const withM=rows.filter(r=>r[2]>=50),opp=rows.filter(r=>r[2]<50);
  const nm=r=>{const c=cOf(r[1]);return `${esc(SH[r[1]]||r[1])} (${c?esc(sur(c))+', ':''}${r[2]} %)`};
  const bar=r=>{const c=cOf(r[1]);return hbar(r[0]+(c?' · '+c.nom:''),r[2],100,r[2]+' %','',GCOL[r[1]])};
  return `<h2>Qui soutient la politique en cours d'Emmanuel Macron ?</h2><p class="lead">Part des projets de loi du gouvernement votés par chaque groupe de l'Assemblée depuis juillet 2024. Règle : en dessous de 50 %, on parle de force d'opposition.</p>
  <figure class="cc" role="img" aria-label="${esc('Part des projets de loi du gouvernement votés : '+rows.map(r=>r[0]+' '+r[2]+' %').join(', '))}">
  <h5>Projets de loi du gouvernement votés, en %</h5>
  <div class="cc-plot"><div class="cc-50"><span>50</span></div>${cols}</div>
  <div class="cc-lab">${labs}</div>
  <figcaption><i class="dash"></i>Ligne des 50 % : en dessous, le groupe est une force d'opposition.</figcaption><p class="note cc-n">Sous chaque groupe, la candidature qui en est issue ou qu'il soutient ; « — » : aucune dans notre liste.</p></figure>
  <p>Au-dessus de la ligne, ${withM.length} groupes votent la majorité des projets du gouvernement : ${withM.map(nm).join(', ')}. En dessous, ${opp.length} groupes s'y opposent le plus souvent : ${opp.map(nm).join(', ')}.</p>
  <details class="dmed"><summary>Les chiffres en liste</summary>${rows.map(bar).join('')}</details>
  <p class="note">EPR : Ensemble pour la République (Renaissance). GDR : communistes et ultramarins. UDR : groupe d'Éric Ciotti, allié du RN. Source : <a href="${SRC.bonpote}">infographie de Bon Pote</a>, novembre 2026, d'après Datan et l'Assemblée nationale. Un calcul de Datan plus ancien, sur 28 projets de loi, donnait des chiffres proches.</p>
  <div class="panel"><b>Comment lire.</b> Un « pour » sur un projet de loi ne résume pas tout un comportement : amendements, abstentions et motions de censure comptent aussi. Ces chiffres montrent qui vote les textes du gouvernement, pas les raisons de chacun.</div>`;
}
const EFF={g:['v','Gagnant·e'],m:['o','Effets mitigés'],p:['r','Perdant·e'],x:['x','Pas encore vérifié'],n:['g','Rien de prévu']};
function calcCell(pr,c){const e=pr.c[c.id];if(e)return e;
  return c.prog.s==='aucun'?['n',['lepen','roussel','zemmour'].includes(c.id)?'Pas de programme 2027 publié : rien à calculer.':'Pas de programme publié : rien à calculer.',null,'']:['x','Pas encore vérifié pour cette situation.',null,''];}
function thEvTxt(){const n=Object.keys(DEV).length+(typeof DEV_VAGUE!=='undefined'?Object.keys(DEV_VAGUE).length:0);const w=['','une','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze'][n]||String(n);return `Évaluées pour l'instant : ${w} candidatures, parmi les mieux placées dans les sondages, sources officielles à l'appui. Les autres suivront, dans l'ordre des sondages. Même règle pour toutes : sans programme 2027, on prend d'abord ses documents de campagne de 2026, puis son programme de 2022, et la fiche le signale.`}
/* v41 : « Pour vous » en trois colonnes de cases à cocher ; chaque case renvoie aux sujets qui la concernent */
const casesSel=()=>{if(!Array.isArray(st.cases)){st.cases=st.calc?(Object.values(CASE).find(c=>c.calc===st.calc)?[Object.values(CASE).find(c=>c.calc===st.calc).id]:[]):[]}return st.cases.filter(id=>CASE[id])};
function profBlock(pr){
  let rows=ORD.filter(c=>!c.nondecl).map(c=>({c,e:calcCell(pr,c)}));
  if(st.csort==='gain'){const o={g:0,m:1,p:2,x:3,n:4};rows.sort((a,b)=>(o[a.e[0]]-o[b.e[0]])||((b.e[2]||0)-(a.e[2]||0)))}
  else{const o={g:0,m:0,p:0,x:1,n:2};rows=rows.map((r,i)=>({...r,i})).sort((a,b)=>(o[a.e[0]]-o[b.e[0]])||a.i-b.i)}
  const nums=rows.filter(r=>r.e[2]!=null).slice().sort((a,b)=>b.e[2]-a.e[2]);const mx=Math.max(1,...nums.map(r=>Math.abs(r.e[2])));
  const chart=nums.length?`<h4>Gain mensuel estimé</h4>${nums.map(r=>hbar(r.c.nom,r.e[2],mx,(r.e[2]>0?'+':'')+r.e[2]+' € par mois','')).join('')}<p class="note">Seulement quand le montant découle d'un chiffre annoncé par le ou la candidat·e.</p>`:'';
  const eb=EBREF[pr.id];
  const ebH=eb?`<p>${esc(eb.b)}</p><div class="traj"><div class="panel"><b>À gauche</b><p>${esc(eb.g)}</p></div><div class="panel"><b>À droite et à l'extrême droite</b><p>${esc(eb.d)}</p></div></div>${eb.x?`<div class="panel">${eb.x}</div>`:''}`:'';
  const known=rows.filter(r=>r.e[0]!=='x'&&r.e[0]!=='n');
  return `${pr.d||pr.now?`<p class="note" style="margin-top:0">${pr.d?esc(pr.d)+'. ':''}${pr.now?esc(pr.now):''}${pr.u?` <a href="${esc(pr.u)}">source</a>`:''}</p>`:''}${ebH}${chart}
  <h4>Candidat·e par candidat·e</h4><ul class="list ${st.col?'':'nocol'}">${known.map(({c,e})=>{const ef=EFF[e[0]];return `<li class="crow" style="--pc:${c.col}"><div class="row" style="justify-content:space-between"><a href="#c-${c.id}"><b>${esc(c.nom)}</b></a>${pill(ef[0],ef[1])}</div>${e[2]!=null?`<div class="eur ${e[2]>=0?'okv':'qn'}">${e[2]>0?'+':''}${e[2]} € par mois</div>`:''}<div>${esc(e[1])}${e[4]?` <a class="note" href="${esc(e[4])}">source</a>`:''}</div>${e[3]?`<div class="sub">${esc(e[3])}</div>`:''}</li>`}).join('')}</ul>
  ${rows.length>known.length?`<p class="note">Pas encore calculé pour : ${rows.filter(r=>r.e[0]==='x'||r.e[0]==='n').map(r=>esc(r.c.nom)).join(', ')}. Leurs mesures sur ces sujets sont dans la liste plus bas.</p>`:''}`;
}
function calcRes(){
  const sel=casesSel().map(id=>CASE[id]);
  if(!sel.length)return `<div class="empty-box">Cochez une ou plusieurs cases : les résultats s'affichent ici.</div>`;
  const ths=[...new Set(sel.flatMap(c=>c.th))].map(id=>THEMES.find(t=>t.id===id)).filter(Boolean);
  const calcs=[...new Set(sel.map(c=>c.calc).filter(Boolean))].map(id=>EFFETS.find(p=>p.id===id)).filter(Boolean);
  const waits=sel.filter(c=>c.wait);
  const K={v:'fav',o:'mit',r:'def',n:'nc',g:'ne'};
  let rows=ACT().map((c,i)=>{const it=ths.map(t=>({t,x:POS[t.id][c.id]}));const n={fav:0,mit:0,def:0,nc:0,ne:0,rien:0};
    it.forEach(({x})=>{if(vide(x))n.rien++;else n[K[x[2]]||'ne']++});
    const cp=calcs.map(pr=>({pr,e:calcCell(pr,c)})).filter(o=>o.e[0]!=='x'&&o.e[0]!=='n');return {c,it,n,cp,i}});
  if(st.csort==='gain')rows.sort((a,b)=>(b.n.fav-b.n.def)-(a.n.fav-a.n.def)||a.i-b.i);
  const sum=n=>[[n.fav,'v','favorable'],[n.mit,'o','mitigé'],[n.def,'r','défavorable'],[n.nc+n.ne,'g','non évalué']].filter(x=>x[0]).map(([k,cl,l])=>`<span class="pill ${cl}">${k} ${l}${k>1&&l!=='non évalué'?'s':''}</span>`).join('')+(n.rien?`<span class="note">${n.rien} sans mesure</span>`:'');
  const cards=rows.map(({c,it,n,cp})=>`<li class="crow pv" style="--pc:${c.col}"><div class="row" style="justify-content:space-between;align-items:baseline"><a href="#c-${c.id}"><b>${esc(c.nom)}</b></a><span class="note">${esc(c.parti)}</span></div>
    ${cp.length?`<div class="row pvc">${cp.map(({pr,e})=>`<span class="pvk">${esc(pr.l)} :</span>${pill(EFF[e[0]][0],EFF[e[0]][1]+(e[2]!=null?` (${e[2]>0?'+':''}${e[2]} €/mois)`:''))}`).join('')}</div>`:''}
    <div class="row pvs">${sum(n)}</div>
    <details class="pvd"><summary>Ses mesures sur ${ths.length>1?`vos ${ths.length} sujets`:'ce sujet'}</summary>${it.map(({t,x})=>`<div class="pvi"><div class="row" style="justify-content:space-between;gap:8px"><a href="#comparer-${t.id}"><b>${esc(t.t)}</b></a>${vide(x)?'<span class="note">rien trouvé</span>':x[2]==='n'?pill('g','Non coloré'):pill(x[2],lvl(x[2],t.id))}</div>${vide(x)?'':`<div class="tx">${esc(x[0])}</div>${x[1]?`<div class="src">${esc(x[1])}</div>`:''}`}</div>`).join('')}</details></li>`).join('');
  return `<div class="pvsel"><b>${sel.length} case${sel.length>1?'s':''} cochée${sel.length>1?'s':''} :</b> ${sel.map(c=>`<button type="button" class="tag" data-uncase="${c.id}" aria-label="Décocher ${esc(c.l)}">${esc(c.l)} <span aria-hidden="true">×</span></button>`).join('')} <button type="button" class="lnk" data-uncase="*">Tout décocher</button></div>
  <h3>Candidat·e par candidat·e</h3>
  <p class="note" style="margin-top:0">Sur les sujets qui vous concernent : ${ths.map(t=>`<a href="#comparer-${t.id}">${esc(t.t)}</a>`).join(' · ')}${calcs.length?`, et le calcul en euros pour : ${calcs.map(pr=>esc(pr.l)).join(', ')}`:''}.</p>
  ${waits.length?`<p class="note">${waits.map(c=>esc(c.l)).join(', ')} : pas encore de sujet à part sur le site. En attendant, nous montrons les sujets les plus proches, qui n'en parlent pas toujours.</p>`:''}
  <div class="ctl"><label for="csort">Ordre</label><select id="csort"><option value="spectre"${st.csort!=='gain'?' selected':''}>comme à l'accueil</option><option value="gain"${st.csort==='gain'?' selected':''}>le plus de mesures favorables d'abord</option></select></div>
  <ul class="list ${st.col?'':'nocol'}">${cards}</ul>
  ${calcs.length?`<h3>Le détail des calculs</h3>${calcs.map(pr=>`<details class="pvb"><summary>${esc(pr.l)}</summary>${profBlock(pr)}</details>`).join('')}`:''}
  <p class="note">Les couleurs disent l'effet pour le plus grand nombre, ou pour l'égalité des droits selon le sujet : pas forcément pour vous. Lisez la mesure. Le calcul en euros ne tient pas compte des effets sur les prix, l'emploi ou les impôts.</p>`;
}
function pvUpd(){const r=document.getElementById('calcres');if(!r)return;r.innerHTML=calcRes();fixLinks(r);
  const sel=new Set(casesSel());CASES.forEach(c=>{const n=c.g.reduce((k,[,it])=>k+it.filter(x=>sel.has(x[0])).length,0);const el=document.querySelector(`[data-cnt="${c.id}"]`);if(el)el.textContent=n?n+' cochée'+(n>1?'s':''):''})}
function vCalc(){
  const sel=new Set(casesSel());const narrow=typeof matchMedia==='function'&&matchMedia('(max-width:759px)').matches;
  const col=c=>{const n=c.g.reduce((k,[,it])=>k+it.filter(x=>sel.has(x[0])).length,0);
    return `<details class="pcol" data-col="${c.id}"${!narrow||c.id==='qui'||n?' open':''}><summary><span>${esc(c.t)}</span><span class="pcn" data-cnt="${c.id}">${n?n+' cochée'+(n>1?'s':''):''}</span></summary>${c.g.map(([gt,it])=>`<fieldset class="pgrp">${gt?`<legend>${esc(gt)}</legend>`:`<legend class="sr">${esc(c.t)}</legend>`}<div class="cks">${it.map(([id,l])=>`<label class="ck"><input type="checkbox" data-case="${id}"${sel.has(id)?' checked':''}><span>${esc(l)}</span></label>`).join('')}</div></fieldset>`).join('')}</details>`};
  return `<h2>Ce que ça change pour vous</h2><p class="lead">Cochez ce qui vous correspond, autant de cases que vous voulez.</p>
  <div class="pcols">${CASES.map(col).join('')}</div>
  <div id="calcres" aria-live="polite">${calcRes()}</div>`;
}

function vLearn(){
  return `<h2>Comprendre</h2><p class="lead">Les mots et les mécanismes du débat, expliqués simplement, avec les études sur lesquelles ils reposent.</p>
  <div class="panel" style="margin:0 0 14px"><b>Le thermomètre démocratique.</b> Comment fonctionne la Ve République, quels leviers donnent beaucoup de pouvoir au gouvernement, comment ils ont été utilisés, et ce que proposent les candidatures. <a class="savoir" href="#democratie">Lire la page</a></div>
  ${TH_ORDER.map(k=>`<div class="panel" style="margin:0 0 14px"><b>${esc(TH[k].titre)}.</b> ${esc(TH[k].intro)} <a class="savoir" href="#${TH[k].route}">Lire la page</a></div>`).join('')}
  <div class="panel" style="margin:0 0 14px"><b>La devise : liberté, égalité, fraternité.</b> Une cocarde par programme, aux couleurs du drapeau, pour voir ce qu'il fait pour chacun des trois mots. <a class="savoir" href="#devise">Lire la page</a></div>
  <h3>Les fiches « En savoir plus »</h3><p class="note">Pour chaque grande mesure : une explication simple, ce que des politiques semblables ont donné ailleurs, puis une réflexion plus poussée.</p><ul class="list">${FICHES.map(f=>`<li><a href="#savoir-${f.id}"><b>${esc(f.t)}</b></a><div class="sub">${esc(f.kid[0])}</div></li>`).join('')}</ul>
  <h3>Relance ou austérité ?</h3><p><a class="savoir" href="#savoir-relance">En savoir plus : ce que ça a donné ailleurs</a></p>
  <div class="panel"><p><b>Relance</b> : l'État dépense plus, ou baisse les impôts des ménages, pour soutenir l'activité. Chaque euro dépensé devient le revenu de quelqu'un, qui le dépense à son tour : c'est l'effet multiplicateur.</p><p><b>Austérité</b> : l'État réduit son déficit en coupant des dépenses ou en augmentant des impôts. Le but est de stabiliser la dette, mais cela peut freiner l'activité, et donc les recettes.</p></div>
  <p>Ce que disent les études : en 2013, deux économistes du FMI, Olivier Blanchard et Daniel Leigh, ont montré que pendant la crise de la zone euro, les pays qui ont fait le plus d'austérité ont eu une croissance plus faible que prévu. L'effet multiplicateur était bien plus fort que ce que supposaient les prévisionnistes, surtout au début de la crise. Il est plus faible quand l'économie tourne déjà à plein. <span class="note"><a href="${SRC.blanchard}">FMI, 2013</a> · <a href="${SRC.ofce2013}">OFCE, 2013</a></span></p>
  <h4>Et vous, qu'est-ce qui vous semble le mieux ?</h4>
  <div class="row choice"><button type="button" data-eco="relance" aria-pressed="false">Investir et dépenser pour relancer</button><button type="button" data-eco="austerite" aria-pressed="false">Réduire la dépense publique</button></div>
  <div id="ecoRes" aria-live="polite"></div>
  <h3>Où est l'argent de la fraude ?</h3>
  ${hbar('Évasion fiscale (estimations, fraude et optimisation abusive)',FRAUDE.fiscaleMax,FRAUDE.fiscaleMax,FRAUDE.fiscaleMin+' à '+FRAUDE.fiscaleMax+' Md€','Estimations d\'associations et de syndicats ; pas de chiffre officiel. <a href="'+SRC.evasion+'">vie-publique.fr</a>')}
  ${hbar('Fraude sociale, toutes formes',FRAUDE.sociale,FRAUDE.fiscaleMax,FRAUDE.sociale+' Md€','Dont 52 % aux cotisations (employeurs, indépendants) et 36 % aux prestations. <a href="'+SRC.hcfips+'">HCFiPS, janv. 2026</a>')}
  ${hbar('Fraude aux prestations sociales',FRAUDE.socialePrest,FRAUDE.fiscaleMax,'environ '+FRAUDE.socialePrest+' Md€','36 % de la fraude sociale.')}
  <p class="note">En 2025, les contrôles fiscaux ont réclamé ${fr(FRAUDE.controle)} Md€ (<a href="${SRC.controleFiscal}">ministère de l'Économie</a>).</p>
  <h3>Les mots du débat</h3><dl class="gl">
  <dt>Extrême gauche, gauche radicale</dt><dd>L'extrême gauche veut renverser le capitalisme par une révolution (Lutte ouvrière, NPA-Révolutionnaires). La gauche radicale veut changer de système par les élections : nouvelle Constitution, planification, forte redistribution (LFI).</dd>
  <dt>Trotskiste</dt><dd>Courant communiste qui suit Léon Trotski, adversaire de Staline. Il défend une révolution menée par les travailleur·euses et a toujours dénoncé la dictature stalinienne en URSS.</dd>
  <dt>Extrême droite</dt><dd>Dans ce site : un programme qui inscrit des discriminations dans la loi et affaiblit l'État de droit pour les imposer. C'est une menace pour la démocratie, quel que soit son programme économique.</dd>
  <dt>« Préférence » ou « priorité nationale »</dt><dd>Les mots du RN pour une discrimination selon la nationalité : à travail et à cotisations égales, des droits différents pour l'emploi, le logement ou les aides. Une condition existe déjà pour le RSA, ouvert aux personnes non européennes après cinq ans de titre de séjour autorisant à travailler, sauf réfugié·es et titulaires d'une carte de résident (<a href="${SRC.rsaGisti}">Gisti</a>). En 2024, le Conseil constitutionnel a jugé contraire à la Constitution une condition de cinq ans pour d'autres prestations (<a href="${SRC.ripCC}">vie-publique.fr</a>).</dd>
  <dt>Mesure discriminatoire</dt><dd>Dans ce site : une mesure qui réduit des droits selon la nationalité, l'origine ou la religion.</dd>
  <dt>Contre-pouvoir</dt><dd>Institution qui peut empêcher le pouvoir d'abuser : Conseil constitutionnel, juges, Cour européenne des droits de l'homme, presse libre.</dd>
  <dt>Matériel de guerre</dt><dd>En droit français, la catégorie A2 des armes. Les grenades de désencerclement utilisées en maintien de l'ordre y sont classées (<a href="${SRC.grenadesA2}">Politis</a>).</dd>
  <dt>49.3</dt><dd>Article de la Constitution qui permet au gouvernement de faire adopter un texte sans vote des député·es, sauf si une motion de censure le renverse.</dd></dl>`;
}

const AUT=()=>SITE.auteur||'(nom du collectif à choisir)';
function quiHtml(){return `<h3 id="qui">Qui fait ce site</h3><ul class="list">
  <li>Ce site est fait par ${esc(AUT())}, un collectif de quinze citoyennes et citoyens bénévoles. Chaque ajout est vérifié par les autres, au fil des mises à jour des sites des candidatures. Nous ne sommes membres d'aucun parti, nous ne faisons campagne pour aucune candidature et le site ne reçoit aucun financement.</li>
  <li>Nous y mettons toute l'énergie que nous pouvons. N'hésitez pas à contribuer et à nous envoyer vos recommandations pour rendre ce site le plus démocratique possible${SITE.contact?` : <a href="mailto:${esc(SITE.contact)}">${esc(SITE.contact)}</a>`:''}.</li>
  <li>Code source et données : ${SITE.depot?`publics, sur <a href="${esc(SITE.depot)}">GitHub</a>. Chacun peut tout vérifier, réutiliser et proposer des corrections.`:'ils seront publiés en accès libre dans les prochains jours.'}</li>
  <li>Signaler une erreur : ${SITE.contact?`<a href="mailto:${esc(SITE.contact)}">${esc(SITE.contact)}</a>`:'adresse à venir'}${SITE.depot?` ou une « issue » sur <a href="${esc(SITE.depot)}/issues">GitHub</a>`:''}. Chaque correction est datée dans le journal ci-dessous.</li>
  <li><a href="#mentions-legales">Mentions légales</a></li></ul>
  <h3 id="pourquoi">Pourquoi ce site : voter sur pièces</h3><ul class="list">
  <li><b>Voter, c'est consentir.</b> En médecine, un consentement ne vaut que s'il est libre et éclairé. Nous pensons qu'il en va de même du vote : chacun reste libre de son choix, mais ce choix n'est pleinement le sien que s'il sait ce qu'il implique. Peu nous importe pour qui vous votez ; nous voulons que vous sachiez pourquoi.</li>
  <li><b>S'informer est une condition de l'égalité.</b> Pendant la Révolution, Condorcet défendait l'instruction publique pour qu'aucun citoyen ne dépende du savoir des autres pour juger. Un électorat mal informé n'est libre qu'en apparence.</li>
  <li><b>Les faits ne sont pas des opinions.</b> Pour Hannah Arendt, « la liberté d'opinion est une farce si l'information sur les faits n'est pas garantie ». On peut débattre des valeurs ; on ne devrait pas avoir à débattre de ce qu'un programme contient ou de ce qu'un député a voté.</li>
  <li><b>Éclairer, pas choisir à la place.</b> Max Weber distinguait ce que le savoir peut dire (les moyens, les conséquences d'un choix) de ce qu'il ne peut pas trancher (les valeurs). Nous montrons les conséquences ; la décision vous appartient. Quand nous utilisons une grille de valeurs, nous l'écrivons noir sur blanc, et les couleurs peuvent être masquées.</li>
  <li><b>Penser par soi-même, et en public.</b> « Aie le courage de te servir de ton propre entendement » (Kant, 1784). C'est pourquoi tout est vérifiable : chaque fait renvoie à sa source, les règles sont publiées avant les résultats, et le code sera ouvert à la critique.</li></ul>`}
function vLegal(){return `<a class="back" href="#apropos">← À propos</a><h2>Mentions légales</h2><ul class="list">
  <li><b>Éditeur</b> : le collectif ${esc(AUT())}. La personne responsable de la publication agit à titre non professionnel ; comme le permet l'article 1-1 (II) de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique, dans sa rédaction issue de la loi du 21 mai 2024, elle a communiqué son identité à l'hébergeur. Contact : ${SITE.contact?`<a href="mailto:${esc(SITE.contact)}">${esc(SITE.contact)}</a>`:'adresse à venir'}.</li>
  <li><b>Hébergeur</b> : ${esc(SITE.hebergeur)}.</li>
  <li><b>Données personnelles</b> : aucun compte, aucun cookie, aucune mesure d'audience, aucune publicité. Vos choix d'affichage (ordre, couleurs, calculateur) restent dans votre navigateur et ne nous sont jamais envoyés.</li>
  <li><b>Sondages</b> : chaque sondage cité est accompagné de l'institut, des commanditaires, des dates, de la taille de l'échantillon et d'un lien vers sa notice, avec sa marge d'erreur. Conformément à la loi du 19 juillet 1977, le classement selon les sondages n'est pas affiché la veille ni le jour du vote.</li>
  <li><b>Licence</b> : le code est sous licence MIT ; les textes et les données sous licence Creative Commons BY-SA 4.0, en citant la source. Les extraits de programmes et d'articles cités restent à leurs auteurs.</li>
  <li><b>Pas de lien avec les candidatures</b> : ce site n'est ni officiel, ni lié à un parti ou à une candidature. Les marques et logos des partis ne sont pas reproduits.</li></ul>`}
function vAbout0(){
  return `<h2>À propos</h2><p class="lead">Un comparateur citoyen pour juger sur pièces.</p>
  ${quiHtml()}
  <h3>Notre charte</h3><ol class="list charte">
  <li><b>Les mêmes règles pour toutes les candidatures</b>, écrites et publiées avant d'être appliquées.</li>
  <li><b>Une source pour chaque fait</b>, d'abord le site officiel de la candidature. Un fait sans source n'est pas publié.</li>
  <li><b>Distinguer ce qui est écrit, voté et déclaré</b> : un programme, un vote à l'Assemblée et une phrase dans une interview ne pèsent pas pareil, et nous le disons.</li>
  <li><b>Aucune consigne de vote, aucun soutien.</b> Le collectif ne fait campagne pour personne sur ce site.</li>
  <li><b>Aucun argent de parti ni de candidature</b>, pas de publicité, aucun traceur.</li>
  <li><b>Des règles datées.</b> Toute modification d'une règle ou d'une note est datée et expliquée dans le journal des corrections.</li>
  <li><b>Corriger vite</b> : une erreur signalée et vérifiée est corrigée, avec la date de la correction.</li>
  <li><b>Un droit de réponse</b> pour chaque candidature et chaque personne citée : écrivez-nous, la réponse est publiée dans les trois jours si elle est recevable.</li>
  <li><b>Tout est ouvert</b> : le code et les données sont publiés, pour que chacun puisse vérifier et refaire nos calculs.</li>
  <li><b>L'intelligence artificielle est un outil</b> : elle écrit le code et propose des brouillons ; le collectif choisit les sources, vérifie et décide.</li></ol>
  <h3>Comment ce site est fait</h3><ul class="list">
  <li>C'est une initiative citoyenne, qui part de la volonté d'avoir un outil pour y voir plus clair dans les propositions des candidat·es, face à la multiplication des candidatures. Le code et la mise en page sont réalisés avec un assistant d'intelligence artificielle (Claude, d'Anthropic), qui va aussi chercher les informations là où nous l'envoyons et propose des premières versions des textes. C'est le collectif qui décide de la structure et du contenu du site, choisit les sources, dirige les recherches vers les sites des candidatures, relit, vérifie et tranche.</li>
  <li>Chaque fait renvoie à sa source : programme officiel, vote public, décision de justice, rapport public, article de presse. Un fait sans source n'est pas publié.</li>
  <li>La source principale est le site officiel de chaque candidature : programme, livrets, tracts, lettres, chiffrages. Quand un document n'y figure pas, nous utilisons ceux de son parti, puis votons-2027.fr, qui cite chaque mesure d'après sa source officielle, avec le lien d'origine. Les pages vérifiées directement sur le site officiel l'indiquent, avec la date de vérification.</li></ul>
  <h3>Neutre sur les faits, transparent sur les valeurs</h3><ul class="list">
  <li>Les mêmes règles pour tous les candidats.</li>
  <li><b>Les couleurs suivent une grille publiée.</b><br>${pill('v','En vert')} les mesures qui profitent au plus grand nombre. Pour les thèmes qui touchent aux droits (justice, immigration, discriminations…), les mesures qui protègent les mêmes droits pour tout le monde.<br>${pill('r','En rouge')} les mesures qui pénalisent le plus grand nombre, ou qui retirent des droits à une partie de la population.<br>${pill('o','En orange')} les mesures qui ont des effets dans les deux sens.<br>C'est un choix de valeurs, assumé : la grille complète est plus bas, dans la Méthode, et un interrupteur permet de masquer les couleurs.</li>
  <li>Deux étiquettes côte à côte : celle de notre grille, fondée sur le contenu des programmes, et celle du ministère de l'Intérieur.</li>
  <li>Pas de pronostic, pas de consigne de vote. Les sondages ne servent qu'à un ordre d'affichage facultatif, avec leur méthode, leurs sources et leurs limites ; l'ordre par défaut reste le tirage au sort.</li>
  <li>Quand un programme ne dit rien sur un thème, on peut citer une proposition de loi, un amendement ou une déclaration du candidat ou de son parti, daté et sourcé, en le disant clairement. La même règle vaut pour tous.</li>
  <li>En haut de la page des candidats, une barre donne un accès direct à chaque candidature, dans le même ordre que la page, avec la même taille pour tout le monde.</li></ul>
  <h3>Vérifier par soi-même</h3><ul class="list">
  <li>Remonter à la source : le programme lui-même, le scrutin sur le site de l'Assemblée, la décision de justice.</li>
  <li>Regarder la date : une mesure de 2022 n'est pas forcément celle de 2027.</li>
  <li>Se méfier des citations coupées et des chiffres sans source.</li>
  <li>Comparer un même fait raconté par des médias d'orientations différentes.</li>
  <li>Distinguer le fait (« a voté contre ») de son interprétation (« est contre les salarié·es »).</li></ul>
  <h3>Nos principales sources</h3><p class="note"><b>D'abord les sites officiels des candidatures et de leurs partis</b> (programmes, livrets, tracts, chiffrages). Puis : Assemblée nationale et Datan (votes) · Parlement européen · Arcom (temps de parole) · ministère de l'Intérieur (nuances politiques) · Conseil constitutionnel et Conseil d'État · casier-politique.fr (lien pour les condamnations) · Défenseur des droits · HCFiPS · Inserm et CIRC · FMI et OFCE · presse (LCP, Public Sénat, Politis, Euronews…).</p>

  <p class="note">Une erreur ? Signalez-la : on corrige et on date la correction.</p>`;
}

function vMethod(){
  return `<h2>Méthode</h2><p class="lead">Tout est sourcé et daté. Les mêmes règles s'appliquent à tous les candidats.</p>
  <h3>Gauche, droite, extrêmes : notre définition</h3><ul class="list"><li>Chaque programme est jugé sur son contenu, avec la même grille pour tous, sans tenir compte de la façon dont le candidat se présente.</li><li>Deux questions, reprises du politiste italien Norberto Bobbio (<i>Droite et gauche</i>, 1994). L'égalité : le programme réduit-il les inégalités, les accepte-t-il, ou en crée-t-il de nouvelles dans la loi ? La démocratie : respecte-t-il l'État de droit, ou l'affaiblit-il ?</li><li><b>Gauche</b> : réduire les inégalités (impôts des plus riches, salaires, services publics). <b>Gauche radicale</b> : changer de système par les urnes, en donnant plus de pouvoir aux citoyen·nes. <b>Centre</b> : des mesures dans les deux sens. <b>Droite</b> : accepter les inégalités (économies, baisses d'impôts, retraite plus tardive).</li><li><b>Extrême droite</b> : inscrire des discriminations dans la loi, selon la nationalité, l'origine ou la religion, et affaiblir l'État de droit pour les imposer, en passant outre le Conseil constitutionnel ou la Cour européenne des droits de l'homme. C'est une menace pour la démocratie, quel que soit le programme économique. C'est le cas du RN et de Reconquête, comme des programmes de Bruno Retailleau et de David Lisnard.</li><li><b>Droite, mesures discriminatoires</b> : des discriminations, parfois avec des mesures autoritaires (surveillance, contrôle politique de la justice), sans s'attaquer aux juges qui protègent les droits fondamentaux. Ces mesures sont nommées dans chaque fiche.</li><li><b>Extrême gauche</b> : viser le renversement du capitalisme par une révolution des travailleur·euses ; les élections servent alors de tribune.</li><li>Sans programme, le classement est provisoire (indices : équipe, discours) ou impossible. Les candidatures dont nous n'avons pas encore lu le programme avec cette grille sont « non classables pour l'instant ».</li><li>C'est un choix assumé, annoncé là où le classement apparaît : il peut placer quelqu'un ailleurs que là où il se situe lui-même. Dominique de Villepin, longtemps une figure de la droite, est rangé au centre ; Gabriel Attal et Édouard Philippe, que le ministère de l'Intérieur classe au centre, sont rangés à droite. Les deux étiquettes sont affichées côte à côte.</li></ul>
  <h3>L'étiquette du ministère</h3><ul class="list">
  <li>Une seule référence officielle pour tous : les six blocs (extrême gauche, gauche, divers, centre, droite, extrême droite) fixés par le ministre de l'Intérieur Laurent Nuñez dans la circulaire du 2 février 2026. <span class="sub"><a href="${SRC.blocsVP}">circulaire</a> · <a href="${SRC.blocsMI}">répartition des partis</a></span></li>
  <li>LFI y passe de la gauche à l'extrême gauche ; le ministre invoque sa « remise en cause très forte de l'autorité judiciaire » et ses « accusations systématiques » contre la police. Saisi par LFI, le Conseil d'État a seulement vérifié l'absence d'« erreur manifeste d'appréciation », un contrôle minimal : il n'a pas dit que LFI était d'extrême gauche (décision du 27 février 2026). <span class="sub"><a href="${SRC.nunez}">Banque des territoires</a> · <a href="${SRC.ceNuances}">Conseil d'État</a></span></li>
  <li>Elle est affichée à côté du profil du programme, en toutes lettres. LFI conteste son rattachement à l'extrême gauche : c'est écrit sur l'étiquette. Les partis récents sans nuance propre et les candidats sans parti n'ont pas d'étiquette.</li>
  <li>Par défaut, l'ordre des candidatures est tiré au sort à chaque visite, parce que l'ordre influence la lecture ; le Conseil constitutionnel fait de même pour la liste officielle. Trois autres boutons, sur la page d'accueil, permettent de les ranger de l'extrême gauche à l'extrême droite selon le profil de leur programme, dans l'autre sens, ou selon les sondages. Le choix vaut pour toutes les pages pendant la visite. <span class="sub"><a href="${SRC.ccOrdre}">Conseil constitutionnel</a> · <a href="${SRC.ordreHoImai}">étude sur l'ordre des bulletins</a></span></li><li>Chaque parti est repéré par sa couleur d'usage et son nom complet ; les logos, marques déposées, ne sont pas reproduits.</li></ul>
  <h3>Le soutien à la politique d'Emmanuel Macron</h3><ul class="list"><li>Part des projets de loi du gouvernement votés par chaque groupe depuis juillet 2024, d'après l'infographie de Bon Pote (novembre 2026), construite avec les données de Datan. <span class="sub"><a href="${SRC.bonpote}">Bon Pote</a> · <a href="${SRC.datanRN}">Datan</a></span></li><li>Règle : un groupe qui vote moins de 50 % de ces projets est compté comme force d'opposition ; à 50 % ou plus, il marche main dans la main avec la macronie.</li></ul>
  <h3>Les médias</h3><ul class="list"><li>Temps de parole des partis relevé par l'Arcom, fichiers mensuels de janvier et d'avril à septembre 2026, additionnés par parti. Février et mars sont exclus (campagne des municipales). Le président et le gouvernement sont comptés à part.</li><li>Ces fichiers ne sont pas découpés par tranche horaire et comptent la nuit jusqu'au 30 septembre 2026. Repère des heures de forte audience : les journaux télévisés de TF1, France 2, France 3 et M6.</li><li>Source complémentaire, non officielle : tempsdeparole.org, qui compte tous les intervenant·es et le ton des propos. Anonyme et codée automatiquement par IA, elle est présentée avec ses limites.</li></ul>
  <h3>Les couleurs</h3><p>Deux échelles, selon le thème.</p><ul class="list">
  <li><b>Économie et vie quotidienne</b> (salaires, impôts, travail, services publics, retraites, santé, logement, transports, climat…). ${pill('v','Favorable au plus grand nombre')} augmente directement le revenu ou l'accès aux services des ménages modestes et moyens, ou réduit une pollution. ${pill('o','Effets mitigés')} effets dans les deux sens, ou dépend du financement. ${pill('r','Défavorable au plus grand nombre')} baisse les revenus ou les protections des ménages modestes, ou aggrave une pollution.</li>
  <li><b>Droits</b> (institutions, justice, droits des femmes, discriminations, laïcité, immigration, handicap, famille). ${pill('v',"Pour l'égalité des droits")} étend ou protège des droits égaux pour toutes et tous, quels que soient l'origine, la nationalité, la religion, le genre, l'orientation sexuelle ou le handicap. ${pill('o','Effets mitigés')}. ${pill('r','Recul des droits')} retire des droits à une catégorie de personnes, ou affaiblit les juges et les contre-pouvoirs qui les protègent. Ici, ce n'est pas une affaire de majorité : une mesure qui vise une minorité est un recul, quelle que soit sa taille.</li>
  <li><b>Climat et énergie.</b> La couleur suit les émissions de gaz à effet de serre, la mesure retenue par le GIEC pour le climat. Les autres enjeux de chaque énergie (sûreté et déchets du nucléaire, paysages et matériaux des renouvelables, coût) sont signalés dans le texte, sans changer la couleur.</li>
  <li>${pill('g','Non évaluable')} pas de mesure, ou trop vague. Les thèmes Europe et défense, mondialisation et politique étrangère ne sont pas colorés.</li><li>${pill('x','Pas encore vérifié')} nous n'avons pas encore cherché : ce n'est pas la même chose qu'« aucune mesure ».</li></ul>
  <p class="note">C'est une grille éditoriale : elle reflète un choix de valeurs, publié pour que chacun puisse la discuter. Un interrupteur dans le comparateur masque les couleurs.</p>
  <h3>Le baromètre</h3><ul class="list"><li>Une candidature ne vote pas toujours elle-même. Nous retenons les votes du groupe de son parti à l'Assemblée, ou à défaut du groupe qui soutient officiellement sa candidature, et nous l'indiquons sur sa page. Sans groupe, pas de baromètre. C'est une approximation : un groupe peut voter autrement que ce que ferait la candidate ou le candidat.</li><li>Une promesse ne compte que si elle est écrite dans un document daté du candidat, et qu'un vote la teste directement.</li><li>Le vote retenu est la position majoritaire du groupe à l'Assemblée (ou des élus au Parlement européen).</li><li>Cohérent 1, abstention ½, vote inverse 0, avec le motif déclaré par le groupe.</li><li>« Contre jugé insuffisant » : quand un groupe vote contre une mesure qui va dans le sens de sa promesse mais moins loin, en le déclarant, et qu'il a voté la version plus forte quand elle a été soumise au vote, ce « contre » n'est ni coloré ni compté. Exemple : LFI et les communistes contre la suspension de la réforme des retraites (nov. 2025), après avoir voté son abrogation (juin 2025). La règle vaut pour tous les groupes.</li><li>Couleurs : vert si toutes les promesses testées ont été votées en cohérence ; orange s'il y a au moins un écart ; rouge si au moins un tiers des votes s'écartent des promesses, c'est-à-dire un score qui ne dépasse pas les deux tiers. Une abstention compte pour un demi-écart.</li><li>Moins de 4 votes : indicatif seulement. Le tri « par cohérence » du comparateur tient compte du nombre de votes : un 2 sur 2 ne passe pas devant un 12 sur 13.</li></ul>
  <h3>Le thermomètre démocratique</h3><ul class="list">${['v','o','r','x'].map(l=>`<li><b>${esc(DEMO_LAB[l])}</b> : ${esc(DEMO_DEF[l])}</li>`).join('')}<li>Nous jugeons le programme écrit, pas les discours ni les comportements, avec la même grille pour tous. Garder les règles actuelles (49.3, élection du Sénat) n'est pas compté ; la procédure seule (référendum de l'article 11) ne fait pas changer de couleur. <a href="#democratie">Toute l'explication</a></li></ul>
  <h3>Les thermomètres santé, pouvoir d'achat, services publics et climat</h3><ul class="list"><li>Chaque thermomètre a ses domaines, les mêmes pour toutes les candidatures. Dans chacun : des points pour les mesures concrètes qui avancent, des points en moins pour les reculs. ${esc(TH_SCALE)}</li>${TH_ORDER.map(k=>`<li><b>${esc(TH[k].lab)}</b> : ${TH[k].dom.map(d=>esc(d[1].toLowerCase())+(d[3]>1?' (compte double)':'')).join(', ')}. <a href="#${TH[k].route}">La règle complète</a></li>`).join('')}<li>Climat : la note la plus haute demande des mesures dotées de moyens (un budget ou une loi) pour l'agriculture et pour l'eau ; une voiture électrique compte moitié par rapport au train, aux transports en commun ou au vélo.</li><li>Pouvoir d'achat : seules comptent les mesures précises (un montant, un taux, un barème), calculées pour quatre foyers types.</li><li>${thEvTxt()}</li></ul>
  <h3>La devise</h3><ul class="list"><li>Trois domaines par mot (liberté, égalité, fraternité) ; +1, 0 ou −1 dans chacun ; une cocarde aux couleurs du drapeau se remplit d'un tiers par domaine où le programme avance. <a href="#devise">La règle complète</a></li><li>Liberté : une mesure compte si elle étend ou protège une liberté sans en retirer à d'autres (article 4 de la Déclaration de 1789). Une mesure qui retire des protections aux salarié·es ne compte pas comme une liberté.</li></ul>
  <h3>L'ordre selon les sondages</h3><ul class="list"><li>Moyenne des intentions de vote au premier tour dans le dernier sondage de chaque institut réalisé en décembre 2026 et qui teste ensemble les quatre candidatures de la droite et du centre (Gabriel Attal, Édouard Philippe, Bruno Retailleau, David Lisnard), toutes maintenues : Ipsos bva, Elabe, OpinionWay, Ifop-Fiducial et Toluna Harris Interactive. « Moins de 1 % » est compté 0,5.</li><li>Les candidatures non testées viennent ensuite, dans un ordre tiré au sort ; les candidatures retirées sont à la fin. Un sondage est une photographie du moment, avec une marge d'erreur de 2 à 3 points, pas une prédiction. Pour chaque sondage, l'institut, les commanditaires, les dates, l'échantillon et un lien vers la notice sont affichés.</li><li>La loi interdit de publier des sondages la veille et le jour du vote : ce classement disparaît automatiquement les 17 et 18 avril, puis les 1er et 2 mai 2027.</li></ul>
  <h3>L'ordre d'affichage</h3><ul class="list"><li>Par défaut, les candidatures apparaissent dans un ordre tiré au sort à chaque visite. L'ordre influence la lecture : on regarde davantage les premiers noms, et des études menées aux États-Unis montrent que la personne placée en tête d'un bulletin de vote gagne souvent quelques voix (<a href="${SRC.ordreHoImai}">étude</a>, <a href="${SRC.ordreMIT}">synthèse du MIT</a>). Le Conseil constitutionnel tire d'ailleurs au sort l'ordre officiel des candidat·es (<a href="${SRC.ccOrdre}">source</a>).</li><li>Les autres ordres (gauche → droite, droite → gauche, sondages) sont au choix ; ce choix vaut pour toutes les pages pendant la visite.</li></ul>
  <h3>Les programmes</h3><ul class="list"><li>${pill('v','Programme complet')} ${pill('o','Premières propositions')} ${pill('r','Aucun programme')} : état du document publié par la candidature pour 2027. Un programme n'est « complet » que si la candidature l'a présenté comme son programme.</li><li>${pill('r','Programme de 2022 seulement')} : pas de programme pour 2027 ; les positions affichées viennent surtout du programme de l'élection précédente, signalé en tête de la page de la candidature. ${pill('o','Mesures 2026, le reste de 2022')} : des mesures publiées pour 2027, mais pas de programme complet ; les sujets qu'elles ne couvrent pas reprennent le programme de 2022, daté sur chaque ligne.</li><li>Le chiffrage publié par la candidature elle-même, en quatre niveaux, les mêmes pour tous : ${pill('v','Entièrement chiffré')} coût et financement de tout le programme, mesure par mesure (aucune candidature à ce jour) ; ${pill('v','Budget détaillé')} un budget ou un plan chiffré ligne par ligne, chaque recette, dépense ou économie avec son montant, sans couvrir encore tout le programme ; ${pill('o','Chiffrage sommaire')} des totaux annoncés (économies, déficit visé) ou quelques mesures chiffrées, sans budget détaillé ; ${pill('r','Pas de chiffrage')}. ${pill('g','Chiffrage non trouvé')} : nous n'avons rien trouvé.</li><li>Le chiffrage ne compte que pour un programme 2027 : sans programme 2027, une annonce de montants en conférence de presse ne vaut pas chiffrage. Seuls comptent les documents publiés par la candidature ou son parti, vérifiés sur leur site.</li><li>Ce qui est publié : pour les candidatures vérifiées sur leur site, nous décrivons ce qu'elles ont publié (nombre de mesures, de pages, thèmes manquants). Nous ne notons pas la longueur : un programme long n'est pas forcément meilleur, mais le lecteur doit savoir sur quoi repose chaque page.</li><li>Évaluation indépendante : chiffrage par un organisme extérieur au parti. ${esc(EVAL.t)}${EVAL.u?` <a href="${EVAL.u}">source</a>`:''}</li></ul>
  <h3>Les condamnations</h3><ul class="list">
  <li>Ce site ne publie pas de liste de condamnations : la loi encadre strictement la diffusion de données sur des condamnations pénales. Nous renvoyons vers la base citoyenne <a href="${SRC.casier}">casier-politique.fr</a>, qui n'est pas liée à notre collectif.</li></ul>
  <h3>Limites</h3><div class="panel">Plusieurs candidats n'ont pas encore publié de programme 2027 : leurs positions viennent alors de 2022 ou 2024, et c'est indiqué. Les votes retenus sont une sélection de votes marquants, pas l'intégralité des scrutins. Signalez une erreur : on corrige et on date la correction.</div>`;
}

/* ---------- Programmes détaillés : même forme pour chaque candidature qui en a un ---------- */
const PRGS={
 lfi:{cid:'melenchon',base:'lfi',T,ALL,PROF,PBY,TBY,PNOTE,CALC,key:'lcalc',sUrl:chUrl,sLab:chLab,sName:c=>CH[c],
  title:'Le programme LFI en détail',lead:`${T.length} thèmes, ${ALL.length} mesures clés tirées de « L'Avenir en commun » (6 nov. 2026), chacune reliée à son chapitre.`,
  back:'Fiche de Jean-Luc Mélenchon',ph:'Chercher : retraite, loyer, médecin…',avec:"L'Avenir en commun",calcLead:'Les cas où le programme LFI donne un montant, comparés aux montants en vigueur.'},
 ne:{cid:'lisnard',base:'ne',T:NE.T,ALL:NE.ALL,PROF:NE.PROF,PBY:NE.PBY,TBY:NE.TBY,PNOTE:NE.PNOTE,CALC:NE.CALC,key:'ncalc',sUrl:c=>NE.S[c][1],sLab:c=>NE.S[c][0],sName:c=>NE.S[c][2],
  title:'Le programme de David Lisnard en détail',lead:`${NE.T.length} thèmes, ${NE.ALL.length} mesures clés tirées des documents publiés sur le site de Nouvelle Énergie (programme, carnets, Livre noir de la bureaucratie, questions-réponses) et de ses discours, relues le 28 déc. 2026, chacune reliée à sa source.`,
  back:'Fiche de David Lisnard',ph:'Chercher : retraite, impôt, école…',avec:'le programme Lisnard',calcLead:'Les cas où le programme de David Lisnard donne un montant ou un pourcentage, comparés aux montants en vigueur.'}
};
const pTag=(P,g)=>g.map(c=>`<a class="t2" href="#${P.base}-p-${P.PBY[c][1]}">${esc(P.PBY[c][2])}</a>`).join('');
const pM=(P,m,th)=>`<li><div class="tx">${esc(m.x)}</div><div class="tags">${th?`<a class="t2" href="#${P.base}-${m.t.id}"><b>${esc(m.t.t)}</b></a>`:''}${pTag(P,m.g)}<a class="src2" href="${esc(P.sUrl(m.s))}">${esc(P.sLab(m.s))}</a></div></li>`;
const copyBtn=(txt,lab)=>`<button class="btn" type="button" data-copy="${esc(txt)}">${lab}</button>`;
const pNav=(P,a)=>`<a class="back" href="#c-${P.cid}">← ${esc(P.back)}</a><div class="chips"><a class="chip" href="#${P.base}" aria-current="${a==='t'}">Thèmes</a><a class="chip" href="#${P.base}-profils" aria-current="${a==='p'}">Vous êtes…</a><a class="chip" href="#${P.base}-calcul" aria-current="${a==='c'}">Ce que ça change</a></div>`;
function vPrg(P){
  return `${pNav(P,'t')}<h2>${esc(P.title)}</h2><p class="lead">${esc(P.lead)}</p>
  <input class="srch" id="lq" data-prg="${P.base}" type="search" placeholder="${esc(P.ph)}" aria-label="Chercher une mesure" autocomplete="off"><div id="lres"></div>
  <div class="lgrid" id="lgrid" style="margin-top:14px">${P.T.map(t=>`<a href="#${P.base}-${t.id}"><span class="k">${esc(t.k)}</span><b>${esc(t.t)}</b><small>${esc(t.kc)}</small></a>`).join('')}</div>`;
}
function vPrgTheme(P,t){
  const ms=P.ALL.filter(m=>m.t===t);const chs=[...new Set(ms.map(m=>m.s))];
  return `${pNav(P,'')}<h2>${esc(t.t)}</h2><p class="note" style="font-size:18px"><b>${esc(t.k)}</b> ${esc(t.kc)}</p>
  <div class="pitch"><span>La réponse en 20 secondes</span>${esc(t.p)}</div><p>${copyBtn(t.t+' : '+t.p,'Copier la réponse')}</p>
  <h3>Les mesures</h3><ul class="ms">${ms.map(m=>pM(P,m)).join('')}</ul>
  <h3>Pour vérifier</h3><ul class="note">${chs.map(c=>`<li><a href="${esc(P.sUrl(c))}">${esc(P.sLab(c))} : ${esc(P.sName(c))}</a></li>`).join('')}</ul>`;
}
function vPrgProf(P,code){
  const chips=P.PROF.map(p=>`<a class="chip" href="#${P.base}-p-${p[1]}" aria-current="${p[0]===code}">${esc(p[2])}<i>${P.ALL.filter(m=>m.g.includes(p[0])).length}</i></a>`).join('');
  let body='<p class="lead">Choisissez la situation de la personne : on affiche les mesures qui la concernent directement.</p>';
  if(code){const ms=P.ALL.filter(m=>m.g.includes(code));body=`<p class="lead"><b>${ms.length} mesure${ms.length>1?'s':''}</b> concerne${ms.length>1?'nt':''} : ${esc(P.PBY[code][2].toLowerCase())}.</p>${P.PNOTE[code]?`<div class="panel">${esc(P.PNOTE[code])}</div>`:''}${P.T.filter(t=>ms.some(m=>m.t===t)).map(t=>`<h3>${esc(t.t)}</h3><ul class="ms">${ms.filter(m=>m.t===t).map(m=>pM(P,m)).join('')}</ul>`).join('')}`}
  return `${pNav(P,'p')}<h2>Vous êtes…</h2><div class="chips">${chips}</div>${body}`;
}
function vPrgCalc(P){
  const cur=st[P.key]||P.CALC[0].id;
  return `${pNav(P,'c')}<h2>Ce que ça change, en euros</h2><p class="lead">${esc(P.calcLead)}</p>
  <div class="calc"><div class="sits">${P.CALC.map(c=>`<button type="button" class="chip" style="justify-content:flex-start;border-radius:8px" data-sit="${c.id}" data-prg="${P.base}" aria-pressed="${c.id===cur}">${esc(c.l)}</button>`).join('')}</div><div class="res" id="res"></div></div>`;
}
function drawCalc(P){
  P=P||PRGS.lfi;const c=P.CALC.find(x=>x.id===st[P.key])||P.CALC[0];const box=document.getElementById('res');if(!box)return;
  const vk=P.base==='lfi'?c.id:P.base+':'+c.id;
  const v=c.inp?Math.max(0,Number(st.vals[vk]??c.def)||0):c.now;const to=c.to(v),g=to-v,mx=Math.max(v,to,1);
  const head=g>=.5?`<div class="gain">+${eur(g)}</div><div>par mois, soit <b>+${eur(g*12)}</b> par an</div>`
   :g<=-.5?`<div class="gain loss">−${eur(-g)}</div><div>par mois, soit <b>−${eur(-g*12)}</b> par an</div>`
   :`<div class="gain zero">Pas de hausse ici</div><div>${esc(c.zm||'Votre montant dépasse déjà ce plancher.')}</div>`;
  box.innerHTML=`${c.inp?`<label for="in-${c.id}">${esc(c.inp)}</label><input id="in-${c.id}" type="number" inputmode="decimal" min="0" step="10" value="${esc(v)}">`:''}
  ${head}
  <div class="bar"><div class="lb"><span>Aujourd'hui</span><b>${eur(v)}</b></div><div class="tr"><div class="fl" style="width:${(v/mx*100).toFixed(1)}%"></div></div></div>
  <div class="bar new"><div class="lb"><span>Avec ${esc(P.avec)}${c.approx?' *':''}</span><b>${eur(to)}</b></div><div class="tr"><div class="fl" style="width:${(to/mx*100).toFixed(1)}%"></div></div></div>
  <p class="note" style="margin-top:14px">Aujourd'hui : ${esc(c.ns)}.<br>Programme : ${c.approx?'* ':''}${esc(c.ts)} (<a href="${esc(P.sUrl(c.c))}">${esc(P.sLab(c.c))}</a>).</p>`;
  const i=box.querySelector('input');if(i)i.addEventListener('input',()=>{st.vals[vk]=i.value;save();const pos=i.selectionStart;drawCalc(P);const j=document.getElementById('in-'+c.id);if(j){j.focus();try{j.setSelectionRange(pos,pos)}catch(e){}}});
}
function prgRoute(h){
  for(const P of Object.values(PRGS)){const b=P.base;
    if(h===b)return vPrg(P);
    if(h===b+'-profils')return vPrgProf(P,null);
    if(h.startsWith(b+'-p-')){const p=P.PROF.find(x=>x[1]===h.slice(b.length+3));return vPrgProf(P,p?p[0]:null)}
    if(h===b+'-calcul')return vPrgCalc(P);
    if(h.startsWith(b+'-')&&P.TBY[h.slice(b.length+1)])return vPrgTheme(P,P.TBY[h.slice(b.length+1)]);
  }
  return null;
}

/* ---------- v7 : graphiques, fiches « En savoir plus », médias ---------- */
const pc1=v=>v>=9.95?String(Math.round(v)):(Math.round(v*10)/10).toString().replace('.',',');
function donut(rows,o){
  o=o||{};rows=rows.slice().sort((x,y)=>y[1]-x[1]);const tot=rows.reduce((s,r)=>s+r[1],0)||1,R=62,r0=36,c=70;let a=-Math.PI/2;
  const P=(ang,rad)=>(c+rad*Math.cos(ang)).toFixed(2)+' '+(c+rad*Math.sin(ang)).toFixed(2);
  const segs=rows.filter(r=>r[1]>0).map(r=>{const f=r[1]/tot,a1=a+f*2*Math.PI,lg=f>0.5?1:0;
    const d=f>0.9999?`M${c} ${c-R}A${R} ${R} 0 1 1 ${c-0.01} ${c-R}L${c-0.01} ${c-r0}A${r0} ${r0} 0 1 0 ${c} ${c-r0}Z`:`M${P(a,R)}A${R} ${R} 0 ${lg} 1 ${P(a1,R)}L${P(a1,r0)}A${r0} ${r0} 0 ${lg} 0 ${P(a,r0)}Z`;
    a=a1;return `<path d="${d}" fill="${r[2]}" stroke="#fff" stroke-width="2" stroke-linejoin="round"><title>${esc(r[0])} : ${pc1(100*f)} %</title></path>`}).join('');
  const leg=rows.map(r=>`<li><i style="background:${r[2]}"></i><span>${esc(r[0])}${r[3]?`<small>${esc(r[3])}</small>`:''}</span><b>${pc1(100*r[1]/tot)} %</b></li>`).join('');
  return `<figure class="pie">${o.title?`<h5>${esc(o.title)}</h5>`:''}<svg viewBox="0 0 140 140" width="140" height="140" role="img" aria-label="${esc(o.aria||o.title||'')}">${segs}</svg><ul class="leg">${leg}</ul>${o.cap?`<figcaption>${o.cap}</figcaption>`:''}</figure>`;
}
function stack(segs){const t=segs.reduce((s,x)=>s+x[1],0)||1;
  return `<div class="stk" role="img" aria-label="${esc(segs.map(s=>s[0]+' '+pc1(100*s[1]/t)+' %').join(', '))}">${segs.map(s=>`<i style="flex:${s[1]} 1 0;background:${s[2]}" title="${esc(s[0])} : ${pc1(100*s[1]/t)} %"></i>`).join('')}</div>`}
const legRow=()=>`<p class="legrow">${MBLOC.map(b=>`<span><i style="background:${b[1]}"></i>${esc(b[0])}</span>`).join('')}</p>`;

const FB=Object.fromEntries(FICHES.map(f=>[f.id,f]));
const fWho=w=>Array.isArray(w)?w[0]:w;
const fichesFor=(tid,cid)=>FICHES.filter(f=>f.themes.includes(tid)&&(!cid||f.who.some(w=>fWho(w)===cid))&&(!cid||!f.tw||!f.tw[tid]||f.tw[tid].includes(cid)));
function moreBtn(tid,cid,x){if(x&&x[2]==='x')return '';const fs=fichesFor(tid,cid);
  return fs.length?`<div class="row" style="margin-top:8px">${fs.map(f=>`<a class="savoir" href="#savoir-${f.id}">En savoir plus : ${esc(f.s||f.t)}</a>`).join('')}</div>`:''}
const hasPos=(f,w,cid)=>fWho(w)===cid&&(Array.isArray(w)&&w[2]?(ECO[w[2]]||[]).some(r=>r[0]===cid):!!(POS[f.theme][cid]&&POS[f.theme][cid][2]!=='x'));
const ailItems=(f,cid)=>{const k=f.carry&&f.carry[cid];if(!k)return [];
  return f.ailleurs.filter(a=>a[6]?a[6].includes(cid):(typeof k==='string'&&a[4]?a[4]===k:true))};
function triedH(tr){return `<div class="kid tried"><h3 style="margin-top:0">A-t-on déjà essayé ?</h3><p style="margin:0 0 6px"><b>${esc(tr.lead)}</b></p><ul class="list">${tr.items.map(it=>`<li><b>${esc(it[0])}</b><div>${esc(it[1])}</div><div class="sub">${it[2].map(x=>`<a href="${esc(x[1])}">${esc(x[0])}</a>`).join(' · ')}</div></li>`).join('')}</ul></div>`}
function ailHtml(c){const fs=FICHES.map(f=>({f,its:ailItems(f,c.id)})).filter(x=>x.its.length);
  const sp=SPECIAL[c.id];if(sp&&sp.tried)return `<h3>Ce que des politiques semblables ont donné ailleurs</h3>${triedH(sp.tried)}${fs.length?`<h4>Pour aller plus loin, les fiches</h4><ul class="list">${fs.map(({f})=>`<li><a href="#savoir-${f.id}"><b>${esc(f.t)}</b></a></li>`).join('')}</ul>`:''}`;
  return `<h3>Ce que des politiques semblables ont donné ailleurs</h3><p class="note">Seulement pour les mesures que ${c.f?'cette candidate':'ce candidat'} veut mener.</p>${fs.length?`<ul class="list">${fs.map(({f,its})=>`<li><a href="#savoir-${f.id}"><b>${esc(f.t)}</b></a>${its.slice(0,2).map(a=>`<div class="sub"><b>${esc(a[0])}</b> : ${esc(a[1])}</div>`).join('')}<div class="sub"><a href="#savoir-${f.id}">Toute la fiche →</a></div></li>`).join('')}</ul>`:`<p class="note">Pas encore de fiche pour les mesures de cette candidature.</p>`}`}
function specialH(sp){const cols=sp.gapCols||['',''];
  return `<section class="special"><h3>${esc(sp.t)}</h3><p class="lead">${esc(sp.lead)}</p><div class="eco3">${sp.blocks.map(b=>`<div class="panel"><b>${esc(b[0])}</b><p style="margin:6px 0 0">${esc(b[1])}</p></div>`).join('')}</div>
  ${sp.gap?`<h3>${esc(sp.gapT)}</h3><div class="gap">${sp.gap.map(r=>`<div class="gr"><b>${esc(r[0])}</b><div class="gc"><small>${esc(cols[0])}</small>${esc(r[1])}</div><div class="gc"><small>${esc(cols[1])}</small>${esc(r[2])}</div></div>`).join('')}</div>${sp.gapNote?`<p class="note">${esc(sp.gapNote)}</p>`:''}`:''}
  ${sp.src?`<p class="note">Sources : ${sp.src.map(x=>`<a href="${esc(x[1])}">${esc(x[0])}</a>`).join(' · ')}</p>`:''}</section>`}
const casierBox=()=>`<div class="panel"><p style="margin:0 0 10px">Ce site ne publie pas de liste de condamnations. Pour savoir si une personnalité politique a été condamnée par un tribunal, consultez la base citoyenne casier-politique.fr, qui n'est pas liée à notre collectif.</p><a class="btn k" href="${SRC.casier}">Voir les condamnations sur casier-politique.fr →</a></div>`;
function probH(c){return casierBox()}
function rowsAll(f){
  const cm=Object.fromEntries((f.cmp||[]).map(r=>[r[0],r])),wt={};
  if(!f.cmp)f.who.forEach(w=>{const cid=fWho(w);if(!CB[cid])return;
    if(Array.isArray(w)&&w[2]){const r=(ECO[w[2]]||[]).find(r=>r[0]===cid);if(r)wt[cid]=[r[1],pill('g',w[2]==='relance'?'Relance':'Économies')];return}
    const x=POS[f.theme][cid];if(x&&x[2]!=='x')wt[cid]=[x[0],x[2]==='n'?'':pill(x[2],lvl(x[2],f.theme))]});
  return ORD.map(c=>{const cid=c.id,p=POS[f.theme][cid],pr='';let body,pl='',none=0;
    if(cm[cid]){pl=(!f.noPill&&p&&p[2]!=='x'&&p[2]!=='n')?pill(p[2],lvl(p[2],f.theme)):'';body=`<div><b>${esc(cm[cid][1])}</b></div>${cm[cid][2]?`<p style="margin:4px 0 0">${esc(cm[cid][2])}</p>`:''}`}
    else if(wt[cid]){body=`<div>${esc(wt[cid][0])}</div>`;pl=wt[cid][1]}
    else{none=1;body=`<span class="nm">${esc(p&&p[2]!=='x'?(f.none||'Aucune mesure relevée sur ce sujet'):'Pas encore vérifié')}</span>`}
    if(none&&!pr)return `<li class="crow none" style="--pc:${c.col}"><a href="#c-${cid}"><b>${esc(c.nom)}</b></a> · ${body}</li>`;
    return `<li class="crow${none?' none':''}" style="--pc:${c.col}"><div class="row" style="justify-content:space-between"><a href="#c-${cid}"><b>${esc(c.nom)}</b></a>${pl}</div>${body}${pr}</li>`}).join('')}
function vFiche(f){
  const srcs=l=>l&&l.length?`<p class="note">Sources : ${l.map(s=>`<a href="${esc(s[1])}">${esc(s[0])}</a>`).join(' · ')}</p>`:'';
  const cmp=`<h3>${esc(f.cmpT||(f.cmp?'Qui propose quoi : des référendums très différents':'Qui propose quoi'))}</h3><p class="note">Toutes les candidatures, dans l'ordre choisi sur la page d'accueil (tirage au sort par défaut). « Pas encore vérifié » veut dire que nous n'avons pas encore cherché, pas qu'il n'y a rien.</p>${f.prob?casierBox():''}<div class="${st.col?'':'nocol'}"><ul class="list">${rowsAll(f)}</ul></div>${srcs(f.cmpSrc)}${f.cmpNote?`<div class="panel"><b>Ce qui fait la différence.</b> ${esc(f.cmpNote)}</div>`:''}`;
  const item=a=>`<li><b>${esc(a[0])}</b>${a[5]?`<div><span class="near">${esc(a[5])}</span></div>`:''}<div>${esc(a[1])}</div><div class="sub"><a href="${esc(a[3])}">${esc(a[2])}</a></div></li>`;
  let ail;
  if(f.kl){const ks=[...new Set(f.ailleurs.map(a=>a[4]))];ail=ks.map(k=>`${f.kl[k]?`<h4>${esc(f.kl[k])}</h4>`:''}<ul class="list">${f.ailleurs.filter(a=>a[4]===k).map(item).join('')}</ul>`).join('')}
  else ail=`<ul class="list">${f.ailleurs.map(item).join('')}</ul>`;
  const ctxH=f.ctx?`<h3>Comprendre le sujet</h3>${f.ctx.map(p=>Array.isArray(p)?`<h4>${esc(p[0])}</h4><p>${esc(p[1])}</p>`:`<p>${esc(p)}</p>`).join('')}${srcs(f.ctxSrc)}`:'';
  const gloH=f.glo?`<div class="panel glo"><b>Les mots à connaître</b><dl>${f.glo.map(g=>`<dt>${esc(g[0])}</dt><dd>${esc(g[1])}</dd>`).join('')}</dl></div>`:'';
  const ecoT=(!f.ecoT||f.ecoT==='Pour aller plus loin')?'Le débat':f.ecoT;
  return `<a class="back" href="#comprendre">← Toutes les fiches</a>
  <h2>${esc(f.t)}</h2>
  <div class="kid"><h3>En bref</h3><ul>${f.kid.map(k=>`<li>${esc(k)}</li>`).join('')}</ul>${srcs(f.kidSrc)}</div>
  ${ctxH}${gloH}
  <h3>${esc(ecoT)}</h3><div class="eco3">${f.eco.map(e=>`<div class="panel"><b>${esc(e[0])}</b><p style="margin:6px 0 0">${esc(e[1])}</p></div>`).join('')}</div>${srcs(f.ecoSrc)}
  <h3>${esc(f.ailT||'Ce que ça a donné ailleurs')}</h3>${ail}
  ${cmp}
  <p class="note">Chaque fiche suit les règles du site : des études de toutes orientations, la critique à côté du résultat, une source pour chaque chiffre.</p>
  <p><a class="btn" href="#comparer-${f.theme}">Voir tout le thème dans le comparateur →</a></p>`;
}
function vDemo(){
  const P=DEMOP,srcs=l=>l&&l.length?`<p class="note">Sources : ${l.map(q=>`<a href="${esc(q[1])}">${esc(q[0])}</a>`).join(' · ')}</p>`:'';
  const gauge=l=>`<span class="thermo big t-${l}"><span class="tg" aria-hidden="true"><s></s><s></s><s></s></span><b>${esc(DEMO_LAB[l])}</b></span>`;
  const leg=`<div class="dleg ${st.col?'':'nocol'}">${['v','o','r','x'].map(l=>`<div class="panel">${gauge(l)}<p>${esc(DEMO_DEF[l])}</p></div>`).join('')}</div>`;
  const sec=P.sec.map(([t,ps,q])=>`<h3>${esc(t)}</h3>${ps.map(x=>`<p>${esc(x)}</p>`).join('')}${srcs(q)}`).join('');
  const lev=`<h3>Les leviers qui renforcent le pouvoir du gouvernement</h3><div class="lev">${P.lev.map(([t,x,q])=>`<div class="panel"><b>${esc(t)}</b><p>${esc(x)}</p>${q.length?`<p class="note" style="margin-top:6px">${q.map(z=>`<a href="${esc(z[1])}">${esc(z[0])}</a>`).join(' · ')}</p>`:''}</div>`).join('')}</div>`;
  const mx=Math.max(...P.b493.map(r=>r[1])),tot=P.b493.slice(1).reduce((n,r)=>n+r[1],0);
  const bars=`<h3>Ce qu'en ont fait les gouvernements, et Emmanuel Macron</h3><p>${esc(P.mac[0])}</p><h4>Le 49.3 : le record de Michel Rocard, et les Premiers ministres d'Emmanuel Macron</h4>${P.b493.map(([l,v])=>hbar(l,v,mx,v+' fois','')).join('')}<p class="note">Sous Emmanuel Macron, depuis 2017 : ${tot} fois au total (notre décompte ; Jean Castex et Gabriel Attal n'y ont pas eu recours).</p>${srcs(P.b493Src)}${P.mac.slice(1).map(x=>`<p>${esc(x)}</p>`).join('')}${srcs(P.macSrc)}`;
  const meth=`<h3>Comment nous construisons ce thermomètre</h3><ul class="list">${P.meth.map(m=>`<li>${esc(m)}</li>`).join('')}</ul>${srcs(P.methSrc)}`;
  const rows=`<h3>Ce qui fait basculer chaque candidature</h3><p class="note">Toutes les candidatures, dans l'ordre choisi sur la page d'accueil (tirage au sort par défaut).</p><div class="${st.col?'':'nocol'}"><ul class="list">${ORD.map(c=>{const d=demoOf(c);return `<li class="crow" style="--pc:${c.col}"><div class="row" style="justify-content:space-between"><a href="#c-${c.id}"><b>${esc(c.nom)}</b></a>${thermo(c)}</div><p style="margin:4px 0 0">${esc(d.why)}</p>${d.u&&d.u.length?`<div class="sub">${d.u.map(q=>`<a href="${esc(q[1])}">${esc(q[0])}</a>`).join(' · ')}</div>`:''}</li>`}).join('')}</ul></div>`;
  const oi=id=>ORD.findIndex(c=>c.id===id);
  const who=`<h3>Qui propose de supprimer, de limiter ou d'utiliser davantage ces leviers</h3><p class="note">Mesures relevées dans les programmes ; candidatures dans l'ordre de la page d'accueil.</p><ul class="list wlev">${P.who.map(([t,xs,n])=>`<li><b>${esc(t)}</b><div>${xs.slice().sort((a,b)=>oi(a[0])-oi(b[0])).map(([id,x])=>`<a href="#c-${id}">${esc(CB[id].nom)}</a> : ${esc(x)}`).join(' ; ')}.</div>${n?`<div class="sub">${esc(n)}</div>`:''}</li>`).join('')}</ul>${srcs(P.whoSrc)}`;
  return `<a class="back" href="#comprendre">← Comprendre</a>
  <h2>Le thermomètre démocratique</h2><p class="lead">La Ve République donne beaucoup de pouvoir au président et au gouvernement. Cette page explique d'où vient la Constitution de 1958, quels outils permettent de décider vite, parfois sans vote des député·es, comment ils ont été utilisés, et comment nous classons chaque programme avec la même règle.</p>
  ${leg}
  <div class="kid"><h3>En bref</h3><ul>${P.kid.map(k=>`<li>${esc(k)}</li>`).join('')}</ul>${srcs(P.kidSrc)}</div>
  ${sec}${lev}${bars}${meth}${rows}${who}
  <p class="note">Une erreur, un oubli ? Signalez-le : on corrige et on date la correction. <a href="#methode">Toute la méthode du site</a></p>`;
}
function vTh(k){
  const T=TH[k],srcs=l=>l&&l.length?`<p class="note">Sources : ${l.map(q=>`<a href="${esc(q[1])}">${esc(q[0])}</a>`).join(' · ')}</p>`:'';
  const gauge=l=>`<span class="thermo big">${cgauge(l)}<b>${esc(CLIM_LAB[l])}</b></span>`;
  const leg=`<div class="dleg ${st.col?'':'nocol'}">${['-3','-2','-1','0','1','2','3'].map(l=>`<div class="panel">${gauge(l)}<p>${esc(TH_DEF[l])}</p></div>`).join('')}</div>`;
  const ev=ORD.filter(c=>T.d[c.id]),nev=ORD.filter(c=>!T.d[c.id]);
  const rows=`<h3>Candidature par candidature</h3><p class="note">${thEvTxt()} Ordre choisi sur la page d'accueil.</p><div class="${st.col?'':'nocol'}"><ul class="list">${ev.map(c=>{const d=thOf(k,c);return `<li class="crow" style="--pc:${c.col}"><div class="row" style="justify-content:space-between"><a href="#c-${c.id}"><b>${esc(c.nom)}</b></a>${thermoT(k,c)}</div>${d.d?`<p class="note" style="margin:4px 0 0">${thTot(k,d)}</p>${thDom(k,d.d)}`:''}${d.why?`<p style="margin:4px 0 0">${esc(d.why)}</p>`:''}${d.sec?`<p class="secu"><b>Qui paie ?</b> ${esc(d.sec)}</p>`:''}${d.u&&d.u.length?`<div class="sub">Sources : ${d.u.map(q=>`<a href="${esc(q[1])}">${esc(q[0])}</a>`).join(' · ')}</div>`:''}</li>`}).join('')}</ul></div>${nev.length?`<p class="note">Pas encore évaluées : ${nev.map(c=>`<a href="#c-${c.id}">${esc(c.nom)}</a>`).join(', ')}.</p>`:''}`;
  const kid=k==='clim'?`<div class="kid"><h3>En bref</h3><ul>${CLIMP.kid.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${srcs(CLIMP.kidSrc)}</div>`:'';
  const others=TH_ORDER.filter(x=>x!==k).map(x=>`<a href="#${TH[x].route}">${esc(TH[x].lab)}</a>`).join(' · ');
  return `<a class="back" href="#comprendre">← Comprendre</a>
  <h2>${esc(T.titre)}</h2><p class="lead">${esc(T.intro)}</p>
  ${leg}${kid}
  <h3>La règle, la même pour tous</h3><ul class="list">${T.dom.map(([,t,h,w])=>`<li><b>${esc(t)}</b>${w>1?' (compte double)':''} : ${esc(h)}</li>`).join('')}</ul>
  <ul class="list">${T.meth.map(m=>`<li>${esc(m)}</li>`).join('')}</ul>${k==='clim'?srcs(CLIMP.methSrc):''}
  ${rows}
  <p class="note">Les autres thermomètres : ${others} · <a href="#democratie">Démocratie</a> · <a href="#devise">La devise</a></p>
  <p class="note">Une erreur, un oubli ? Écrivez-nous : nous corrigeons et datons la correction. <a href="#methode">Toute la méthode du site</a></p>`;
}
const vClim=()=>vTh('clim');
function vDev(){
  const DVG=typeof DEV_VAGUE!=='undefined'?DEV_VAGUE:{};const ev=ORD.filter(c=>DEV[c.id]),vg=ORD.filter(c=>!DEV[c.id]&&DVG[c.id]),nev=ORD.filter(c=>!DEV[c.id]&&!DVG[c.id]);
  const demo={id:'_demo'};DEV._demo={l:{pub:[1],consc:[1],soi:[0]},e:{droits:[1],fh:[1],rev:[1]},f:{prot:[-1],accueil:[-1],asso:[0]}};
  const ex=`<div class="panel cocex">${cocSvg(demo,120)}<div><p><b>Comment la lire.</b> Trois anneaux, aux couleurs du drapeau : au centre en bleu la liberté, au milieu en blanc l'égalité, à l'extérieur en rouge la fraternité.</p><p>Chaque anneau se remplit dans le sens des aiguilles d'une montre, d'un tiers par domaine où le programme avance. Un recul se marque en gris foncé, dans l'autre sens.</p><p class="note">Dans cet exemple : liberté +2, égalité +3, fraternité −2.</p></div></div>`;delete DEV._demo;
  const rules=['l','e','f'].map(w=>`<h4 class="devh"><i class="k-${w}"></i>${esc(DEV_W[w][0])}</h4><p>${esc(DEV_RULE[w])}</p><ul class="list">${DEV_SUB[w].map(([,t,h])=>`<li><b>${esc(t)}</b> : ${esc(h)}</li>`).join('')}</ul>`).join('');
  const rows=`<h3>Candidature par candidature</h3><p class="note">${thEvTxt()}</p><ul class="list">${ev.map(c=>{const z=DEV[c.id];return `<li class="crow" style="--pc:${c.col}"><div class="row" style="justify-content:space-between;align-items:center"><a href="#c-${c.id}"><b>${esc(c.nom)}</b></a>${cocWrap(c,48)}</div>${['l','e','f'].map(w=>`<div class="sub"><b>${esc(DEV_W[w][0])} ${sgnF(devS(c,w))}</b> : ${DEV_SUB[w].map(([s,t])=>{const v=z[w][s]||[0,''];return `${esc(t.toLowerCase())} ${sgnF(v[0])}${v[0]?' ('+esc(v[1])+')':''}`}).join(' ; ')}</div>`).join('')}${z.why?`<p style="margin:4px 0 0">${esc(z.why)}</p>`:''}</li>`}).join('')}</ul>${vg.length?`<p class="note">Trop vague pour l'instant : ${vg.map(c=>`<a href="#c-${c.id}">${esc(c.nom)}</a> (${esc(DVG[c.id])})`).join(' ; ')}</p>`:''}${nev.length?`<p class="note">Pas encore évaluées : ${nev.map(c=>`<a href="#c-${c.id}">${esc(c.nom)}</a>`).join(', ')}.</p>`:''}`;
  return `<a class="back" href="#comprendre">← Comprendre</a>
  <h2>Liberté, égalité, fraternité : la devise dans les programmes</h2><p class="lead">La devise de la République est écrite à l'article 2 de la Constitution. Pour chaque programme, une cocarde montre ce qu'il fait pour chacun des trois mots.</p>
  ${ex}
  <h3>La règle, la même pour tous</h3><p>Trois domaines par mot. Dans chacun : +1 si le programme avance, −1 s'il recule, 0 s'il ne dit rien ou si les deux s'équilibrent. Chaque mot a donc une note de −3 à +3. Une mesure ne compte qu'une fois, dans le domaine qui lui correspond le mieux.</p>${rules}
  <p class="note">C'est une grille éditoriale, publiée pour être discutée. Seuls comptent les documents publiés par la candidature ou son parti. Version 1, 23 décembre 2026.</p>
  ${rows}
  <p class="note">Une erreur, un oubli ? Écrivez-nous : nous corrigeons et datons la correction. <a href="#methode">Toute la méthode du site</a></p>`;
}
function jHtml(){return `<h3>Journal des corrections</h3><ul class="list">
  <li>23 déc. 2026 : mise en ligne. Les règles décrites dans la Méthode sont la version 1 ; toute modification d'une règle ou d'une fiche sera datée et expliquée ici.</li></ul>`}
function vAbout(){return vAbout0()+vMethod().replace('<h2>Méthode</h2>','<h2 id="methode" style="margin-top:40px;scroll-margin-top:70px">Méthode</h2>')+jHtml()}


/* ---------- Navigation : adresses « # » dans l'aperçu, vraies adresses sur le site publié ---------- */
const PATHMODE=document.documentElement.dataset.routing==='path';
const slugOf=x=>norm(x).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const CSLUG=Object.fromEntries(CANDS.map(c=>[slugOf(c.nom),c.id]));
const h2p=h=>{h=h||'accueil';let a='';const k=h.indexOf('#');if(k>=0){a=h.slice(k);h=h.slice(0,k)}
  if(h==='accueil')return '/'+a;
  if(h==='candidats')return '/candidats/'+a;
  if(h==='methode')return '/a-propos/#methode';
  if(h.startsWith('c-')&&CB[h.slice(2)])return '/candidat/'+slugOf(CB[h.slice(2)].nom)+'/'+a;
  if(h==='comparer')return '/comparateur/';
  if(h.startsWith('comparer-'))return '/theme/'+h.slice(9)+'/';
  if(h.startsWith('savoir-'))return '/comprendre/'+h.slice(7)+'/';
  if(h==='apropos')return '/a-propos/'+a;
  {const P=Object.values(PRGS).find(P=>h===P.base||h.startsWith(P.base+'-'));if(P&&CB[P.cid]){const r=h.slice(P.base.length+1);return '/programme/'+slugOf(CB[P.cid].nom)+'/'+(r?r+'/':'')+a}}
  return '/'+h+'/'+a};
const p2h=p=>{const q=decodeURIComponent(p).replace(/^\/+|\/+$/g,'').split('/');
  if(!q[0]||q[0]==='index.html')return 'accueil';
  if(q[0]==='candidat'&&CSLUG[q[1]])return 'c-'+CSLUG[q[1]];
  if(q[0]==='theme'&&q[1])return 'comparer-'+q[1];
  if(q[0]==='comparateur')return 'comparer';
  if(q[0]==='comprendre'&&q[1])return 'savoir-'+q[1];
  if(q[0]==='a-propos')return 'apropos';
  if(q[0]==='programme'&&CSLUG[q[1]]){const P=Object.values(PRGS).find(P=>P.cid===CSLUG[q[1]]);if(P)return P.base+(q[2]?'-'+q[2]:'')}
  return q[0]};
const curH=()=>PATHMODE?p2h(location.pathname):(decodeURIComponent(location.hash.slice(1))||'accueil');
const fixLinks=root=>{if(!PATHMODE||!root)return;root.querySelectorAll('a[href^="#"]').forEach(a=>{const h=a.getAttribute('href').slice(1);if(h)a.setAttribute('href',h2p(h))})};
function go(h){if(PATHMODE){history.pushState(null,'',h2p(h));route();window.scrollTo(0,0)}else location.hash=h}
const cut=(x,n)=>{x=String(x||'').replace(/\s+/g,' ').trim();return x.length>n?x.slice(0,n-1).replace(/\s+\S*$/,'')+'…':x};
const META={accueil:["Présidentielle 2027 : comparer les programmes des candidats","Programmes, votes à l'Assemblée, budgets et sondages : toutes les candidatures à la présidentielle 2027, comparées avec les mêmes règles et une source pour chaque fait."],
 candidats:["Les candidatures à la présidentielle 2027 : fiches et programmes","Programmes, votes à l'Assemblée, budgets et sondages : toutes les candidatures à la présidentielle 2027, comparées avec les mêmes règles et une source pour chaque fait."],
 effets:["Présidentielle 2027 : ce que les programmes changent pour vous","Salaire, retraite, impôts, aides : ce que chaque programme de la présidentielle 2027 changerait selon votre situation, avec les sources."],
 barometre:["Promesses et votes : les candidats à la présidentielle 2027 tiennent-ils parole ?","Chaque promesse écrite confrontée aux votes de son camp à l'Assemblée nationale, avec la même règle pour tous."],
 alignement:["Qui vote avec le gouvernement ? Les groupes de l'Assemblée face à la politique en cours","Part des projets de loi du gouvernement votés par chaque groupe parlementaire depuis 2024."],
 comparer:["Comparateur des programmes de la présidentielle 2027, thème par thème","35 thèmes, de la retraite au climat : les propositions de chaque candidature côte à côte, avec les votes et les sources."],
 medias:["Présidentielle 2027 : le temps de parole des partis dans les médias","Temps de parole des partis relevé par l'Arcom en 2026, et qui possède quels médias."],
 comprendre:["Comprendre la présidentielle 2027 : fiches et explications","Smic, retraites, dette, impôt sur la fortune, institutions : les sujets du débat expliqués simplement, avec les études."],
 democratie:["Le thermomètre démocratique des candidats à la présidentielle 2027","La Ve République, ses leviers de pouvoir, et chaque programme classé avec la même règle."],
 'thermometre-climat':["Climat : les programmes de la présidentielle 2027 notés avec la même grille","Transports, agriculture, eau, logements, énergie : chaque programme noté de trois traits rouges à trois traits verts, avec le détail et les sources."],
 'thermometre-sante':["Santé : les programmes de la présidentielle 2027 notés avec la même grille","Hôpital, déserts médicaux, remboursements, santé mentale : ce que chaque programme change, noté avec la même règle, avec les sources."],
 'thermometre-pouvoir-achat':["Pouvoir d'achat : ce que les programmes de la présidentielle 2027 changent en euros","Smic, salaire médian, retraite modeste, famille : ce que chaque programme change pour quatre foyers types, avec la même règle et les sources."],
 'thermometre-services-publics':["Services publics : les programmes de la présidentielle 2027 notés avec la même grille","Postes, moyens, présence près de chez soi, privatisations : ce que chaque programme fait des services publics, avec les sources."],
 devise:["Liberté, égalité, fraternité : la devise dans les programmes de la présidentielle 2027","Une cocarde par programme : ce que chaque candidature fait pour la liberté, l'égalité et la fraternité, avec la même règle et les sources."],
 apropos:["Qui fait ce site, méthode et sources","Comparateur citoyen indépendant : qui le fait, comment, avec quelles règles et quelles sources."],
 'mentions-legales':["Mentions légales","Éditrice, hébergeur, données personnelles, sondages et licence du comparateur."]};
function setMeta(h){if(!PATHMODE)return;let t,d;
  if(h.startsWith('c-')&&CB[h.slice(2)]){const c=CB[h.slice(2)];t=`${c.nom} 2027 : programme, propositions et votes`;d=`${c.nom} (${c.parti}), présidentielle 2027 : programme thème par thème, votes de son camp à l'Assemblée, budget, thermomètres santé, pouvoir d'achat, services publics, climat et démocratie, devise. Une source pour chaque fait.`}
  else if(h.startsWith('comparer-')){const th=THEMES.find(x=>x.id===h.slice(9));if(th){t=`${th.t} : les propositions des candidats 2027`;d=`${th.t} : les propositions de chaque candidature à la présidentielle 2027, comparées avec les mêmes règles, avec les votes à l'Assemblée et les sources.`}}
  else if(h.startsWith('savoir-')&&FB[h.slice(7)]){const f=FB[h.slice(7)];t=`${f.t} (présidentielle 2027)`;d=f.kid&&f.kid[0]}
  else if(META[h]){[t,d]=META[h]}
  else{const P=Object.values(PRGS).find(P=>h===P.base||h.startsWith(P.base+'-'));if(P&&CB[P.cid]){const nom=CB[P.cid].nom,r=h.slice(P.base.length+1),h2=(main.querySelector('h2')||{}).textContent||'';
    if(!r){t=`Programme de ${nom} 2027 : toutes les mesures clés`;d=`Les ${P.ALL.length} mesures clés du programme de ${nom}, thème par thème, selon votre situation et en euros, chacune reliée à sa source.`}
    else if(r==='profils'){t=`Programme de ${nom} : ce qui change selon votre situation`;d=`Salarié, retraité, étudiant, agriculteur… les mesures du programme de ${nom} qui vous concernent, chacune reliée à sa source.`}
    else if(r==='calcul'){t=`Programme de ${nom} : ce que ça change en euros pour vous`;d=`Calculez ce que les principales mesures du programme de ${nom} changeraient pour vous, avec les hypothèses et les sources.`}
    else if(r.startsWith('p-')){const g=Object.values(P.PBY).find(v=>v[1]===r.slice(2));const lab=g?g[2]:h2;t=`${lab} : ce que le programme de ${nom} change pour vous`;d=`Les mesures du programme de ${nom} qui concernent la catégorie « ${lab} », chacune reliée à sa source.`}
    else{t=`${h2} : le programme de ${nom} en détail`;d=`Les mesures du programme de ${nom} sur le thème « ${h2} », avec les personnes concernées et la source de chacune.`}}}
  document.title=t?(t.length<52?`${t} | ${SITE.nom}`:t):SITE.nom;
  const setM=(sel,attr,val)=>{let m=document.head.querySelector(sel);if(!m){m=document.createElement('meta');const [k,v]=attr;m.setAttribute(k,v);document.head.appendChild(m)}m.setAttribute('content',val)};
  const desc=cut(d||META.candidats[1],158);
  setM('meta[name="description"]',['name','description'],desc);setM('meta[property="og:title"]',['property','og:title'],t||SITE.nom);setM('meta[property="og:description"]',['property','og:description'],desc);
  {const b=(SITE.url||location.origin).replace(/\/$/,''),img=b+'/og.png';
   [['og:type','website'],['og:site_name','Comparateur de programmes 2027'],['og:locale','fr_FR'],['og:url',b+h2p(h).replace(/#.*$/,'')],['og:image',img],['og:image:width','1200'],['og:image:height','630'],['og:image:alt','Comparateur de programmes 2027 : toutes les candidatures, les mêmes règles, une source pour chaque information']].forEach(([k,v])=>setM(`meta[property="${k}"]`,['property',k],v));
   [['twitter:card','summary_large_image'],['twitter:image',img]].forEach(([k,v])=>setM(`meta[name="${k}"]`,['name',k],v))}
  {let j=document.getElementById('ld');if(!j){j=document.createElement('script');j.type='application/ld+json';j.id='ld';document.head.appendChild(j)}
   const base=(SITE.url||location.origin).replace(/\/$/,''),url=base+h2p(h).replace(/#.*$/,'');
   const g=[{"@type":"WebSite","@id":base+"/#site","name":SITE.nom,"url":base+"/","inLanguage":"fr-FR"},{"@type":"WebPage","url":url,"name":document.title,"description":desc,"inLanguage":"fr-FR","isPartOf":{"@id":base+"/#site"},"dateModified":"2026-12-26"}];
   if(h.startsWith('c-')&&CB[h.slice(2)]){const c=CB[h.slice(2)];g[1].about={"@type":"Person","name":c.nom,"memberOf":{"@type":"Organization","name":c.parti}};g.push({"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Candidats","item":base+"/candidats/"},{"@type":"ListItem","position":2,"name":c.nom,"item":url}]})}
   j.textContent=JSON.stringify({"@context":"https://schema.org","@graph":g})}
  let l=document.head.querySelector('link[rel="canonical"]');if(SITE.url){if(!l){l=document.createElement('link');l.rel='canonical';document.head.appendChild(l)}l.href=SITE.url.replace(/\/$/,'')+h2p(h).replace(/#.*$/,'')}}
const tabs=[...document.querySelectorAll('#tabs a')];
const BB=document.getElementById('bbar');if(BB)BB.innerHTML=BBAR.map(([h,ic,l])=>`<a href="#${h}" data-t="${h}">${ICO[ic]}<span>${l}</span></a>`).join('');
const MENU=document.getElementById('menu'),MENUP=document.getElementById('menuP');
if(MENUP){const g=(t,l)=>`<span class="mg">${esc(t)}</span>`+l.map(([h,x])=>`<a href="#${h}" data-m="${h}">${esc(x)}</a>`).join('');
  MENUP.innerHTML=g('Rubriques',tabs.map(a=>[a.dataset.t,a.textContent]))+g('Thermomètres',[['devise','La devise : liberté, égalité, fraternité'],...TH_ORDER.map(k=>[TH[k].route,TH[k].lab]),['democratie','Démocratie']])+g('Le site',[['methode','Méthode'],['mentions-legales','Mentions légales']]);
  document.addEventListener('click',e=>{if(MENU.open&&!MENU.contains(e.target))MENU.open=false});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&MENU.open){MENU.open=false;MENU.querySelector('summary').focus()}});}
function route(){
  const h=curH();let tab='candidats',html;
  if(h.startsWith('c-')&&CB[h.slice(2)])html=vCand(CB[h.slice(2)])+cnavHtml(CB[h.slice(2)]);
  else if(h==='comparer'||h.startsWith('comparer-')){tab='comparer';html=vComp(h.slice(9))}
  else if(h==='effets'){tab='effets';html=vCalc()}
  else if(h==='barometre'){tab='barometre';html=vBaro()}
  else if(h==='alignement'){tab='alignement';html=vAlign()}
  else if(h==='medias'){tab='medias';html=vMedia()}
  else if(h==='methode'){tab='apropos';html=vAbout()}
  else if(h.startsWith('savoir-')&&FB[h.slice(7)]){tab='comprendre';html=vFiche(FB[h.slice(7)])}
  else if(h==='democratie'){tab='comprendre';html=vDemo()}
  else if(TH_ORDER.some(k=>TH[k].route===h)){tab='comprendre';html=vTh(TH_ORDER.find(k=>TH[k].route===h))}
  else if(h==='devise'){tab='comprendre';html=vDev()}
  else if(h==='comprendre'){tab='comprendre';html=vLearn()}
  else if(h==='apropos'){tab='apropos';html=vAbout()}
  else if(h==='mentions-legales'){tab='apropos';html=vLegal()}
  else if(h==='candidats'){tab='candidats';html=vHome()}
  else if((html=prgRoute(h))!==null){}
  else{tab='accueil';html=vAccueil()}
  main.innerHTML=html.replace(/« /g,'«\u00a0').replace(/ »/g,'\u00a0»');fixLinks(main);setMeta(h);
  tabs.forEach(a=>a.setAttribute('aria-current',a.dataset.t===tab?'page':'false'));
  if(BB)BB.querySelectorAll('a').forEach(a=>a.setAttribute('aria-current',a.dataset.t===tab||(a.dataset.t==='comprendre'&&tab==='comprendre')?'page':'false'));
  if(MENU){MENU.open=false;MENUP.querySelectorAll('a').forEach(a=>a.setAttribute('aria-current',a.dataset.m===h||(h==='accueil'&&a.dataset.m==='accueil')?'page':'false'))}
  const at=tabs.find(a=>a.dataset.t===tab);if(at){const w=at.parentElement,x=at.offsetLeft-w.offsetLeft;if(x<w.scrollLeft||x+at.offsetWidth>w.scrollLeft+w.clientWidth)w.scrollLeft=x-12}
  {const PC=Object.values(PRGS).find(p=>h===p.base+'-calcul');if(PC){drawCalc(PC);fixLinks(main)}}
}

const toAnchor=()=>{const m=location.hash==='#methode'&&document.getElementById('methode');if(m)m.scrollIntoView();return !!m};
if(PATHMODE){
  if(location.hash.length>1&&location.hash!=='#methode')history.replaceState(null,'',h2p(decodeURIComponent(location.hash.slice(1))));
  fixLinks(document.getElementById('tabs'));fixLinks(document.querySelector('footer'));fixLinks(BB);fixLinks(document.querySelector('header'));if(MENUP)fixLinks(MENUP);
  window.addEventListener('popstate',()=>{route();if(!toAnchor())window.scrollTo(0,0)});
  document.addEventListener('click',e=>{const a=e.target.closest('a[href^="/"]');if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target)return;
    const u=new URL(a.href,location.href);if(u.origin!==location.origin)return;e.preventDefault();if(u.pathname===location.pathname&&u.hash){history.pushState(null,'',u.pathname+u.hash);toAnchor();return}
    history.pushState(null,'',u.pathname+u.hash);route();if(!toAnchor())window.scrollTo(0,0)});
}else window.addEventListener('hashchange',()=>{route();if(!toAnchor())window.scrollTo(0,0)});
main.addEventListener('change',e=>{
  if(e.target.id==='srt'){st.sort=e.target.value;save();route()}
  if(e.target.id==='hide'){st.hide=e.target.checked;save();route()}
  if(e.target.id==='col'){st.col=e.target.checked;save();route()}
  if(e.target.id==='thm'){go('comparer-'+e.target.value)}
  if(e.target.dataset&&e.target.dataset.case){const id=e.target.dataset.case,cur=casesSel();st.cases=e.target.checked?[...cur.filter(x=>x!==id),id]:cur.filter(x=>x!==id);save();pvUpd();return}
  if(e.target.id==='csort'){st.csort=e.target.value;save();if(document.getElementById('calcres')){pvUpd();return}route()}
});
main.addEventListener('input',e=>{
  if(e.target.id==='hq'){const o=document.getElementById('hres'),q=e.target.value.trim();o.innerHTML=q.length<2?'':hSearch(q);fixLinks(o);return}
  if(e.target.id!=='lq')return;const P=PRGS[e.target.dataset.prg]||PRGS.lfi;const q=e.target.value.trim(),out=document.getElementById('lres'),gr=document.getElementById('lgrid');
  if(q.length<2){out.innerHTML='';gr.style.display='';return}
  const n=norm(q).split(/\s+/).filter(Boolean);const r=P.ALL.filter(m=>{const s=norm(m.x+' '+m.t.t);return n.every(w=>s.includes(w))});
  gr.style.display='none';out.innerHTML=`<p class="note">${r.length?r.length+' mesure'+(r.length>1?'s':''):'Aucune mesure ne contient ces mots.'}</p><ul class="ms">${r.map(m=>pM(P,m,1)).join('')}</ul>`;fixLinks(out);
});
let tx=null,ty=0,tt=0;
main.addEventListener('touchstart',e=>{tx=null;if(!curH().startsWith('c-')||e.touches.length!==1||e.target.closest('.scroll,input,select,textarea,button'))return;tx=e.touches[0].clientX;ty=e.touches[0].clientY;tt=Date.now()},{passive:true});
main.addEventListener('touchend',e=>{if(tx==null)return;const t=e.changedTouches[0],dx=t.clientX-tx,dy=t.clientY-ty;tx=null;
  if(Math.abs(dx)<70||Math.abs(dy)>Math.abs(dx)*0.6||Date.now()-tt>900)return;
  const i=ORD.findIndex(c=>c.id===curH().slice(2));if(i<0)return;
  go('c-'+ORD[dx<0?(i+1)%ORD.length:(i-1+ORD.length)%ORD.length].id)},{passive:true});
main.addEventListener('click',e=>{
  const g=e.target.closest('[data-go]');if(g){e.preventDefault();go(g.dataset.go);return}
  const od=e.target.closest('[data-ordre]');if(od){ORDRE=od.dataset.ordre==='sond'&&SBLACK?'alea':od.dataset.ordre;applyOrd();route();return}
  const pf=e.target.closest('[data-prof]');if(pf){st.calc=pf.dataset.prof;save();route();return}
  const uc=e.target.closest('[data-uncase]');if(uc){const id=uc.dataset.uncase;st.cases=id==='*'?[]:casesSel().filter(x=>x!==id);save();document.querySelectorAll('[data-case]').forEach(i=>{i.checked=st.cases.includes(i.dataset.case)});pvUpd();return}
  const ec=e.target.closest('[data-eco]');
  if(ec){document.querySelectorAll('[data-eco]').forEach(b=>b.setAttribute('aria-pressed',b===ec?'true':'false'));const L=(ECO[ec.dataset.eco]||[]).filter(([id])=>CB[id]&&!CB[id].retire);
    const out=document.getElementById('ecoRes');out.innerHTML=`<ul class="list">${L.map(([id,t])=>`<li><a href="#c-${id}"><b>${esc(CB[id].nom)}</b></a><div class="sub">${esc(t)}</div></li>`).join('')}</ul><p class="note">Les autres candidat·es n'ont pas publié assez d'éléments chiffrés pour être placé·es.</p>`;fixLinks(out);return}
  const s=e.target.closest('[data-sit]');
  if(s){const P=PRGS[s.dataset.prg]||PRGS.lfi;st[P.key]=s.dataset.sit;save();document.querySelectorAll('[data-sit]').forEach(b=>b.setAttribute('aria-pressed',b===s));drawCalc(P);fixLinks(main);return}
  const c=e.target.closest('[data-copy]');
  if(c){const lab=c.textContent;const done=ok=>{c.textContent=ok?'Copié ✓':'Copie impossible ici';setTimeout(()=>c.textContent=lab,1600)};try{navigator.clipboard.writeText(c.dataset.copy).then(()=>done(1),()=>done(0))}catch(err){done(0)}}
});
route();toAnchor();
window.__cmp={climOf:c=>climOf(c),thOf:(k,c)=>thOf(k,c),ord:()=>ORD.slice(),h2p,p2h,routes:()=>['accueil','candidats',...TH_ORDER.map(k=>TH[k].route),'devise','democratie',...CANDS.map(c=>'c-'+c.id),...THEMES.map(t=>'comparer-'+t.id),...FICHES.map(f=>'savoir-'+f.id)].map(h2p),nth:THEMES.length};
}
