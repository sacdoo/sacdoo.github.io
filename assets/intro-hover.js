/* Side intro hover interactions (case pages, desktop, fine pointer only)
   brand identity : green focus brackets close in on the words and the rest of the text blurs (CSS only, site.css)
   graphic design : a flowing #00ff00 → white gradient sweeps into the letters, keeps flowing, and sweeps out
   motion.        : "and" stays; "motion." travels right → down → left → up back to its place, looping;
                    on leave it returns straight home from wherever it is; a white → #00ff00 → black trail follows it   */
(()=>{
if(!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
const side=document.querySelector('.pj-side'); if(!side) return;
const NS='http://www.w3.org/2000/svg';
const clamp=v=>v<0?0:v>1?1:v, seg=(t,a,b)=>clamp((t-a)/(b-a)), io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;

/* ---------- graphic design: flowing green gradient ---------- */
// The gradient copy (.gl) sits on the text. A soft-edged mask band sweeps in from the left on hover,
// the gradient keeps flowing (CSS) while hovered, and the band sweeps on out to the right on leave.
const gd=side.querySelector('.hv-gd');
if(gd){
  const gl=gd.querySelector('.gl'); let p=null, W=0, raf=0, goal=0;
  const set=v=>{ p=v; gl.style.setProperty('--mp',v.toFixed(1)+'px'); };
  const tween=(to,ms,done)=>{ cancelAnimationFrame(raf); const from=p, t0=performance.now();
    const f=now=>{ const k=clamp((now-t0)/ms); set(from+(to-from)*io(k)); if(k<1) raf=requestAnimationFrame(f); else if(done) done(); }; raf=requestAnimationFrame(f); };
  const measure=()=>{ W=gl.getBoundingClientRect().width||gd.getBoundingClientRect().width; gl.style.setProperty('--mw',(W*4).toFixed(1)+'px'); };
  measure(); set(-3*W);
  gd.addEventListener('pointerenter',()=>{ measure(); if(p>=-.05*W) set(-3*W); gl.classList.add('on'); tween(-1.5*W,750); });
  gd.addEventListener('pointerleave',()=>{ tween(0,750,()=>{ gl.classList.remove('on'); set(-3*W); }); });
  addEventListener('resize',()=>{ measure(); set(-3*W); });
}

/* ---------- motion. ---------- */
const mo=side.querySelector('.hv-mo');
if(mo){
  const tx=mo.querySelector('.tx'), intro=side.querySelector('.ps-intro');
  let anim=null;
  const build=()=>{ const ir=intro.getBoundingClientRect(), cs=getComputedStyle(intro), r=tx.getBoundingClientRect();
    const dx=Math.max(40,ir.right-parseFloat(cs.paddingRight)-r.right), dy=Math.max(30,ir.bottom-parseFloat(cs.paddingBottom)-r.bottom);
    const P=2*(dx+dy), e='cubic-bezier(.65,0,.35,1)';
    return tx.animate([
      {transform:'translate(0,0)',offset:0,easing:e},
      {transform:`translate(${dx}px,0)`,offset:dx/P,easing:e},
      {transform:`translate(${dx}px,${dy}px)`,offset:(dx+dy)/P,easing:e},
      {transform:`translate(0,${dy}px)`,offset:(2*dx+dy)/P,easing:e},
      {transform:'translate(0,0)',offset:1}],{duration:Math.max(2600,P/260*1000),iterations:Infinity}); };
  // trail: while it moves, drop a ghost copy every few px; each ghost fades white → #00ff00 → black, then is removed
  let trailRaf=0, lastX=null, lastY=null, ghosts=0;
  const M=/matrix\(([^)]+)\)/;
  const sample=()=>{ const m=M.exec(getComputedStyle(tx).transform); const v=m?m[1].split(',').map(Number):[1,0,0,1,0,0]; return [v[4],v[5]]; };
  const drop=(x,y)=>{ if(ghosts>160) return; const g=document.createElement('span'); g.className='tr-g'; g.setAttribute('aria-hidden','true'); g.textContent=tx.textContent;
    g.style.transform=`translate(${x}px,${y}px)`; mo.insertBefore(g,tx); ghosts++;
    g.animate([{color:'#ffffff',opacity:1},{color:'#00ff00',opacity:1,offset:.35},{color:'#000000',opacity:1}],{duration:260,easing:'linear'}).onfinish=()=>{ g.remove(); ghosts--; }; };
  const trail=()=>{ const [x,y]=sample();
    if(lastX===null){ lastX=x; lastY=y; }
    else { const d=Math.hypot(x-lastX,y-lastY); if(d>=1.5){ const n=Math.min(12,Math.ceil(d/2.5)); for(let k=1;k<=n;k++) drop(lastX+(x-lastX)*k/n,lastY+(y-lastY)*k/n); lastX=x; lastY=y; } }   // fill fast jumps evenly
    const moving=(anim&&anim.playState==='running')||(back&&back.playState==='running');
    trailRaf=moving?requestAnimationFrame(trail):0; if(!moving) lastX=null; };
  const startTrail=()=>{ if(!trailRaf) trailRaf=requestAnimationFrame(trail); };
  let back=null;
  mo.addEventListener('pointerenter',()=>{ if(back){ back.cancel(); back=null; } if(anim) anim.cancel(); anim=build(); startTrail(); });
  mo.addEventListener('pointerleave',()=>{ if(!anim) return;   // straight back home from wherever it is, quickly
    const cur=getComputedStyle(tx).transform; anim.cancel(); anim=null;
    if(cur&&cur!=='none'){ back=tx.animate([{transform:cur},{transform:'translate(0,0)'}],{duration:380,easing:'cubic-bezier(.2,.8,.2,1)'}); startTrail(); } });
}
})();
