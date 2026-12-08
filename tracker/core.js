// Règles communes au suivi participant (index.html) et au tableau coach (coach.html).
// Une seule source pour les dates, les scores de portions, les semaines du programme,
// la régularité, les tendances et les alertes.
(function(g){
const FAM=[['p','palm','Paumes','protéines'],['v','fist','Poings','légumes'],['c','cup','Mains en coupe','glucides'],['f','thumb','Pouces','lipides']];
const iso=d=>{const x=new Date(d);x.setMinutes(x.getMinutes()-x.getTimezoneOffset());return x.toISOString().slice(0,10)};
const today=()=>iso(new Date());
const addDays=(s,n)=>{const d=new Date(s+'T12:00:00');d.setDate(d.getDate()+n);return iso(d)};
const monday=s=>{const d=new Date(s+'T12:00:00');const w=(d.getDay()+6)%7;return addDays(s,-w)};
const daysBetween=(a,b)=>Math.round((new Date(b+'T12:00:00')-new Date(a+'T12:00:00'))/864e5);
const mean=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null;

// ---------- Portions (suivi quotidien) ----------
const hasPortions=r=>!!r&&((r.p||0)+(r.v||0)+(r.c||0)+(r.f||0))>0;
// Pile sur la cible = 100 %, un écart d'une portion garde 75 %, au-delà ça baisse proportionnellement.
// Légumes : en manger plus ne pénalise jamais.
function famScore(k,n,t){if(!t)return n?0.75:1;const d=k==='v'?Math.max(0,t-n):Math.abs(n-t);if(!d)return 1;if(d===1)return Math.min(.75,Math.max(0,1-d/t)+.25);return Math.max(0,1-d/t)}
function dayScore(r,t){if(!r||!t||!hasPortions(r))return null;let s=0,w=0;
 for(const[k]of FAM){if(!t[k]&&!r[k])continue;s+=famScore(k,r[k]||0,t[k]||0)*(t[k]||1);w+=(t[k]||1)}return w?s/w:null}
// Résumé portions d'une semaine (lundi) à partir de {t, days}.
function portionsWeek(D,mon){const days=[...Array(7)].map((_,i)=>addDays(mon,i));
 const tOf=d=>(D.days[d]&&D.days[d].t)||D.t;
 const sc=days.map(d=>dayScore(D.days[d],tOf(d))).filter(x=>x!=null);
 return {lundi:mon,joursNotes:sc.length,regularite:sc.length?Math.round(mean(sc)*100)/100:null}}

// ---------- Programme (éditions) ----------
const EDITIONS=()=>g.THG_EDITIONS||{};
const edition=code=>code&&EDITIONS()[code]||null;
// Semaines d'une édition avec leurs dates.
function edWeeks(e){return e.semaines.map((w,i)=>({...w,n:i+1,lundi:addDays(e.debut,7*i),dimanche:addDays(e.debut,7*i+6)}))}
// Numéro de semaine (1..N) d'une date dans l'édition, ou null.
function edWeekOf(e,date){const i=Math.floor(daysBetween(e.debut,date)/7);return i>=0&&i<e.semaines.length?i+1:null}
// Fenêtre de bilan : ouvert le dernier jour (dimanche) de la semaine, modifiable jusqu'à la fin de la semaine suivante.
function bilanOpen(mon,td){const sun=addDays(mon,6);return td>=sun&&td<=addDays(sun,7)}
// Lundis dont le bilan est ouvert aujourd'hui (le plus récent d'abord).
function openMondays(td){const m=monday(td);return [m,addDays(m,-7)].filter(x=>bilanOpen(x,td))}
// Clé d'un bilan : numéro de semaine en édition, sinon le lundi.
// Index continu pour comparer des semaines (édition : n ; individuel : nombre de semaines depuis une date fixe).
function weekIdx(b){return b.semaine!=null?b.semaine:Math.round(daysBetween('2026-01-05',b.lundi)/7)}

const RESSENTIS=['motivé·e','en progrès','fatigué·e','débordé·e','fier·ère','découragé·e'];
const RESSENTIS_ALERTE=['débordé·e','découragé·e'];
const NIVEAUX=[['decouvre','je découvre','D'],['entraine',"je m'entraîne",'E'],['maitrise','je maîtrise','M']];
const POINTS=[1,6,12];
// Feuille de progression : colonne d'habitudes ouverte (S1 en semaines 1-2, S6 en 6-7, S12 en 12-13), sinon null.
function weekNumAny(e,date){return Math.floor(daysBetween(e.debut,date)/7)+1}
function habOpen(e,td){if(!e)return null;const n=weekNumAny(e,td);return POINTS.find(p=>n>=p&&n<=p+1)||null}
// Lettres D/E/M <-> niveaux internes
const LV2L={decouvre:'D',entraine:'E',maitrise:'M'},L2LV={D:'decouvre',E:'entraine',M:'maitrise'};
const levelOf=v=>v?(L2LV[v]||(LV2L[v]?v:null)):null;
const RANK={decouvre:1,entraine:2,maitrise:3};
// Phase du cycle (facultatif) notée avec une mesure : aide à lire les variations de poids.
const CYCLE=[['regles','règles'],['apres','après les règles'],['milieu','milieu de cycle'],['avant','avant les règles']];
// Tendance des mesures datées : moyenne des 14 derniers jours comparée à celle des 14 jours d'avant
// (fenêtre de 4 semaines finissant à la dernière mesure). Pas de valeur du jour mise en avant.
function measureTrendDates(entries,key,seuil){const e=(entries||[]).filter(x=>x&&x[key]!=null&&x.date).sort((a,b)=>a.date<b.date?-1:1);if(e.length<2)return null;
 const last=e[e.length-1].date,win=e.filter(x=>daysBetween(x.date,last)<28);if(win.length<2)return null;
 const a=win.filter(x=>daysBetween(x.date,last)>=14).map(x=>x[key]),b=win.filter(x=>daysBetween(x.date,last)<14).map(x=>x[key]);
 const d=(a.length&&b.length)?mean(b)-mean(a):win[win.length-1][key]-win[0][key];return {delta:d,stable:Math.abs(d)<(seuil||.5),n:win.length}}
// Anciennes mesures notées dans les bilans -> mesures datées (dimanche de la semaine).
function mesuresFromBilans(bilans){return (bilans||[]).filter(b=>b&&(b.poids!=null||b.taille!=null)&&b.lundi).map(b=>({date:addDays(b.lundi,6),poids:b.poids??null,taille:b.taille??null,cycle:null}))} // feuille de progression : niveaux cochés en S1, S6 et S12

// Semaines attendues pour la régularité : écoulées (fenêtre de bilan fermée) ou déjà remplies, hors vacances.
// weeks: [{key, lundi, vacances}] ; bilans: {key: bilan}
function regularity(weeks,bilans,td){let tenus=0,poss=0;
 for(const w of weeks){if(w.vacances)continue;const b=bilans[w.key];const closed=td>addDays(w.lundi,13);
  if(!b&&!closed)continue;poss+=7;tenus+=b&&b.joursTenus!=null?b.joursTenus:0}
 return poss?{taux:tenus/poss,tenus,possibles:poss}:{taux:null,tenus:0,possibles:0}}
// Tendance sur les 4 derniers bilans renseignés : moyenne des 2 derniers moins moyenne des 2 premiers.
function trend(vals){const v=vals.filter(x=>x!=null).slice(-4);if(v.length<2)return {moy:mean(v),dir:null,delta:null};
 const h=Math.floor(v.length/2),d=mean(v.slice(-h))-mean(v.slice(0,h));return {moy:mean(v),delta:d,dir:d>=.5?'hausse':d<=-.5?'baisse':'stable'}}
// Mesures : tendance sur 4 semaines, moyenne glissante (pas de valeur du jour).
// series: [{idx, val}] triées ; compare la moyenne des 2 dernières semaines à celle des 2 précédentes, dans les 4 dernières semaines.
function measureTrend(series,seuil){const s=series.filter(x=>x.val!=null);if(s.length<2)return null;const last=s[s.length-1].idx;
 const win=s.filter(x=>x.idx>last-4);if(win.length<2)return null;
 const a=win.filter(x=>x.idx<=last-2).map(x=>x.val),b=win.filter(x=>x.idx>last-2).map(x=>x.val);
 const d=(a.length&&b.length)?mean(b)-mean(a):win[win.length-1].val-win[0].val;
 return {delta:d,stable:Math.abs(d)<(seuil||.5)}}

// Alertes coach pour un participant. bl = bilans triés par weekIdx ; vac(idx) = semaine de vacances ?
function alerts(p,bl,td,vac){const out=[];const isVac=vac||(()=>false);
 if(p.exportedAt){const j=daysBetween(p.exportedAt.slice(0,10),td);if(j>=14)out.push({k:'silence',txt:`aucun fichier depuis ${j} jours`})}
 const nv=bl.filter(b=>!isVac(weekIdx(b))&&b.joursTenus!=null);
 for(let i=nv.length-1;i>0;i--){const a=nv[i-1],b=nv[i];if(weekIdx(b)-weekIdx(a)===1&&a.joursTenus<=2&&b.joursTenus<=2){out.push({k:'regularite',txt:`défi tenu 2 jours ou moins deux semaines d'affilée (S${a.semaine??'?'}–S${b.semaine??'?'})`.replace(/ \(S\?–S\?\)/,'')});break}}
 // Baisse : dernier bilan comparé au plus haut des 2 semaines précédentes (fenêtre de 3 semaines).
 if(bl.length){const last=bl[bl.length-1],prev=bl.filter(b=>weekIdx(b)>=weekIdx(last)-2&&weekIdx(b)<weekIdx(last));
  for(const[k,l]of[['energie','énergie'],['sommeil','sommeil']]){const hi=Math.max(...prev.map(b=>b[k]).filter(v=>v!=null));if(last[k]!=null&&Number.isFinite(hi)&&hi-last[k]>=2)out.push({k:'baisse',txt:`${l} en baisse de ${hi-last[k]} points sur 3 semaines`})}}
 const r3=bl.slice(-3).filter(b=>RESSENTIS_ALERTE.includes(b.ressenti));if(r3.length>=2)out.push({k:'ressenti',txt:`ressenti « ${r3[r3.length-1].ressenti} » répété`});
 return out}

g.THG={FAM,iso,today,addDays,monday,daysBetween,mean,hasPortions,famScore,dayScore,portionsWeek,
 edition,edWeeks,edWeekOf,bilanOpen,openMondays,weekIdx,RESSENTIS,RESSENTIS_ALERTE,NIVEAUX,POINTS,weekNumAny,habOpen,LV2L,L2LV,levelOf,RANK,CYCLE,measureTrendDates,mesuresFromBilans,regularity,trend,measureTrend,alerts};
})(self);
