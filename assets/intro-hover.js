/* Side intro hover interactions (case pages, desktop, fine pointer only)
   brand identity : text dissolves → a tight box (no descenders) is drawn top, bottom, left, right →
                    the words are drawn as outlines and filled while the box un-draws in reverse → hold 2s → loop
   graphic design : the letters turn into liquid glass (SVG lighting + displacement on the glyph shapes)
   motion.        : "and" stays; "motion." travels right → down → left → up back to its place, looping   */
(()=>{
const D={"upem":2048,"adv":13482,"rect":[122,-1530,13454,0],"paths":["M122 0H414V-174H426C468 -84 558 18 736 18C984 18 1178 -180 1178 -542C1178 -914 976 -1100 736 -1100C554 -1100 468 -992 426 -904H418V-1448H122Z","M412 -544C412 -740 494 -864 642 -864C794 -864 874 -734 874 -544C874 -352 794 -218 642 -218C496 -218 412 -348 412 -544Z","M1368 0H1664V-618C1664 -750 1762 -844 1896 -844C1938 -844 1994 -836 2022 -828V-1092C1996 -1098 1958 -1102 1928 -1102C1806 -1102 1706 -1032 1666 -898H1654V-1086H1368Z","M2084 -304C2084 -88 2238 20 2446 20C2608 20 2710 -50 2764 -150H2772V0H3052V-732C3052 -994 2828 -1100 2592 -1100C2304 -1100 2140 -952 2122 -764H2404C2420 -838 2484 -884 2584 -884C2694 -884 2756 -830 2758 -740V-652C2712 -650 2566 -643 2488 -638C2280 -626 2084 -546 2084 -304Z","M2368 -312C2368 -396 2434 -444 2536 -454C2587 -459 2713 -466 2758 -468V-388C2760 -274 2664 -184 2530 -184C2436 -184 2368 -228 2368 -312Z","M3574 -628C3574 -772 3658 -854 3782 -854C3904 -854 3978 -774 3978 -640V0H4272V-692C4274 -946 4124 -1100 3898 -1100C3738 -1100 3622 -1022 3572 -896H3560V-1086H3278V0H3574Z","M4902 18C5078 18 5168 -84 5210 -174H5224V0H5516V-1448H5220V-904H5210C5170 -992 5084 -1100 4902 -1100C4662 -1100 4460 -914 4460 -542C4460 -180 4654 18 4902 18Z","M4994 -218C4844 -218 4764 -352 4764 -544C4764 -734 4844 -864 4994 -864C5142 -864 5226 -740 5226 -544C5226 -348 5142 -218 4994 -218Z","M6226 0H6522V-1086H6226Z","M6374 -1228C6462 -1228 6534 -1296 6534 -1378C6534 -1462 6462 -1530 6374 -1530C6284 -1530 6212 -1462 6212 -1378C6212 -1296 6284 -1228 6374 -1228Z","M7152 18C7328 18 7418 -84 7460 -174H7474V0H7766V-1448H7470V-904H7460C7420 -992 7334 -1100 7152 -1100C6912 -1100 6710 -914 6710 -542C6710 -180 6904 18 7152 18Z","M7244 -218C7094 -218 7014 -352 7014 -544C7014 -734 7094 -864 7244 -864C7392 -864 7476 -740 7476 -544C7476 -348 7392 -218 7244 -218Z","M8496 22C8764 22 8944 -110 8986 -310H8704C8674 -244 8602 -200 8502 -200C8350 -200 8252 -302 8252 -466H8994V-550C8994 -920 8770 -1100 8484 -1100C8166 -1100 7960 -874 7960 -538C7960 -194 8164 22 8496 22Z","M8252 -652C8257 -777 8354 -878 8490 -878C8622 -878 8714 -784 8714 -652Z","M9476 -628C9476 -772 9560 -854 9684 -854C9806 -854 9880 -774 9880 -640V0H10174V-692C10176 -946 10026 -1100 9800 -1100C9640 -1100 9524 -1022 9474 -896H9462V-1086H9180V0H9476Z","M10976 -1086H10772V-1346H10476V-1086H10326V-864H10476V-292C10474 -82 10620 14 10834 14C10908 14 10960 10 10992 4V-230C10956 -226 10904 -224 10874 -224C10814 -226 10772 -248 10772 -334V-864H10976Z","M11162 0H11458V-1086H11162Z","M11310 -1228C11398 -1228 11470 -1296 11470 -1378C11470 -1462 11398 -1530 11310 -1530C11220 -1530 11148 -1462 11148 -1378C11148 -1296 11220 -1228 11310 -1228Z","M12260 -1086H12056V-1346H11760V-1086H11610V-864H11760V-292C11758 -82 11904 14 12118 14C12192 14 12244 10 12276 4V-230C12240 -226 12188 -224 12158 -224C12098 -226 12056 -248 12056 -334V-864H12260Z","M12620 408C12850 408 12968 294 13030 120L13454 -1086H13140L12910 -286H12898L12670 -1086H12360L12750 30L12732 76C12696 170 12648 176 12590 176C12552 176 12508 174 12470 172V402C12508 406 12562 408 12620 408Z"]};   // Pretendard Bold outlines for "brand identity" (font units, kerned with HarfBuzz)
if(!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
const side=document.querySelector('.pj-side'); if(!side) return;
const NS='http://www.w3.org/2000/svg';
const clamp=v=>v<0?0:v>1?1:v, seg=(t,a,b)=>clamp((t-a)/(b-a)), io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;

/* ---------- brand identity ---------- */
const bi=side.querySelector('.hv-id');
if(bi){
  const tx=bi.querySelector('.tx'), bl=document.createElement('i'); bl.className='bl'; bi.appendChild(bl);
  const [x0,y0,x1,y1]=D.rect, VX=-120, VY=-1900, VW=D.adv+240, VH=2500;
  const svg=document.createElementNS(NS,'svg'); svg.setAttribute('class','hv-svg'); svg.setAttribute('aria-hidden','true');
  svg.setAttribute('viewBox',`${VX} ${VY} ${VW} ${VH}`);
  const mk=(tag,at)=>{ const e=document.createElementNS(NS,tag); for(const k in at) e.setAttribute(k,at[k]); svg.appendChild(e); return e; };
  const L={stroke:'#fff','stroke-width':1.4,'vector-effect':'non-scaling-stroke',fill:'none',pathLength:1,'stroke-dasharray':'1 1','stroke-dashoffset':1,'stroke-linecap':'square'};
  const lines=[ [x0,y0,x1,y0], [x0,y1,x1,y1], [x0,y0,x0,y1], [x1,y0,x1,y1] ]     // top, bottom, left, right
    .map(([a,b,c,d])=>mk('line',Object.assign({x1:a,y1:b,x2:c,y2:d},L)));
  const glyphs=D.paths.map(p=>mk('path',{d:p,fill:'#fff','fill-opacity':0,stroke:'#fff','stroke-width':1.1,'vector-effect':'non-scaling-stroke',pathLength:1,'stroke-dasharray':'1 1','stroke-dashoffset':1}));
  bi.appendChild(svg);
  const place=()=>{ const s=parseFloat(getComputedStyle(bi).fontSize)/D.upem, base=bl.offsetTop;
    Object.assign(svg.style,{left:VX*s+'px',top:base+VY*s+'px',width:VW*s+'px',height:VH*s+'px'}); };
  // timeline (ms)
  const DRAW=[[450,780],[780,1110],[1110,1380],[1380,1650]], ERASE=[[3450,3650],[3250,3450],[3050,3250],[2850,3050]], CYCLE=5650;
  const render=t=>{
    const dis=io(seg(t,0,450));
    tx.style.opacity=t<CYCLE-2000?1-dis:1; tx.style.filter=t<CYCLE-2000&&dis>0?`blur(${(dis*5).toFixed(2)}px)`:'';
    lines.forEach((ln,i)=>{ const v=io(seg(t,...DRAW[i]))*(1-io(seg(t,...ERASE[i]))); ln.setAttribute('stroke-dashoffset',(1-v).toFixed(4)); });
    const o=io(seg(t,1650,2900)), f=io(seg(t,2700,3400));
    const show=t<CYCLE-2000;
    glyphs.forEach(g=>{ g.setAttribute('stroke-dashoffset',show?(1-o).toFixed(4):1); g.setAttribute('fill-opacity',show?f.toFixed(3):0); g.setAttribute('stroke-opacity',show?(1-f*.9).toFixed(3):0); });
  };
  // after the fill the real text takes over (identical glyphs), so the 2s hold is the live text
  let raf=0, t0=0, on=false;
  const loop=now=>{ render((now-t0)%CYCLE); if(on) raf=requestAnimationFrame(loop); };
  bi.addEventListener('pointerenter',()=>{ if(on) return; on=true; place(); svg.style.opacity=1; t0=performance.now(); raf=requestAnimationFrame(loop); });
  bi.addEventListener('pointerleave',()=>{ on=false; cancelAnimationFrame(raf); svg.style.opacity=0; tx.style.opacity=1; tx.style.filter='';
    setTimeout(()=>{ if(!on) render(CYCLE-1); },260); });
  addEventListener('resize',place);
}

/* ---------- graphic design: liquid glass ---------- */
const gd=side.querySelector('.hv-gd');
if(gd){
  const defs=document.createElementNS(NS,'svg'); defs.setAttribute('width',0); defs.setAttribute('height',0); defs.setAttribute('aria-hidden','true');
  defs.style.cssText='position:absolute;width:0;height:0;overflow:hidden';
  defs.innerHTML=`<filter id="ps-liquid" x="-8%" y="-45%" width="116%" height="190%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.022 0.05" numOctaves="2" seed="7" result="n">
      <animate attributeName="baseFrequency" dur="7s" values="0.022 0.05;0.03 0.034;0.022 0.05" repeatCount="indefinite"/></feTurbulence>
    <feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" xChannelSelector="R" yChannelSelector="G" result="src"/>
    <feGaussianBlur in="src" stdDeviation="1.6" result="bump"/>
    <feSpecularLighting in="bump" surfaceScale="3.4" specularConstant="1.25" specularExponent="24" lighting-color="#ffffff" result="spec">
      <fePointLight x="-30" y="-40" z="60"><animate attributeName="x" values="-30;240;-30" dur="4.6s" repeatCount="indefinite"/></fePointLight></feSpecularLighting>
    <feComposite in="spec" in2="src" operator="in" result="specIn"/>
    <feMorphology in="src" operator="erode" radius="1" result="er"/>
    <feComposite in="src" in2="er" operator="out" result="rim"/>
    <feColorMatrix in="rim" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .8 0" result="rimW"/>
    <feOffset in="src" dx="0" dy="1.6" result="lo"/><feComposite in="src" in2="lo" operator="out" result="topEdge"/>
    <feColorMatrix in="topEdge" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .55 0" result="topW"/>
    <feColorMatrix in="src" type="matrix" values="0 0 0 0 .78  0 0 0 0 .86  0 0 0 0 .95  0 0 0 .16 0" result="body"/>
    <feMerge><feMergeNode in="body"/><feMergeNode in="rimW"/><feMergeNode in="topW"/><feMergeNode in="specIn"/></feMerge>
  </filter>`;
  document.body.appendChild(defs);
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
  mo.addEventListener('pointerenter',()=>{
    if(anim&&anim.playState==='running'){ anim.effect.updateTiming({iterations:Infinity}); return; }
    anim=build(); });
  mo.addEventListener('pointerleave',()=>{ if(!anim) return;   // finish the current lap, then rest in place
    const it=anim.effect.getComputedTiming().currentIteration||0; anim.effect.updateTiming({iterations:it+1}); const a=anim; a.onfinish=()=>{ a.cancel(); if(anim===a) anim=null; }; });
}
})();
