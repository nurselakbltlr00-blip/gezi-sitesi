const $ = s => document.querySelector(s), hepsi = s => [...document.querySelectorAll(s)];
const sakin = matchMedia('(prefers-reduced-motion:reduce)').matches;
const rast = (a, b) => a + Math.random() * (b - a);
const PIR = 'M0 -14L1.7 -1.7L14 0L1.7 1.7L0 14L-1.7 1.7L-14 0L-1.7 -1.7Z';

// ---------- Düz taş çizimi: dış hattan yüzeyleri hesaplar ----------
const HAT = {
  yuvarlak: () => 1,
  damla: a => { const u = -Math.sin(a); return u > 0 ? .8 + .62 * u ** 5 : .8 + .06 * -u; },
  zumrut: a => { const c = Math.abs(Math.cos(a)) / .74, s = Math.abs(Math.sin(a)); return 1 / Math.max(c, s, (c + s) / 1.62); },
  markiz: a => 1 / Math.sqrt((Math.cos(a) / .56) ** 2 + Math.sin(a) ** 2) * (1 + .16 * Math.abs(Math.sin(a)) ** 12)
};
const TON = ['#ffffff', '#e6f5ff', '#c4e2f5', '#ead9ff', '#8fb4cd', '#ffffff', '#ffd3ea', '#d3ecfa', '#a3c9e0', '#fff3cf'];
function tas(tip, r = 50, renk = TON, pirilti = 3) {
  const f = HAT[tip], p = (adim, k) => { const a = adim * Math.PI / 8 - Math.PI / 2, m = f(a) * r * k; return (Math.cos(a) * m).toFixed(1) + ' ' + (Math.sin(a) * m).toFixed(1); };
  const O = i => p(i, 1), B = k => p(k * 2, .8), T = k => p(k * 2 + 1, .56), y = [];
  for (let k = 0; k < 8; k++) {
    y.push([B(k), O(2 * k), O(2 * k + 1)], [B(k), O(2 * k), O(2 * k - 1)], [T(k), B(k), O(2 * k + 1), B(k + 1)], [T(k - 1), T(k), B(k)]);
    y.push(['0 0', T(k), p(k * 2, .5)], ['0 0', T(k - 1), p(k * 2, .5)]);
  }
  return `<polygon points="${Array.from({length: 16}, (_, i) => O(i)).join(' ')}" fill="${renk[4]}"/>` +
    y.map((n, i) => `<polygon class="yuz" points="${n.join(' ')}" fill="${renk[(i * 7 + (i >> 2)) % 10]}" style="--h:${(.7 + i * 37 % 19 / 10).toFixed(1)}s;--g:-${(i * 53 % 29 / 10).toFixed(1)}s;--o:${(.25 + i % 4 * .15).toFixed(2)}"/>`).join('') +
    Array.from({length: pirilti}, (_, i) => { const a = i * 2.3 + .6, m = r * .62; return `<g transform="translate(${(Math.cos(a) * m * .8).toFixed(1)} ${(Math.sin(a) * m).toFixed(1)}) scale(${(r / 38).toFixed(2)})"><path class="pir" d="${PIR}" style="--h:${2.2 + i * .7}s;--g:-${i * 1.1}s"/></g>`; }).join('');
}
const metal = id => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop class="m1"/><stop class="m2" offset=".28"/><stop class="m3" offset=".5"/><stop class="m1" offset=".68"/><stop class="m2" offset="1"/></linearGradient></defs>`;
const tirnak = (r, id) => [45, 135, 225, 315].map(a => { const x = Math.cos(a * Math.PI / 180) * r * .93, y = Math.sin(a * Math.PI / 180) * r * .93; return `<circle cx="${x}" cy="${y}" r="5" fill="url(#${id})"/>`; }).join('');

// ---------- Takılar ----------
const TAKI = {
  yuzuk: () => `<svg viewBox="0 0 300 300" aria-hidden="true">${metal('my')}<circle cx="150" cy="188" r="82" fill="none" stroke="url(#my)" stroke-width="15"/>
    ${[-52, -38, -24, 24, 38, 52].map(a => { const t = (a - 90) * Math.PI / 180; return `<g transform="translate(${150 + Math.cos(t) * 82} ${188 + Math.sin(t) * 82})">${tas('yuvarlak', 8, TON, 0)}</g>`; }).join('')}
    <path d="M122 112L138 96H162L178 112L160 122H140Z" fill="url(#my)"/><g class="tas" transform="translate(150 72)">${tas('yuvarlak', 47)}${tirnak(47, 'my')}</g></svg>`,
  kolye: () => `<svg viewBox="0 0 300 300" class="sari" aria-hidden="true">${metal('mk')}<path d="M20 0Q40 150 150 168Q260 150 280 0" fill="none" stroke="url(#mk)" stroke-width="5" stroke-dasharray="7 3"/>
    <g class="sallan"><circle cx="150" cy="172" r="8" fill="none" stroke="url(#mk)" stroke-width="4"/><g class="tas" transform="translate(150 236)">${tas('damla', 40)}</g></g></svg>`,
  kupe: () => `<svg viewBox="0 0 300 300" aria-hidden="true">${metal('mu')}${[85, 215].map((x, i) => `<g transform="translate(${x} 50)">${tas('yuvarlak', 22, TON, 1)}</g><g class="sallan" style="animation-delay:-${i * .5}s"><path d="M${x} 74V132" stroke="url(#mu)" stroke-width="4" stroke-dasharray="6 3"/><path d="M${x} 74V132" stroke="#c3ccd6" stroke-width="2"/><g class="tas" transform="translate(${x} 195)">${tas('markiz', 60)}</g></g>`).join('')}</svg>`,
  bileklik: () => `<svg viewBox="0 0 300 300" class="gul" aria-hidden="true">${metal('mb')}<ellipse cx="150" cy="150" rx="122" ry="88" fill="none" stroke="url(#mb)" stroke-width="9"/>
    ${Array.from({length: 28}, (_, i) => { const a = i / 28 * Math.PI * 2, on = (Math.sin(a) + 1) / 2; return [on, `<g transform="translate(${150 + Math.cos(a) * 122} ${150 + Math.sin(a) * 88})">${tas('yuvarlak', 9 + on * 5, TON, i % 4 ? 0 : 1)}</g>`]; }).sort((a, b) => a[0] - b[0]).map(x => x[1]).join('')}</svg>`
};
hepsi('[data-taki]').forEach(e => e.insertAdjacentHTML('afterbegin', TAKI[e.dataset.taki]()));

// Dokunulan yerden parıltı saçılır
function sac(x, y, n = 22) {
  for (let i = 0; i < n; i++) {
    const k = document.createElement('i'), a = rast(0, 6.28), m = rast(50, 190); k.className = 'kiv';
    k.style.cssText = `left:${x}px;top:${y}px;--b:${rast(12, 42)}px;--c:${['#fff', '#bfe9ff', '#ffd0ea', '#fff2b8'][i % 4]};--dx:${Math.cos(a) * m}px;--dy:${Math.sin(a) * m}px;animation-delay:${rast(0, 160)}ms`;
    document.body.append(k); k.onanimationend = () => k.remove();
  }
}

// ---------- Ana sayfa: 3 boyutlu pırlanta ----------
const tuval = $('.vitrin canvas');
if (tuval) {
  const c = tuval.getContext('2d'), n3 = (r, a, y) => [Math.cos(a) * r, y, Math.sin(a) * r], P = Math.PI / 8, yuzler = [];
  // Yuvarlak pırlanta kesim: 57 yüzey (1 tabla, 32 üst, 24 alt)
  const O = i => n3(1, i * P, 0), B = k => n3(.8, k * 2 * P, .2), T = k => n3(.56, (k * 2 + 1) * P, .34), D = k => n3(.22, (k * 2 + 1) * P, -.68), U = [0, -.87, 0];
  yuzler.push([0, 1, 2, 3, 4, 5, 6, 7].map(T));
  for (let k = 0; k < 8; k++) yuzler.push([T(k - 1), T(k), B(k)], [T(k), B(k), O(2 * k + 1), B(k + 1)], [B(k), O(2 * k), O(2 * k + 1)], [B(k), O(2 * k), O(2 * k - 1)],
    [O(2 * k), D(k), U, D(k - 1)], [O(2 * k), O(2 * k + 1), D(k)], [O(2 * k), O(2 * k - 1), D(k - 1)]);
  const fark = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], nokta = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const normal = f => { const a = fark(f[1], f[0]), b = fark(f[2], f[0]); let n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const m = Math.hypot(...n), o = f.reduce((s, p) => [s[0] + p[0], s[1] + p[1], s[2] + p[2]], [0, 0, 0]); if (nokta(n, o) < 0) n = n.map(v => -v); return n.map(v => v / m); };
  const veri = yuzler.map(f => ({f, n: normal(f)}));
  let don = .3, egim = .62, hizY = .35, w, h, basili = false, sx, sy, gorunur = true, once = 0;
  const olc = () => { const d = Math.min(2, devicePixelRatio || 1); w = tuval.clientWidth; h = tuval.clientHeight; tuval.width = w * d; tuval.height = h * d; c.setTransform(d, 0, 0, d, 0, 0); };
  const cevir = p => { const x = p[0] * Math.cos(don) + p[2] * Math.sin(don), z = -p[0] * Math.sin(don) + p[2] * Math.cos(don);
    return [x, p[1] * Math.cos(egim) - z * Math.sin(egim), p[1] * Math.sin(egim) + z * Math.cos(egim)]; };
  // Sahte ışık odası: yön değiştikçe keskin aydınlık ve karanlık şeritler oluşur
  const isik = n => { const v = Math.sin(n[0] * 9 + n[1] * 5) * Math.sin(n[1] * 11 - n[2] * 4) * .5 + .5; return v * v * (3 - 2 * v); };
  const yildiz = (x, y, r, a) => { c.save(); c.translate(x, y); c.globalAlpha = a; c.globalCompositeOperation = 'lighter';
    const g = c.createRadialGradient(0, 0, 0, 0, 0, r * .6); g.addColorStop(0, '#ffffffcc'); g.addColorStop(1, '#ffc4e800'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r * .6, 0, 7); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); for (let i = 0; i < 8; i++) { const m = i % 2 ? r * .07 : r, t = i * Math.PI / 4; c.lineTo(Math.cos(t) * m, Math.sin(t) * m); } c.fill(); c.restore(); };
  const ciz = z => {
    const dt = Math.min(.05, (z - once) / 1000); once = z;
    if (!basili) { don += hizY * dt; hizY += (.35 - hizY) * dt; egim += (.62 + Math.sin(z / 2600) * .16 - egim) * dt * .8; }
    c.clearRect(0, 0, w, h);
    const genis = innerWidth >= 900, R = genis ? Math.min(w * .25, h * .42) : Math.min(w * .43, h * .3), cx = w * (genis ? .7 : .5), cy = h * (genis ? .47 : .57);
    // tabandaki renkli yansımalar
    c.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 12; i++) { const a = don * 1.4 + i * .53, x = cx + Math.cos(a) * R * (1 + i % 3 * .16), y = cy + R * .98 + Math.sin(a) * R * .15; c.fillStyle = `hsla(${i * 67 % 360},95%,72%,${.1 + .22 * (Math.sin(a * 3 + i) + 1) / 2})`; c.beginPath(); c.ellipse(x, y, R * .1, R * .022, 0, 0, 7); c.fill(); }
    c.globalCompositeOperation = 'source-over';
    const hazir = veri.map(v => { const n = cevir(v.n), q = v.f.map(cevir); return {n, q, on: n[2] > 0, z: q.reduce((s, p) => s + p[2], 0) / q.length}; }).sort((a, b) => a.on - b.on || a.z - b.z);
    const flas = [];
    hazir.forEach(({n, q, on}, i) => {
      const L = isik(n), ates = Math.sin(n[0] * 17 + n[1] * 13 + don * 2), renkli = Math.abs(ates) > .72;
      c.beginPath(); q.forEach(p => c.lineTo(cx + p[0] * R, cy - p[1] * R)); c.closePath();
      const ton = renkli ? ((n[0] + n[1]) * 420 + don * 90) % 360 : 204;
      c.fillStyle = `hsla(${ton},${renkli ? 88 : 48}%,${on ? 48 + L * 52 : 22 + L * 74}%,${on ? .3 + L * .42 : 1})`; c.fill();
      c.strokeStyle = `rgba(255,255,255,${on ? .55 : .25})`; c.lineWidth = on ? 1.1 : .7; c.stroke();
      if (L > .93) { const m = q.reduce((s, p) => [s[0] + p[0] / q.length, s[1] + p[1] / q.length], [0, 0]); flas.push([cx + m[0] * R, cy - m[1] * R, (L - .93) / .07]); }
    });
    flas.sort((a, b) => b[2] - a[2]).slice(0, 7).forEach(([x, y, g]) => yildiz(x, y, R * (.1 + g * .27), g));
    if (gorunur && !sakin) requestAnimationFrame(ciz);
  };
  tuval.onpointerdown = e => { basili = true; sx = e.clientX; sy = e.clientY; tuval.setPointerCapture(e.pointerId); };
  tuval.onpointermove = e => { if (!basili) return; const dx = e.clientX - sx, dy = e.clientY - sy; sx = e.clientX; sy = e.clientY; don -= dx * .01; hizY = Math.max(-5, Math.min(5, -dx * .35)); egim = Math.max(-.5, Math.min(1.5, egim + dy * .008)); if (sakin) ciz(once); };
  tuval.onpointerup = tuval.onpointercancel = () => basili = false;
  new IntersectionObserver(([x]) => { const e = gorunur; gorunur = x.isIntersecting; if (gorunur && !e && !sakin) requestAnimationFrame(ciz); }).observe(tuval);
  addEventListener('resize', () => { olc(); if (sakin) ciz(once); }); olc(); requestAnimationFrame(ciz);
}

// ---------- Koleksiyon: ışığı gezdir ----------
const oda = $('.oda');
if (oda) {
  const parca = hepsi('.parca');
  const aydinlat = (x, y) => {
    const r = oda.getBoundingClientRect(); oda.style.setProperty('--x', x - r.left + 'px'); oda.style.setProperty('--y', y - r.top + 'px');
    parca.forEach(p => { const k = p.getBoundingClientRect(), m = Math.hypot(k.left + k.width / 2 - x, k.top + k.height / 2 - y); p.style.setProperty('--l', Math.max(0, 1 - m / 900).toFixed(2)); });
  };
  let fare = false;
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { fare = true; aydinlat(e.clientX, e.clientY); } });
  const kay = () => fare || aydinlat(innerWidth / 2, innerHeight / 2);
  addEventListener('scroll', kay, {passive: true}); addEventListener('resize', kay); kay();
  oda.onclick = e => { const p = e.target.closest('.parca'); if (!p) return; const k = p.querySelector('svg').getBoundingClientRect(); sac(e.clientX || k.left + k.width / 2, e.clientY || k.top + k.height / 2); };
}

// Seçenek grupları (tek seçim)
const grup = (kok, fn) => kok && kok.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; kok.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); fn(b); });

// ---------- Tasarla ----------
const halka = $('#yuzuk');
if (halka) {
  const d = {kesim: 'yuvarlak', ad: 'Yuvarlak', metal: '', mad: 'platin', kr: 1};
  hepsi('#kesim button').forEach(b => b.insertAdjacentHTML('afterbegin', `<svg viewBox="-60 -60 120 120" aria-hidden="true">${tas(b.dataset.k, 48, TON, 0)}</svg>`));
  const ciz = yeni => {
    halka.setAttribute('class', d.metal);
    if (yeni) $('#ust').innerHTML = tas(d.kesim, 50) + (d.kesim === 'yuvarlak' ? tirnak(50, 'mt') : '');
    const s = .78 * Math.cbrt(d.kr), alt = {yuvarlak: 50, damla: 42, zumrut: 50, markiz: 56}[d.kesim];
    $('#ust').style.transform = `translate(200px,${132 - alt * s}px) scale(${s})`;
    $('#krd').textContent = d.kr.toFixed(2).replace('.', ',') + ' karat';
    $('#ozet').textContent = `${d.ad} kesim, ${d.kr.toFixed(2).replace('.', ',')} karat, ${d.mad}.`;
  };
  const patla = () => { const k = $('#ust').getBoundingClientRect(); sac(k.left + k.width / 2, k.top + k.height / 2, 14); };
  grup($('#kesim'), b => { d.kesim = b.dataset.k; d.ad = b.textContent.trim(); ciz(true); patla(); });
  grup($('#metal'), b => { d.metal = b.dataset.m; d.mad = b.dataset.ad; ciz(); });
  $('#karat').oninput = e => { d.kr = +e.target.value; ciz(); };
  $('#yazi').oninput = e => $('#kazi').textContent = e.target.value;
  ciz(true);
}

// ---------- Rehber: 4C ----------
const profil = $('#profil');
if (profil) {
  const K = {
    ideal: [181, 'M150 5V138H250V5', 'İyi oranlı taşta ışık alttaki yüzeylerden iki kez yansıyıp yukarı, gözüne döner.'],
    sig: [145, 'M150 5V120L168 235', 'Taş çok sığsa ışık alttan kaçar. Taş geniş görünür ama ortası sönük kalır.'],
    derin: [245, 'M150 5V170L237 190L345 222', 'Taş çok derinse ışık yandan kaçar. Ağır olduğu hâlde üstten küçük ve koyu görünür.']
  };
  const kes = b => { const [u, yol, s] = K[b]; profil.setAttribute('d', `M100 95L145 60H255L300 95L200 ${u}ZM100 95H300`); $('#isin').setAttribute('d', yol); $('#kess').textContent = s; };
  grup($('#oran'), b => kes(b.dataset.o)); kes('ideal');

  const renkler = 'DEFGHIJKLMNOPQRSTUVWXYZ';
  $('#rtas').innerHTML = tas('yuvarlak', 90);
  const boya = i => { const t = i / 22; $('#rfiltre').style.fillOpacity = t * .62; $('#rd').textContent = renkler[i];
    $('#rs').textContent = i < 3 ? 'Renksiz. En nadir grup.' : i < 7 ? 'Renksize yakın. Yan yana koymadan fark etmek zor.' : i < 10 ? 'Hafif sıcak ton. Sarı altında çok az belli olur.' : 'Sarımsı ton çıplak gözle görülür.'; };
  $('#renk').oninput = e => boya(+e.target.value); boya(0);

  const B = {
    fl: [0, 'FL: 10 kat büyütmede bile iç ve dış kusur görünmez. Çok nadirdir.'], vvs: [2, 'VVS: çok çok küçük izler. Uzman bile 10 kat büyütmede zor bulur.'],
    vs: [5, 'VS: küçük izler. Büyüteçle görülür, gözle görülmez.'], si: [9, 'SI: büyüteçle kolay görülür, bazen göze de çarpar.'], i: [16, 'I: izler çıplak gözle seçilir ve parlaklığı azaltabilir.']
  };
  $('#btas').innerHTML = tas('yuvarlak', 90, TON, 1);
  const leke = k => { const [n, s] = B[k]; $('#izler').innerHTML = Array.from({length: n}, (_, i) => { const a = i * 2.4 + 1, m = 14 + i * 47 % 58, b = k === 'i' ? 5 : k === 'si' ? 3.2 : 1.9; return `<path d="M0 -${b}L${b * .5} 0L0 ${b}L-${b * .6} 0Z" transform="translate(${Math.cos(a) * m} ${Math.sin(a) * m}) rotate(${i * 40})" fill="#2c0519"/>`; }).join(''); $('#bs').textContent = s; };
  grup($('#ber'), b => leke(b.dataset.b)); leke('fl');

  $('#ktas').innerHTML = tas('yuvarlak', 50);
  const tart = v => { const mm = 6.5 * Math.cbrt(v); $('#ktas').style.transform = `scale(${mm * 11 / 100})`; $('#kd').textContent = v.toFixed(2).replace('.', ',') + ' karat';
    $('#ks').textContent = `${(v * .2).toFixed(2).replace('.', ',')} gram ağırlığında, yaklaşık ${mm.toFixed(1).replace('.', ',')} mm çapında.`; };
  $('#kar').oninput = e => tart(+e.target.value); tart(1);
}

// ---------- İletişim: alanlar doldukça kutu açılır ----------
const form = $('form');
if (form) {
  const kutu = $('.kutu');
  $('#kutas').innerHTML = metal('mf') + `<path d="M108 215A46 46 0 0 1 192 215" fill="none" stroke="url(#mf)" stroke-width="10"/><path d="M130 180L142 164H158L170 180Z" fill="url(#mf)"/><g transform="translate(150 132)">${tas('yuvarlak', 42)}</g>`;
  const yenile = () => kutu.style.setProperty('--ac', [form.ad, form.eposta, form.mesaj].filter(a => a.value.trim() && a.checkValidity()).length / 3);
  const kutla = () => { const k = kutu.getBoundingClientRect(); sac(k.left + k.width / 2, Math.max(120, k.top + k.height * .4), 50); };
  form.oninput = yenile; yenile();
  form.onsubmit = async e => {
    e.preventDefault(); const dugme = form.querySelector('button'), soz = $('#sonuc2');
    dugme.disabled = true; soz.textContent = 'Gönderiliyor…';
    try {
      // Netlify Forms: site yayındayken mesajlar Netlify panelindeki Forms bölümüne düşer
      const y = await fetch('/', {method: 'POST', headers: {'Content-Type': 'application/x-www-form-urlencoded'}, body: new URLSearchParams(new FormData(form)).toString()});
      if (!y.ok) throw 0;
      soz.textContent = 'Mesajın gönderildi, teşekkürler.'; kutla(); form.reset(); yenile();
    } catch { soz.textContent = 'Mesaj gönderilemedi. Form, site Netlify’da yayınlanıp form algılama açılınca çalışır.'; }
    dugme.disabled = false;
  };
}
