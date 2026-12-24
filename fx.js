// Quizzy – animácie (konfety, +€, nové otázky)
// jednorazové vynulovanie tabuliek hráčov (24.12.2026)
try{if(!localStorage.getItem('quizzyTabReset1')){localStorage.removeItem('trivio1tab');localStorage.removeItem('kvizzoOnTab');localStorage.setItem('quizzyTabReset1','1')}}catch(e){}
(()=>{
 const red=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let q='',o='',seen=new Set();
 const txt=e=>(e&&e.textContent||'').trim();
 function burst(t,neg){
  if(red)return;const p=document.createElement('div');p.className='fxp'+(neg?' neg':'');p.textContent=t;document.body.appendChild(p);setTimeout(()=>p.remove(),1300);
  if(neg)return;const C=['#81d8d0','#bdeee9','#f2f7f6','#6ee08f','#3aa79e','#e8566a'];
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
