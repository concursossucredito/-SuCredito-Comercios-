/* Navidad Sucrédito: animación decorativa no intrusiva */
(() => {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (document.getElementById('navidadOverlay')) return;
  const layer = document.createElement('div');
  layer.id = 'navidadOverlay';
  layer.setAttribute('aria-hidden','true');
  layer.innerHTML = `
    <svg class="navidadSanta" viewBox="0 0 420 150" role="presentation">
      <g stroke="#1b1a1e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M18 105 Q95 126 180 108 L205 92 Q221 83 237 99 L224 116 Q152 139 64 124" fill="none" stroke="#b30d20" stroke-width="12"/>
        <path d="M45 125 Q120 142 205 122" fill="none" stroke="#d8a52b" stroke-width="5"/>
        <path d="M70 101 Q92 77 119 91 L143 108" fill="none" stroke="#7a111b" stroke-width="8"/>
        <path d="M88 84 Q95 56 124 60 L147 84 L136 106 L103 104Z" fill="#e30613"/>
        <circle cx="118" cy="53" r="18" fill="#f2c49c"/>
        <path d="M99 48 Q104 22 137 37 L145 48 L111 47Z" fill="#e30613"/>
        <path d="M101 48 L143 49" stroke="#fff" stroke-width="9"/>
        <path d="M109 66 Q119 82 135 66" fill="#fff" stroke="#fff" stroke-width="7"/>
        <circle cx="125" cy="53" r="2.8" fill="#1b1a1e" stroke="none"/>
        <path d="M145 82 L166 96" stroke="#f2c49c" stroke-width="9"/>
        <path d="M162 96 L173 89" stroke="#fff" stroke-width="8"/>
        <path d="M71 108 L60 116 M174 110 L184 116" stroke="#d8a52b" stroke-width="5"/>
        <path d="M235 95 Q253 76 272 94 L284 107" fill="none" stroke="#6b3423" stroke-width="5"/>
        <path d="M266 94 L283 76 L300 93 L317 78" fill="none" stroke="#6b3423" stroke-width="5"/>
        <path d="M283 76 L279 60 M300 93 L310 108" fill="none" stroke="#6b3423" stroke-width="4"/>
        <circle cx="279" cy="59" r="5" fill="#d8a52b" stroke="none"/>
        <path d="M290 106 Q312 90 330 106" fill="none" stroke="#6b3423" stroke-width="5"/>
        <path d="M319 106 L333 91 L347 105" fill="none" stroke="#6b3423" stroke-width="4"/>
        <path d="M333 91 L331 76 M347 105 L358 116" fill="none" stroke="#6b3423" stroke-width="4"/>
        <circle cx="331" cy="75" r="5" fill="#d8a52b" stroke="none"/>
        <path d="M245 115 Q285 132 355 116" fill="none" stroke="#b30d20" stroke-width="6"/>
        <path d="M354 116 L373 109" fill="none" stroke="#d8a52b" stroke-width="5"/>
      </g>
      <g fill="#fff"><circle cx="27" cy="33" r="3"/><circle cx="205" cy="40" r="4"/><circle cx="383" cy="47" r="3"/></g>
      <text x="185" y="75" font-size="23">✦</text>
    </svg>`;
  document.body.appendChild(layer);
  const decor = ['🎁','🍬','🍭','❄️','⭐','🎄','✨','🍫'];
  for (let i=0;i<27;i++) {
    const p=document.createElement('span');
    p.className='navidadParticula';
    p.textContent=decor[i%decor.length];
    p.style.setProperty('--x',(2+(i*37)%96)+'vw');
    p.style.setProperty('--s',(15+(i%5)*5)+'px');
    p.style.setProperty('--d',(7+(i%7)*1.15)+'s');
    p.style.setProperty('--delay',(1.5+(i%11)*.55)+'s');
    p.style.setProperty('--drift',((i%2?1:-1)*(18+(i%6)*9))+'px');
    layer.appendChild(p);
  }
  window.setTimeout(()=>layer.remove(),19000);
})();