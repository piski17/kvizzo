// Quizzy – animácie (konfety, +€, nové otázky)
// jednorazové vynulovanie tabuliek hráčov (24.12.2026)
try{if(!localStorage.getItem('quizzyTabReset1')){localStorage.removeItem('trivio1tab');localStorage.removeItem('kvizzoOnTab');localStorage.setItem('quizzyTabReset1','1')}}catch(e){}
// Šampión: víťaz dostane korunku a sériu výhier (podľa mena, na tomto zariadení)
window.QChamp={
 nm:n=>String(n||'').trim().toLowerCase(),
 get(){try{return JSON.parse(localStorage.getItem('quizzyChamp'))}catch(e){return null}},
 is(n){const c=this.get();return !!(c&&this.nm(c.n)===this.nm(n))},
 crown(n){const c=this.get();return c&&this.nm(c.n)===this.nm(n)?` <span class="crown" title="šampión">👑${c.k>1?'×'+c.k:''}</span>`:''},
 update(rank){ // rank: [{n,s}] zoradené od víťaza
  if(!rank.length)return null;const c=this.get(),top=rank.filter(p=>p.s===rank[0].s);
  if(top.length>1){return null} // remíza: šampión sa nemení
  const w=rank[0].n;let r;
  if(c&&this.nm(c.n)===this.nm(w))r={t:'def',n:w,k:c.k+1};
  else if(c&&rank.some(p=>this.nm(p.n)===this.nm(c.n)))r={t:'dt',n:w,k:1,old:c.n};
  else r={t:'new',n:w,k:1};
  try{localStorage.setItem('quizzyChamp',JSON.stringify({n:w,k:r.k}))}catch(e){}return r},
 msg(r,li){if(!r)return'';const e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const n='<b>'+e(r.n)+'</b>',o='<b>'+e(r.old||'')+'</b>';
  const T=[{def:`👑 ${n} obhájil titul šampióna, ${r.k}. výhra za sebou!`,dt:`👑 ${n} zosadil šampióna ${o} a je nový šampión!`,new:`👑 ${n} je nový šampión!`},
   {def:`👑 ${n} obhájil titul šampiona, ${r.k}. výhra v řadě!`,dt:`👑 ${n} sesadil šampiona ${o} a je nový šampion!`,new:`👑 ${n} je nový šampion!`},
   {def:`👑 ${n} defended the champion title, ${r.k} wins in a row!`,dt:`👑 ${n} dethroned champion ${o} and is the new champion!`,new:`👑 ${n} is the new champion!`}];
  return `<p class="champ">${(T[li]||T[0])[r.t]}</p>`}
};
(()=>{
 const red=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let q='',o='',seen=new Set();
 const txt=e=>(e&&e.textContent||'').trim();
 function burst(t,neg){
  if(red)return;const p=document.createElement('div');p.className='fxp'+(neg?' neg':'');p.textContent=t;document.body.appendChild(p);setTimeout(()=>p.remove(),1300);
  if(neg)return;const C=['#b9cf96','#dfe8c6','#f5f1e6','#6ee08f','#7d9a5a','#e8566a'];
  for(let i=0;i<40;i++){const c=document.createElement('i');c.className='fxc';const a=Math.random()*6.283,d=90+Math.random()*220;c.style.cssText=`--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d-60}px;--r:${Math.random()*900}deg;background:${C[i%C.length]}`;document.body.appendChild(c);setTimeout(()=>c.remove(),1200)}
 }
 function scan(root){
  if(!root.querySelectorAll)return;
  const all=(sel)=>[...(root.matches&&root.matches(sel)?[root]:[]),...root.querySelectorAll(sel)];
  all('.qtext').forEach(e=>{const k=txt(e);if(k&&k!==q){q=k;o='';seen=new Set();e.classList.add('fxa')}});
  all('.opts').forEach(e=>{const k=q+'|'+[...e.querySelectorAll('.op')].map(txt).join('|');if(k!==o){o=k;e.querySelectorAll('.op').forEach(b=>b.classList.add('fxa'))}});
  all('.op.g,.op.r').forEach(e=>{const k=(e.classList.contains('g')?'g':'r')+txt(e);if(!seen.has(k)){seen.add(k);e.classList.remove('fxa');e.classList.add('fxn')}});
  all('.fb').forEach(e=>{const k='f'+txt(e);if(seen.has(k))return;seen.add(k);e.classList.add('fxn');
   const m=txt(e).match(/([+−-])\s?(\d+)\s?(€|b\.|pts|bod\w*)?/);if(!m)return;
   const g=e.classList.contains('g');if(g&&m[1]==='+')burst('+'+m[2]+' '+(m[3]||'€'));else if(!g&&m[1]!=='+')burst('−'+m[2]+' '+(m[3]||'€'),true)});
 }
 new MutationObserver(ms=>{for(const m of ms)m.addedNodes.forEach(n=>n.nodeType===1&&scan(n))}).observe(document.documentElement,{childList:true,subtree:true});
})();
