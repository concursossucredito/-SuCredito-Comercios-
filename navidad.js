/* Navidad Sucrédito: animación decorativa no intrusiva */
(() => {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (document.getElementById('navidadOverlay')) return;
  const layer = document.createElement('div');
  layer.id = 'navidadOverlay';
  layer.setAttribute('aria-hidden','true');
  layer.innerHTML = `<svg class="navidadSanta" viewBox="0 0 925 260" role="presentation" xmlns="http://www.w3.org/2000/svg">
<defs>
<linearGradient id="cuerpo" gradientUnits="userSpaceOnUse" x1="0" y1="20" x2="0" y2="250"><stop stop-color="#c8172c"/><stop offset="1" stop-color="#6d0716"/></linearGradient>
<linearGradient id="cuerno" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="45"><stop stop-color="#c99321"/><stop offset="1" stop-color="#8c5a12"/></linearGradient>
<linearGradient id="oro" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffe58a"/><stop offset=".5" stop-color="#e9b032"/><stop offset="1" stop-color="#b87d12"/></linearGradient>
</defs>
<path class="chispa" style="animation-delay:0.78s" opacity="0.95" fill="url(#oro)" d="M196 199Q197.98 206.02 205 208Q197.98 209.98 196 217Q194.02 209.98 187 208Q194.02 206.02 196 199Z"/><path class="chispa" style="animation-delay:0.67s" opacity="0.85" fill="url(#oro)" d="M168 185Q169.1 188.9 173 190Q169.1 191.1 168 195Q166.9 191.1 163 190Q166.9 188.9 168 185Z"/><path class="chispa" style="animation-delay:0.22s" opacity="0.8" fill="url(#oro)" d="M146 217Q147.54 222.46 153 224Q147.54 225.54 146 231Q144.46 225.54 139 224Q144.46 222.46 146 217Z"/><path class="chispa" style="animation-delay:0.67s" opacity="0.7" fill="url(#oro)" d="M114 198Q114.88 201.12 118 202Q114.88 202.88 114 206Q113.12 202.88 110 202Q113.12 201.12 114 198Z"/><path class="chispa" style="animation-delay:0.22s" opacity="0.65" fill="url(#oro)" d="M92 226Q93.32 230.68 98 232Q93.32 233.32 92 238Q90.68 233.32 86 232Q90.68 230.68 92 226Z"/><path class="chispa" style="animation-delay:0.89s" opacity="0.5" fill="url(#oro)" d="M62 209.5Q62.77 212.23 65.5 213Q62.77 213.77 62 216.5Q61.23 213.77 58.5 213Q61.23 212.23 62 209.5Z"/><path class="chispa" style="animation-delay:0.22s" opacity="0.4" fill="url(#oro)" d="M38 231.5Q38.99 235.01 42.5 236Q38.99 236.99 38 240.5Q37.01 236.99 33.5 236Q37.01 235.01 38 231.5Z"/><path class="chispa" style="animation-delay:0.22s" opacity="0.6" fill="url(#oro)" d="M128 175Q128.66 177.34 131 178Q128.66 178.66 128 181Q127.34 178.66 125 178Q127.34 177.34 128 175Z"/><path class="chispa" style="animation-delay:0.78s" opacity="0.3" fill="url(#oro)" d="M16 218Q16.66 220.34 19 221Q16.66 221.66 16 224Q15.34 221.66 13 221Q15.34 220.34 16 218Z"/>
<g fill="url(#cuerpo)">
<!-- riendas -->
<path d="M335 143Q440 190 542 156Q622 170 697 132Q778 144 852 106" fill="none" stroke="url(#oro)" stroke-width="2.6"/>
<!-- renos -->
<g transform="translate(405 74)">
<path d="M38 88C44 76 62 73 82 77C98 80 112 79 122 70C130 60 135 47 145 41C149 37 154 36 159 38L177 48C182 51 181 58 175 59L161 58C156 59 152 63 150 69C147 82 141 96 128 103C112 110 90 106 72 108C58 110 45 108 39 101C36 97 36 92 38 88Z"/>
<path d="M40 88C32 86 28 79 29 73C35 74 41 79 46 83Z"/>
<path d="M146 42C139 39 134 33 134 28C142 28 149 33 153 39Z"/>
<g fill="none" stroke="url(#cuerno)" stroke-linecap="round" stroke-linejoin="round">
<path d="M153 38C150 24 139 17 126 14C116 11 110 6 108 1" stroke-width="4.2"/>
<path d="M145 23C146 14 143 8 138 3M128 15C122 21 114 22 108 19M157 38C160 24 169 18 180 14M165 23C163 15 165 9 169 5" stroke-width="3.2"/></g>
<g fill="none" stroke="url(#cuerpo)" stroke-linecap="round" stroke-linejoin="round">
<path d="M124 96L150 110L176 104" stroke-width="8"/><path d="M176 104L186 108" stroke-width="5.5"/>
<path d="M115 101L134 123L126 141" stroke-width="7"/><path d="M126 141L129 149" stroke-width="5"/>
<path d="M52 98L28 115L6 112" stroke-width="9"/><path d="M6 112L1 117" stroke-width="5.5"/>
<path d="M66 102L55 126L32 137" stroke-width="7.5"/><path d="M32 137L29 144" stroke-width="5"/></g>
<circle cx="163" cy="47" r="2.3" fill="#ffe9a8"/>
<path d="M126 70C131 83 140 89 148 88" fill="none" stroke="url(#oro)" stroke-width="5" stroke-linecap="round"/>
<circle cx="137" cy="87" r="3.6" fill="url(#oro)"/>
</g>
<g transform="translate(560 50)">
<path d="M38 88C44 76 62 73 82 77C98 80 112 79 122 70C130 60 135 47 145 41C149 37 154 36 159 38L177 48C182 51 181 58 175 59L161 58C156 59 152 63 150 69C147 82 141 96 128 103C112 110 90 106 72 108C58 110 45 108 39 101C36 97 36 92 38 88Z"/>
<path d="M40 88C32 86 28 79 29 73C35 74 41 79 46 83Z"/>
<path d="M146 42C139 39 134 33 134 28C142 28 149 33 153 39Z"/>
<g fill="none" stroke="url(#cuerno)" stroke-linecap="round" stroke-linejoin="round">
<path d="M153 38C150 24 139 17 126 14C116 11 110 6 108 1" stroke-width="4.2"/>
<path d="M145 23C146 14 143 8 138 3M128 15C122 21 114 22 108 19M157 38C160 24 169 18 180 14M165 23C163 15 165 9 169 5" stroke-width="3.2"/></g>
<g fill="none" stroke="url(#cuerpo)" stroke-linecap="round" stroke-linejoin="round">
<path d="M124 96L150 110L176 104" stroke-width="8"/><path d="M176 104L186 108" stroke-width="5.5"/>
<path d="M115 101L134 123L126 141" stroke-width="7"/><path d="M126 141L129 149" stroke-width="5"/>
<path d="M52 98L28 115L6 112" stroke-width="9"/><path d="M6 112L1 117" stroke-width="5.5"/>
<path d="M66 102L55 126L32 137" stroke-width="7.5"/><path d="M32 137L29 144" stroke-width="5"/></g>
<circle cx="163" cy="47" r="2.3" fill="#ffe9a8"/>
<path d="M126 70C131 83 140 89 148 88" fill="none" stroke="url(#oro)" stroke-width="5" stroke-linecap="round"/>
<circle cx="137" cy="87" r="3.6" fill="url(#oro)"/>
</g>
<g transform="translate(715 24)">
<path d="M38 88C44 76 62 73 82 77C98 80 112 79 122 70C130 60 135 47 145 41C149 37 154 36 159 38L177 48C182 51 181 58 175 59L161 58C156 59 152 63 150 69C147 82 141 96 128 103C112 110 90 106 72 108C58 110 45 108 39 101C36 97 36 92 38 88Z"/>
<path d="M40 88C32 86 28 79 29 73C35 74 41 79 46 83Z"/>
<path d="M146 42C139 39 134 33 134 28C142 28 149 33 153 39Z"/>
<g fill="none" stroke="url(#cuerno)" stroke-linecap="round" stroke-linejoin="round">
<path d="M153 38C150 24 139 17 126 14C116 11 110 6 108 1" stroke-width="4.2"/>
<path d="M145 23C146 14 143 8 138 3M128 15C122 21 114 22 108 19M157 38C160 24 169 18 180 14M165 23C163 15 165 9 169 5" stroke-width="3.2"/></g>
<g fill="none" stroke="url(#cuerpo)" stroke-linecap="round" stroke-linejoin="round">
<path d="M124 96L150 110L176 104" stroke-width="8"/><path d="M176 104L186 108" stroke-width="5.5"/>
<path d="M115 101L134 123L126 141" stroke-width="7"/><path d="M126 141L129 149" stroke-width="5"/>
<path d="M52 98L28 115L6 112" stroke-width="9"/><path d="M6 112L1 117" stroke-width="5.5"/>
<path d="M66 102L55 126L32 137" stroke-width="7.5"/><path d="M32 137L29 144" stroke-width="5"/></g>
<circle cx="163" cy="47" r="2.3" fill="#ffe9a8"/>
<path d="M126 70C131 83 140 89 148 88" fill="none" stroke="url(#oro)" stroke-width="5" stroke-linecap="round"/>
<circle cx="137" cy="87" r="3.6" fill="url(#oro)"/>
</g>
<circle cx="896" cy="75" r="11" fill="#ff3b30" opacity=".28"/><circle cx="896" cy="75" r="5" fill="#ff3b30"/>
<!-- bolsa -->
<path d="M217 155C197 138 196 104 219 88C229 81 238 80 243 76L234 62C244 66 249 63 256 57C254 68 257 71 263 73L255 80C278 91 290 116 281 150Z"/>
<path d="M238 77L261 80" stroke="url(#oro)" stroke-width="4.5" fill="none" stroke-linecap="round"/>
<!-- Papá Noel -->
<path d="M270 160C266 133 273 109 292 101C308 95 322 101 326 112C340 122 349 134 360 135L364 147C345 152 329 144 317 134C321 144 322 154 319 164Z"/>
<circle cx="304" cy="87" r="15"/>
<path d="M289 83C287 63 303 55 319 61C312 62 309 66 318 77C303 72 295 75 289 83Z"/>
<path d="M290 82Q304 71 320 78" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
<circle cx="321" cy="61" r="5.5" fill="#fff"/>
<path d="M309 90C318 87 324 90 327 94C326 108 317 119 302 116C296 112 297 103 303 100Z" fill="#fff"/>
<circle cx="362" cy="141" r="7" fill="#3a0a10"/><path d="M355 133L358 149" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
<!-- trineo -->
<path d="M192 116C184 133 188 147 204 153C226 161 258 148 286 150C310 152 322 160 336 148C344 141 345 128 357 126C368 125 371 137 363 141C359 143 355 139 358 136C352 135 351 143 350 150C345 176 326 192 297 194L232 194C200 192 180 172 178 147C177 132 182 122 192 116Z"/>
<path d="M188 143C200 169 226 178 263 173C292 169 317 179 341 157" fill="none" stroke="url(#oro)" stroke-width="4" stroke-linecap="round"/>
<g fill="none" stroke="url(#oro)" stroke-linecap="round">
<path d="M228 192L220 213M305 192L314 213" stroke-width="5"/>
<path d="M184 208C196 218 214 215 232 215L324 215C352 215 366 202 364 188C362 177 347 178 348 188" stroke-width="6"/></g>
</g></svg>`;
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
  window.setTimeout(()=>layer.remove(),23000);
})();

