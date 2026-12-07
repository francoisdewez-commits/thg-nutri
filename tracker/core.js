// Règles communes au suivi client (index.html) et au tableau de bord coach (coach.html).
// Une seule source pour les dates et le calcul des scores.
(function(g){
const FAM=[['p','palm','Paumes','protéines'],['v','fist','Poings','légumes'],['c','cup','Mains en coupe','glucides'],['f','thumb','Pouces','lipides']];
const iso=d=>{const x=new Date(d);x.setMinutes(x.getMinutes()-x.getTimezoneOffset());return x.toISOString().slice(0,10)};
const today=()=>iso(new Date());
const addDays=(s,n)=>{const d=new Date(s+'T12:00:00');d.setDate(d.getDate()+n);return iso(d)};
const monday=s=>{const d=new Date(s+'T12:00:00');const w=(d.getDay()+6)%7;return addDays(s,-w)};
const hasPortions=r=>!!r&&((r.p||0)+(r.v||0)+(r.c||0)+(r.f||0))>0;
// Tolérance : pile sur la cible = 100 %, un écart d'une portion garde 75 %, au-delà ça baisse proportionnellement.
// Légumes : en manger plus ne pénalise jamais.
function famScore(k,n,t){if(!t)return n?0.75:1;const d=k==='v'?Math.max(0,t-n):Math.abs(n-t);if(!d)return 1;if(d===1)return Math.min(.75,Math.max(0,1-d/t)+.25);return Math.max(0,1-d/t)}
// Score du jour : moyenne des familles pondérée par la cible. null si aucune portion notée.
function dayScore(r,t){if(!r||!t||!hasPortions(r))return null;let s=0,w=0;
 for(const[k]of FAM){if(!t[k]&&!r[k])continue;s+=famScore(k,r[k]||0,t[k]||0)*(t[k]||1);w+=(t[k]||1)}return w?s/w:null}
// Résumé d'une semaine (lundi donné) à partir des données d'un suivi {t, ch, days}.
function weekSummary(D,mon){const days=[...Array(7)].map((_,i)=>addDays(mon,i));
 const tOf=d=>(D.days[d]&&D.days[d].t)||D.t;
 const scores=days.map(d=>dayScore(D.days[d],tOf(d))),done=scores.filter(x=>x!=null);
 const fam={};for(const[k]of FAM){const v=days.filter(d=>hasPortions(D.days[d])).map(d=>famScore(k,D.days[d][k]||0,(tOf(d)||{})[k]||0));fam[k]=v.length?v.reduce((a,b)=>a+b,0)/v.length:null}
 const en=days.map(d=>D.days[d]&&D.days[d].e).filter(Boolean),w=days.map(d=>D.days[d]&&D.days[d].w).filter(Boolean);
 return {mon,days,scores,logged:done.length,avg:done.length?done.reduce((a,b)=>a+b,0)/done.length:null,fam,
  defi:(D.ch||{})[mon]||'',defiN:days.filter(d=>D.days[d]&&D.days[d].d).length,
  energy:en.length?en.reduce((a,b)=>a+b,0)/en.length:null,weight:w.length?w.reduce((a,b)=>a+b,0)/w.length:null}}
g.THG={FAM,iso,today,addDays,monday,hasPortions,famScore,dayScore,weekSummary};
})(self);
