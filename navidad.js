/* Navidad Sucrédito: animación decorativa no intrusiva */
(() => {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (document.getElementById('navidadOverlay')) return;
  const layer = document.createElement('div');
  layer.id = 'navidadOverlay';
  layer.setAttribute('aria-hidden','true');
  layer.innerHTML = `<svg class="navidadSanta" viewBox="0 0 1000 360" role="presentation" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="sleighRed" x1="0" y1="0" x2="0.8" y2="1"><stop stop-color="#fa5145"/><stop offset=".55" stop-color="#d7192d"/><stop offset="1" stop-color="#a80d22"/></linearGradient>
    <linearGradient id="santaRed" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f34a43"/><stop offset="1" stop-color="#bd1028"/></linearGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffe36b"/><stop offset="1" stop-color="#d99a19"/></linearGradient>
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <!-- riendas -->
    <path d="M510 176 C625 125 696 132 785 151" fill="none" stroke="#49342e" stroke-width="7"/>
    <path d="M506 190 C625 153 701 164 792 179" fill="none" stroke="#49342e" stroke-width="5"/>
    <!-- reno -->
    <g transform="translate(690 42)">
      <path d="M90 111 C125 69 195 68 243 101 L278 135 C294 153 286 184 263 194 L197 204 C154 205 118 180 90 151Z" fill="#c96b37" stroke="#743d2b" stroke-width="7"/>
      <path d="M244 115 C263 83 298 65 337 79 L370 102 L356 137 L307 151 L272 147Z" fill="#d77a42" stroke="#743d2b" stroke-width="7"/>
      <path d="M348 99 Q372 82 392 97 L399 119 Q380 135 354 128Z" fill="#f0bd91" stroke="#743d2b" stroke-width="6"/>
      <path d="M274 85 Q255 40 270 13 M282 81 Q300 38 321 28 M269 18 L252 2 M321 29 L338 8" fill="none" stroke="#49352d" stroke-width="10"/>
      <path d="M290 80 Q302 50 315 48 M314 48 L328 31" fill="none" stroke="#49352d" stroke-width="7"/>
      <path d="M116 184 L102 277 Q99 294 117 296 L129 294 L155 200 M211 194 L225 274 Q229 292 246 289 L256 284 L248 188 M275 183 L305 257 Q312 275 329 267 L337 259 L306 164" fill="#c96b37" stroke="#743d2b" stroke-width="8"/>
      <path d="M99 291 L127 291 L126 305 L100 305Z M226 284 L253 282 L260 296 L231 301Z M309 261 L335 252 L345 265 L319 276Z" fill="#282b2b" stroke="#282b2b" stroke-width="4"/>
      <path d="M126 117 Q154 97 180 111 M151 145 Q176 156 196 145" fill="none" stroke="#f5c29a" stroke-width="7"/>
      <path d="M286 105 Q299 91 314 102" fill="none" stroke="#422d27" stroke-width="7"/>
      <circle cx="316" cy="111" r="6" fill="#241e1d" stroke="none"/>
      <circle cx="390" cy="119" r="12" fill="#d7192d" stroke="#a80d22" stroke-width="4"/>
      <path d="M270 157 Q299 176 329 156 L347 166 Q326 191 290 187Z" fill="#d7192d" stroke="#8e1424" stroke-width="5"/>
      <circle cx="339" cy="173" r="9" fill="url(#gold)" stroke="#9c6715" stroke-width="3"/>
      <path d="M162 102 Q177 91 190 101 M185 101 Q198 91 208 102" fill="none" stroke="#f1c79f" stroke-width="5"/>
    </g>
    <!-- trineo y patines -->
    <path d="M56 235 Q155 277 294 242 L363 206 Q390 194 414 216 L388 249 Q267 310 112 275 Q72 265 56 235Z" fill="url(#sleighRed)" stroke="#8d1020" stroke-width="8"/>
    <path d="M76 263 Q184 316 331 269 Q382 252 405 218" fill="none" stroke="url(#gold)" stroke-width="13"/>
    <path d="M89 302 Q209 347 369 299 Q424 282 447 237" fill="none" stroke="#293b43" stroke-width="12"/>
    <path d="M89 302 Q209 347 369 299 Q424 282 447 237" fill="none" stroke="#d9a52d" stroke-width="5"/>
    <path d="M116 230 Q95 201 110 175 L132 145" fill="none" stroke="#f5bd32" stroke-width="13"/>
    <!-- bolsa y regalos -->
    <path d="M96 160 Q82 107 130 92 Q184 77 228 119 L257 169 L236 199 L116 194Z" fill="#202a2c" stroke="#111b20" stroke-width="8"/>
    <path d="M117 119 Q164 139 235 120" fill="none" stroke="#5a4540" stroke-width="7"/>
    <path d="M139 87 L184 53 L220 91 L207 135 L148 130Z" fill="#e7a51f" stroke="#8e5d13" stroke-width="6"/>
    <path d="M184 53 L185 131 M139 104 L218 101" stroke="#d7192d" stroke-width="9"/>
    <path d="M174 54 Q145 24 136 47 Q132 68 184 67 Q216 28 197 25 Q180 23 174 54Z" fill="none" stroke="#d7192d" stroke-width="7"/>
    <path d="M215 101 L255 72 L289 107 L278 145 L226 145Z" fill="#e03c37" stroke="#8f1520" stroke-width="6"/>
    <path d="M252 74 L251 145 M216 119 L282 116" stroke="#f6d75c" stroke-width="8"/>
    <path d="M244 75 Q226 49 215 65 Q209 83 251 86 Q282 54 264 49 Q249 46 244 75Z" fill="none" stroke="#f6d75c" stroke-width="7"/>
    <!-- Papá Noel -->
    <path d="M278 165 Q288 119 339 113 Q393 111 423 151 L445 220 Q413 249 336 237 Q287 226 269 199Z" fill="url(#santaRed)" stroke="#8f1022" stroke-width="8"/>
    <path d="M290 200 Q351 225 431 201 L441 224 Q359 256 281 220Z" fill="#fff4df" stroke="#e1d4c4" stroke-width="5"/>
    <path d="M349 142 L368 207" stroke="#f9e5c6" stroke-width="11"/>
    <rect x="354" y="177" width="38" height="27" rx="5" fill="#252728" stroke="#e4b13b" stroke-width="6"/>
    <rect x="367" y="183" width="12" height="14" rx="2" fill="url(#gold)"/>
    <path d="M302 174 Q277 186 263 211 L280 226 Q315 215 333 193" fill="#d7192d" stroke="#8f1022" stroke-width="8"/>
    <path d="M261 210 Q251 225 270 236 Q287 243 299 224 L284 207Z" fill="#fff2dc" stroke="#dfd4c8" stroke-width="5"/>
    <path d="M411 166 Q448 168 461 190 L447 208 Q423 199 405 190" fill="#d7192d" stroke="#8f1022" stroke-width="8"/>
    <path d="M447 190 Q465 190 469 208 Q465 225 446 218 L434 204Z" fill="#efbd91" stroke="#9b6045" stroke-width="5"/>
    <path d="M292 111 Q288 68 327 51 Q369 33 402 62 Q424 81 409 119 L387 142 L318 139Z" fill="#efbd91" stroke="#9b6045" stroke-width="6"/>
    <path d="M299 104 Q304 61 349 56 Q393 51 414 85 Q419 100 410 111 Q386 96 367 105 Q342 120 299 104Z" fill="#e6e0d5" stroke="#cfc7ba" stroke-width="5"/>
    <path d="M294 82 Q281 37 322 17 Q373 -3 411 28 Q432 48 414 82 Q384 62 351 76 Q322 88 294 82Z" fill="url(#santaRed)" stroke="#9f1020" stroke-width="7"/>
    <path d="M294 81 Q348 99 414 77" fill="none" stroke="#fff4df" stroke-width="17"/>
    <circle cx="414" cy="30" r="17" fill="#fff4df" stroke="#e1d7ca" stroke-width="5"/>
    <path d="M316 120 Q335 150 366 125 Q360 164 336 164 Q316 151 316 120Z" fill="#fff8eb" stroke="#e5ddd2" stroke-width="5"/>
    <path d="M350 126 Q365 117 379 126 Q367 139 350 126Z" fill="#fff8eb"/>
    <circle cx="354" cy="101" r="5" fill="#29201e" stroke="none"/>
    <path d="M368 116 Q380 124 391 113" fill="none" stroke="#8d4638" stroke-width="5"/>
    <path d="M383 129 Q401 138 411 122" fill="none" stroke="#fff8eb" stroke-width="12"/>
    <path d="M306 150 Q326 168 347 153" fill="none" stroke="#fff8eb" stroke-width="10"/>
    <!-- detalles festivos -->
    <path d="M174 225 l7 15 16 6-16 6-7 15-6-15-16-6 16-6Z" fill="#fff2c2"/>
    <path d="M223 239 l4 9 10 4-10 4-4 10-4-10-10-4 10-4Z" fill="#fff2c2"/>
    <path d="M325 26 l4 9 10 4-10 4-4 10-4-10-10-4 10-4Z" fill="#ffe06a"/>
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