/* Papá Noel que se asoma cada tanto: con lupa o con la bolsa de regalos */
(() => {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const PRIMERA = 45000, CADA = 120000; // primera aparición y repetición, en milisegundos
  const dibujos = [`<svg viewBox="0 0 250 260" xmlns="http://www.w3.org/2000/svg"><path d="M42 260C44 190 66 152 120 150C174 152 196 190 198 260Z" fill="#c4152b"/>
<path d="M108 160H132L134 260H106Z" fill="#f7f4ee"/>
<path d="M45 228Q120 242 195 228L197 250Q120 264 43 250Z" fill="#26211f"/><rect x="103" y="229" width="34" height="28" rx="5" fill="none" stroke="#f0b93a" stroke-width="7"/><ellipse cx="120" cy="100" rx="47" ry="46" fill="#f4c29c"/>
<path d="M72 100C62 130 66 160 82 168C84 182 100 188 108 182C114 194 130 194 136 182C148 188 162 178 160 166C176 156 178 128 168 100C160 122 146 118 120 118C94 118 80 122 72 100Z" fill="#fff"/>
<path d="M88 156Q96 168 108 170M152 154Q146 166 134 170" stroke="#e3ddd3" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M108 135Q120 148 132 135Z" fill="#8e2230"/>
<path d="M120 126C108 114 86 120 78 140C94 144 112 140 120 130C128 140 146 144 162 140C154 120 132 114 120 126Z" fill="#fff" stroke="#e3ddd3" stroke-width="2"/>
<circle cx="88" cy="112" r="10" fill="#ee8f80" opacity=".55"/><circle cx="152" cy="112" r="10" fill="#ee8f80" opacity=".55"/>
<ellipse cx="120" cy="115" rx="12" ry="10" fill="#e9967a"/>
<circle cx="101" cy="96" r="5" fill="#2b1d18"/><circle cx="103" cy="94" r="1.6" fill="#fff"/>
<circle cx="139" cy="96" r="5" fill="#2b1d18"/><circle cx="141" cy="94" r="1.6" fill="#fff"/>
<path d="M90 85Q101 77 112 84M128 84Q139 77 150 85" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M74 72C78 38 104 16 136 16C168 16 184 42 188 76L172 82C170 62 162 52 152 50C164 56 168 66 168 74Z" fill="#c4152b"/>
<rect x="68" y="62" width="104" height="21" rx="10.5" fill="#fff" stroke="#e3ddd3" stroke-width="2"/>
<circle cx="182" cy="85" r="13" fill="#fff" stroke="#e3ddd3" stroke-width="2"/><path d="M60 200Q38 232 82 218" fill="none" stroke="#a90f24" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/><circle cx="84" cy="217" r="14" fill="#2f6b47"/>
<path d="M176 198Q216 206 196 152" fill="none" stroke="#a90f24" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/>
<g class="lupa"><path d="M178 124L196 156" stroke="#6b3f1d" stroke-width="12" stroke-linecap="round"/>
<circle cx="155" cy="94" r="35" fill="#d8f0ff" opacity=".28"/>
<circle cx="150" cy="95" r="16" fill="#fff"/><circle cx="150" cy="96" r="10" fill="#2b1d18"/><circle cx="154" cy="92" r="3.5" fill="#fff"/>
<circle cx="155" cy="94" r="35" fill="none" stroke="#e9b032" stroke-width="8"/>
<path d="M133 78Q142 66 156 66" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/></g>
<circle cx="195" cy="152" r="15" fill="#2f6b47"/></svg>`, `<svg viewBox="0 0 250 260" xmlns="http://www.w3.org/2000/svg"><g><path d="M150 132C150 96 182 82 200 92L196 70Q210 80 224 68L218 94C246 112 246 176 226 214C206 240 160 232 150 204Z" fill="#8a5a2b"/>
<path d="M194 93L222 95" stroke="#f0b93a" stroke-width="7" stroke-linecap="round"/>
<g transform="rotate(-18 176 80)"><rect x="160" y="66" width="30" height="30" rx="3" fill="#1f8a55"/><path d="M175 66V96M160 80H190" stroke="#ffd65a" stroke-width="5"/></g>
<g transform="rotate(14 220 118)"><rect x="207" y="104" width="28" height="28" rx="3" fill="#e9b032"/><path d="M221 104V132M207 118H235" stroke="#c4152b" stroke-width="5"/></g></g><path d="M42 260C44 190 66 152 120 150C174 152 196 190 198 260Z" fill="#c4152b"/>
<path d="M108 160H132L134 260H106Z" fill="#f7f4ee"/>
<path d="M45 228Q120 242 195 228L197 250Q120 264 43 250Z" fill="#26211f"/><rect x="103" y="229" width="34" height="28" rx="5" fill="none" stroke="#f0b93a" stroke-width="7"/><ellipse cx="120" cy="100" rx="47" ry="46" fill="#f4c29c"/>
<path d="M72 100C62 130 66 160 82 168C84 182 100 188 108 182C114 194 130 194 136 182C148 188 162 178 160 166C176 156 178 128 168 100C160 122 146 118 120 118C94 118 80 122 72 100Z" fill="#fff"/>
<path d="M88 156Q96 168 108 170M152 154Q146 166 134 170" stroke="#e3ddd3" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M108 135Q120 148 132 135Z" fill="#8e2230"/>
<path d="M120 126C108 114 86 120 78 140C94 144 112 140 120 130C128 140 146 144 162 140C154 120 132 114 120 126Z" fill="#fff" stroke="#e3ddd3" stroke-width="2"/>
<circle cx="88" cy="112" r="10" fill="#ee8f80" opacity=".55"/><circle cx="152" cy="112" r="10" fill="#ee8f80" opacity=".55"/>
<ellipse cx="120" cy="115" rx="12" ry="10" fill="#e9967a"/>
<circle cx="101" cy="96" r="5" fill="#2b1d18"/><circle cx="103" cy="94" r="1.6" fill="#fff"/>
<circle cx="139" cy="96" r="5" fill="#2b1d18"/><circle cx="141" cy="94" r="1.6" fill="#fff"/>
<path d="M90 85Q101 77 112 84M128 84Q139 77 150 85" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M74 72C78 38 104 16 136 16C168 16 184 42 188 76L172 82C170 62 162 52 152 50C164 56 168 66 168 74Z" fill="#c4152b"/>
<rect x="68" y="62" width="104" height="21" rx="10.5" fill="#fff" stroke="#e3ddd3" stroke-width="2"/>
<circle cx="182" cy="85" r="13" fill="#fff" stroke="#e3ddd3" stroke-width="2"/><path d="M176 190Q198 178 182 152" fill="none" stroke="#a90f24" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/><circle cx="178" cy="147" r="15" fill="#2f6b47"/>
<g class="saludo"><path d="M62 194Q24 190 28 142" fill="none" stroke="#a90f24" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M26 141L58 137" stroke="#fff" stroke-width="13" stroke-linecap="round"/>
<g fill="#2f6b47"><circle cx="30" cy="120" r="17"/><path d="M42 122Q56 108 50 104Q42 102 34 114Z" stroke="#2f6b47" stroke-width="6" stroke-linejoin="round"/></g></g></svg>`];
  let turno = 0;
  const asomar = () => {
    if (!document.hidden) {
      const caja = document.createElement('div');
      caja.className = 'navidadAsoma';
      caja.setAttribute('aria-hidden','true');
      caja.innerHTML = dibujos[turno++ % dibujos.length];
      caja.addEventListener('animationend', e => { if (e.target === caja) caja.remove(); });
      document.body.appendChild(caja);
    }
    window.setTimeout(asomar, CADA);
  };
  window.setTimeout(asomar, PRIMERA);
})();
