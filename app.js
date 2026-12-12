/* ==========================================================
   Meridian Capital Ventures — The Ribbon
   Plain JavaScript, CSS 3D transforms. No libraries.
   ========================================================== */
(() => {
  'use strict';

  /* ---------- Content: edit these constants ---------- */

  const EMAIL = 'labrew@meridiancapventures.com';

  // Booking page link (Google Calendar appointment schedule, Calendly…).
  // Paste it between the quotes, starting with https://, and "Book a call"
  // appears in the Let's talk card. Empty = hidden.
  const BOOKING_URL = 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ04vUHVhbYwh0M8azNDp813m-KE5oqdG3VQWHfyQ6RMxQ3GGPQ7TXXoWFEVm2G707jKvwwx4nId';

  // Change the foundation's name here only.
  const COURSEY_NAME = 'The Coursey Foundation';

  const STATS = [
    { n: 7, label: 'ventures' },
    { n: 4, label: 'cities' },
  ];

  // The team, shown in the About dialog. Add people here.
  const TEAM = [
    // Alphabetical by last name.
    { name: 'Ernest Coursey Jr.', role: 'Chief Operating Officer', focus: 'Operations & partnerships', email: 'ernestjr@meridiancapventures.com' },
    { name: 'Matt Michael', role: 'Chief Strategy Officer', focus: 'Legal & strategic leadership', email: 'matt@meridiancapventures.com' },
    { name: 'LaBrew Solomon II', role: 'Chief Creative Officer', focus: 'Design, brand & technology', email: EMAIL },
  ];

  const CITIES = ['Harlem', 'Washington, D.C.', 'Richmond', 'Atlantic City'];

  // url: the property's own site. null = no public page yet;
  // a null url opens the property's detail card instead.
  const VENTURES = [
    { no: '01', code: 'HFAS', place: ['Harlem', 'New York'], title: 'HFAS', full: 'Harlem Fine Arts Show', tag: 'Fine art · Harlem',
      desc: 'The Harlem Fine Arts Show. HFAS19 opens at The Glasshouse NYC, February 19–21, 2027. This year’s theme is Art For Innovation.',
      url: 'https://hfas.org',
      photos: [
        { src: 'hfas/gallery-talk.jpg', alt: 'A gallery talk at the Harlem Fine Arts Show', pos: '50% 6%' },
        { src: 'hfas/save-the-dates.jpg', alt: 'HFAS19 save-the-dates flyer, February 19–21, 2027', pos: '50% 28%' },
      ],
      strip: { src: 'hfas/banner.jpg', alt: 'Harlem Fine Arts Show, February 19–21, 2027, The Glasshouse, New York' },
      facts: [['Where', 'Harlem, NYC'], ['Next', 'HFAS19 · Feb 19–21, 2027'], ['Venue', 'The Glasshouse NYC'], ['Theme', 'Art For Innovation']] },
    { no: '02', code: 'DVHR', place: ['Atlantic City', 'New Jersey'], title: 'Diving Horse', full: 'Diving Horse Music & Arts Festival', tag: 'Festival · Atlantic City',
      desc: 'A music and arts festival coming to Atlantic City in 2028.',
      url: null, // add 'https://divinghorsefestival.com' when the site opens
      photos: [
        { src: 'diving-horse/app.jpg', alt: 'The Diving Horse festival app on a phone', pos: '50% 35%' },
      ],
      facts: [['Where', 'Atlantic City, NJ'], ['When', '2028'], ['What', 'Music & arts festival']] },
    { no: '03', code: 'SION', place: ['Richmond', 'Virginia'], title: 'Send It On', full: 'Send It On · Mural Project', tag: 'Public art · Richmond',
      desc: 'A permanent mural for Richmond, Virginia. In development.',
      url: null,
      facts: [['Where', 'Richmond, VA'], ['What', 'Permanent public mural'], ['Status', 'In development'], ['Launch', 'To be announced']] },
    { no: '04', code: 'PRMA', place: ['Washington', 'D.C.'], title: 'Prima', full: 'Prima DC', tag: 'Hospitality · Washington, D.C.',
      desc: 'A lounge and restaurant in Washington, D.C., with reservations, happy hour and private events.',
      url: 'https://www.prima-dc.com',
      photos: [
        { src: 'prima/interior.jpg', alt: 'Inside Prima, lit in blue and violet', pos: '50% 50%', logo: 'prima/logo-white.png' },
        { src: 'prima/cocktail-32.jpg', alt: 'A smoked cocktail under a glass cloche at Prima', pos: '50% 55%' },
        { src: 'prima/cocktail-04.jpg', alt: 'A Prima cocktail with roses', pos: '50% 50%' },
        { src: 'prima/cocktail-61.jpg', alt: 'A grapefruit cocktail at Prima', pos: '50% 50%' },
        { src: 'prima/cocktail-hh.jpg', alt: 'A Prima happy-hour cocktail being finished', pos: '50% 45%' },
      ],
      facts: [['Where', 'Washington, D.C.'], ['What', 'Lounge & restaurant'], ['Book', 'Reservations · Private events']] },
    { no: '05', code: 'SLVR', place: ['Richmond', 'Virginia'], title: 'Silvertone', full: 'Silvertone Design Co.', tag: 'Design · Richmond',
      desc: 'A Richmond design studio for digital products, UX/UI and brand identity.',
      url: 'https://silvertonedesignco.com',
      photos: [
        { src: 'silvertone/museum-app.jpg', alt: 'A museum app designed by Silvertone, shown on a phone in a gallery', pos: '50% 50%' },
        { src: 'silvertone/music-app.jpg', alt: 'A music player app designed by Silvertone', pos: '50% 40%' },
        { src: 'silvertone/diving-horse-app.jpg', alt: 'The Diving Horse festival app, designed by Silvertone', pos: '50% 35%' },
        { src: 'silvertone/earthie-can.jpg', alt: 'An Earthie can, packaging by Silvertone', pos: '50% 40%' },
      ],
      facts: [['Where', 'Richmond, VA'], ['What', 'Design studio'], ['Focus', 'Digital products · UX/UI'], ['Also', 'Brand identity']] },
    { no: '06', code: 'ERTH', place: ['Drink brand', 'Coming soon'], title: 'Earthie', full: 'Earthie', tag: 'Product · Coming soon',
      desc: 'A new drink brand. Coming soon.',
      url: 'https://drinkearthie.com',
      photos: [
        { src: 'earthie/can.jpg', alt: 'An Earthie can standing in water', pos: '50% 40%' },
      ],
      facts: [['What', 'Drink brand'], ['Status', 'Coming soon'], ['Site', 'drinkearthie.com'], ['Design', 'Silvertone Design Co.']] },
    { no: '07', code: 'CRSY', place: ['Atlantic City', 'New Jersey'], title: 'Coursey', full: COURSEY_NAME, tag: 'Nonprofit · Atlantic City',
      desc: 'A nonprofit honoring Ernest D. Coursey Sr. and his lifetime of service to Atlantic City.',
      url: null,
      facts: [['Where', 'Atlantic City, NJ'], ['What', 'Nonprofit'], ['Honoring', 'Ernest D. Coursey Sr.']] },
  ];

  const ABOUT = 'Meridian Capital Ventures develops and produces cultural properties, from the nation’s largest celebration of African diasporic art to festivals, public art, hospitality and consumer brands. We partner with founders, estates and institutions, and build for the long run.';
  const PROCESS = 'Listen first. Build the partnership around what the property needs. Produce it. Then stay for the next one.';
  const CAPABILITIES = ['Production', 'Sponsorship and partnerships', 'Programming', 'Brand and identity', 'Experience design', 'Product design', 'Venture development', 'Narrative capture'];
  const CONTACT = 'Have a property worth building? Let’s talk.';

  const statLine = STATS.map(s => `${s.n} ${s.label}`).join(' · ');
  const ABOUT_INFO = {
    about:        { label: 'About', title: 'We build culture that lasts', desc: 'Venture development and production for culture’s defining properties.' },
    numbers:      { label: 'Numbers', title: statLine, desc: `${CITIES.join(', ')}.` },
    process:      { label: 'Process', title: 'Listen first.', desc: 'Build the partnership around what the property needs. Produce it. Then stay for the next one.' },
    capabilities: { label: 'Capabilities', title: 'What we do', desc: 'Production, partnerships, programming, brand, experience and product design, venture development and narrative capture.' },
  };

  /* ---------- The ribbon: 22 rows, one or two tiles each ---------- */

  const V = (v, style, p = {}) => ({ kind: 'venture', v, style, ...p });
  const A = (type, style, p = {}) => ({ kind: 'about', type, style, ...p });
  const C = (style, p = {}) => ({ kind: 'contact', style, ...p });

  const ROWS = [
    // Ventures in order, 01 to 07, then the studio and contact tiles.
    // 01 · Harlem Fine Arts Show
    [V(0, 'event', { bar: ['Harlem', 'Feb 2027'], lines: ['Harlem', 'Fine Arts', 'Show', 'Nº 19'], bg: 'red' })],
    [V(0, 'serif', { label: 'HFAS19 theme', title: 'Art For Innovation', bg: 'pinkL' }), V(0, 'photo', { ph: 1, label: 'Feb 19–21, 2027' })],
    [V(0, 'stack', { word: 'HFAS20', dot: 'red' })],
    [V(0, 'num', { num: '19', label: 'Fine Arts Show', bg: 'orange' }), V(0, 'photo', { ph: 0, label: 'HFAS · Gallery talks' })],
    // 02 · Diving Horse
    [V(1, 'flame', { label: 'Music & Arts · AC', word: 'Diving Horse' })],
    [V(1, 'photo', { ph: 0, label: 'Diving Horse · App' }), V(1, 'serif', { label: 'Festival · 2028', title: 'Diving Horse', bg: 'pinkL' })],
    // 03 · Send It On
    [V(2, 'stack', { word: 'Send it on', dot: 'yellow' })],
    [V(2, 'brand', { word: 'Mural', bg: 'red', label: 'Send It On · Richmond', line: 'A permanent mural, in development' })],
    [V(2, 'sticker', { pill: 'Send It On' }), A('numbers', 'num', { stat: 0, bg: 'blue' })],
    // 04 · Prima DC
    [V(3, 'photo', { ph: 0, label: 'Lounge · Washington, D.C.' })],
    [V(3, 'photo', { ph: 1, label: 'Prima · Cocktails' }), A('process', 'serif', { label: 'Process', title: 'Listen first.', bg: 'limeL' })],
    // 05 · Silvertone Design Co.
    [V(4, 'brand', { word: 'Silvertone', bg: 'blue', label: 'Silvertone Design Co. · RVA', line: 'Design for digital products' })],
    [V(4, 'serif', { label: 'Studio · Richmond', title: 'The solution is always there.', bg: 'blueL' }), V(4, 'photo', { ph: 0, label: 'Silvertone · Product design' })],
    // 06 · Earthie
    [V(5, 'brand', { word: 'Earthie', bg: 'green', label: 'Earthie · Drink brand', line: 'Coming soon' })],
    [V(5, 'photo', { ph: 0, label: 'Earthie · Coming soon' })],
    // 07 · The Coursey Foundation
    [V(6, 'stack', { word: 'Coursey', dot: 'lime' })],
    [V(6, 'ticket', { title: 'Coursey Benefit' }), A('numbers', 'num', { stat: 1, bg: 'red' })],
    [V(6, 'event', { bar: ['Atlantic City', 'Nonprofit'], lines: ['Ernest D.', 'Coursey', 'Sr.', 'Legacy'], bg: 'green' })],
    // Studio and contact
    [A('about', 'serif', { label: 'Meridian Capital Ventures', title: 'We produce culture that lasts.', bg: 'cream' })],
    [A('about', 'logo'), C('ticket', { title: 'Let’s talk', no: 'Nº 000' })],
    [A('capabilities', 'tags')],
    [C('brand', { word: 'Let’s talk', bg: 'orange', label: 'Have a property worth building?', line: 'Write to us.' })],
  ];

  const N = ROWS.length;                 // 22
  const STEP = 360 / N;                  // degrees per row
  const ROW_H = 124, GAP = 22;   // the gap holds each tile's code label
  const RADIUS = (N * (ROW_H + GAP)) / (2 * Math.PI); // ≈ 455px

  const CALM = 7;        // deg/s
  const INTRO = 160;     // deg/s
  const HOVER = 0.5;     // deg/s, almost a stop

  /* ---------- Helpers ---------- */

  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad2 = n => String(n).padStart(2, '0');
  const mailto = `mailto:${EMAIL}`;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const phoneMQ = matchMedia('(max-width: 700px)');
  const narrowMQ = matchMedia('(max-width: 1100px)');
  const col = c => `var(--${c})`;

  // Font size that fits a word of `len` characters across the poster width.
  const fit = (len, maxCqh, ratio = .72, widthCqw = 88) =>
    `min(${maxCqh}cqh, ${(widthCqw / (Math.max(len, 1) * ratio)).toFixed(2)}cqw)`;

  /* ---------- A pebble path (unit size), used for outlines ---------- */

  const PEBBLE = 'M0.06,-1 C0.62,-0.98 1.02,-0.52 1,0.06 C0.98,0.62 0.58,0.98 -0.02,0.96 C-0.64,0.94 -1.02,0.56 -0.98,-0.04 C-0.94,-0.6 -0.5,-1.02 0.06,-1 Z';

  // Embossed pebble pattern for "sticker" tiles.
  const pebbleUses = [[32, 34, 22, 19, -14], [86, 26, 12, 10, 0], [84, 80, 26, 22, 18], [28, 92, 10, 9, 0]]
    .map(([x, y, sx, sy, r]) => `<path d="${PEBBLE}" transform="translate(${x} ${y}) rotate(${r}) scale(${sx} ${sy})" vector-effect="non-scaling-stroke"/>`).join('');
  const PATTERN = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><g fill="none" stroke-width="2">
    <g stroke="rgba(0,0,0,.16)" transform="translate(1 1.4)">${pebbleUses}</g>
    <g stroke="rgba(255,255,255,.95)">${pebbleUses}</g></g></svg>`;
  document.documentElement.style.setProperty('--pebbles', `url("data:image/svg+xml,${encodeURIComponent(PATTERN)}")`);

  // Small graphic stickers (compass, brush, note, ticket, mic, star), one tile repeated.
  const STICKERS = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 168 120">
    <g stroke="#0d0d0d" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
      <ellipse cx="32" cy="30" rx="15" ry="11" fill="#3fd13f" stroke="none" transform="rotate(-20 32 30)"/>
      <circle cx="26" cy="26" r="15" fill="#fff"/>
      <path d="M26 14 L30 26 L26 38 L22 26 Z" fill="#ff3b1f"/>
      <circle cx="26" cy="26" r="2" fill="#0d0d0d" stroke="none"/>
      <g transform="rotate(35 86 26)">
        <rect x="83" y="14" width="6" height="22" rx="2" fill="#ffe23a"/>
        <rect x="82" y="34" width="8" height="5" fill="#bfc3cc"/>
        <path d="M82 39 h8 l-1 9 q-3 4 -6 0 Z" fill="#2d5bff"/>
      </g>
      <path d="M140 14 v20" fill="none"/>
      <path d="M140 14 q10 2 12 10" fill="none"/>
      <ellipse cx="135" cy="35" rx="6" ry="4.5" fill="#0d0d0d" transform="rotate(-20 135 35)"/>
      <g transform="rotate(-12 28 86)">
        <path d="M10 76 h36 v6 a4 4 0 0 0 0 8 v6 h-36 v-6 a4 4 0 0 0 0 -8 Z" fill="#ffe23a"/>
        <path d="M34 77 v18" stroke-dasharray="2 3" fill="none"/>
      </g>
      <rect x="78" y="72" width="12" height="18" rx="6" fill="#ff8fc8"/>
      <path d="M73 84 q0 11 11 11 q11 0 11 -11 M84 95 v7 M78 102 h12" fill="none"/>
      <path d="M140 72 l4.8 9.7 10.7 1.6 -7.7 7.5 1.8 10.6 -9.6 -5 -9.6 5 1.8 -10.6 -7.7 -7.5 10.7 -1.6 Z" fill="#ff6a1f"/>
    </g></svg>`;
  document.documentElement.style.setProperty('--stickers', `url("data:image/svg+xml,${encodeURIComponent(STICKERS)}")`);

  const orbitSVG = () => `<svg class="orbit-svg" viewBox="-1.6 -1.3 3.2 2.6" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    ${[1.45, 1.12, 0.82].map(s => `
      <path d="${PEBBLE}" transform="translate(.37 .115) rotate(-18) scale(${s} ${s * .82})" class="o-dark"/>
      <path d="${PEBBLE}" transform="translate(.35 .095) rotate(-18) scale(${s} ${s * .82})" class="o-light"/>`).join('')}
  </svg>`;

  /* ---------- Poster markup ---------- */

  function poster(t) {
    const cap = s => `<p class="p-cap">${esc(s)}</p>`;
    switch (t.style) {
      case 'stack': {
        const w = esc(t.word);
        return `<div class="poster p-stack" style="--fs:${fit(t.word.length, 22, .74, 84)}">
          ${[0, 1, 2, 3].map(() => `<p class="ln">${w}</p>`).join('')}
          <span class="corner-dot" style="background:${col(t.dot || 'red')}"></span></div>`;
      }
      case 'flame':
      case 'chrome':
        return `<div class="poster p-${t.style}" style="--fs:${fit(t.word.length, 30, .74, 88)}">
          ${cap(t.label)}<p class="word">${esc(t.word)}</p></div>`;
      case 'sticker':
        return `<div class="poster p-sticker"><span class="pill-label">${esc(t.pill)}</span></div>`;
      case 'event': {
        const longest = Math.max(...t.lines.map(l => l.length));
        return `<div class="poster p-event" style="--bg-c:${col(t.bg)};--fs:${fit(longest, 17, .7, 90)}">
          <div class="bar">${cap(t.bar[0])}${cap(t.bar[1])}</div>
          <div class="lines">${t.lines.map(l => `<p class="ln">${esc(l)}</p>`).join('')}</div></div>`;
      }
      case 'brand':
        return `<div class="poster p-brand">
          <div class="head" style="--bg-c:${col(t.bg)};--fs:${fit(t.word.length, 44, .74, 90)}"><p class="word">${esc(t.word)}</p></div>
          <div class="foot-b">${cap(t.label)}<p class="serif-line">${esc(t.line)}</p></div></div>`;
      case 'serif': {
        const words = t.title.split(/\s+/);
        const longest = Math.max(...words.map(w => w.length));
        const lines = t.title.length > 14 ? 2 : 1;
        const fs = `min(${lines === 2 ? 25 : 34}cqh, ${(86 / (longest * .42)).toFixed(2)}cqw, ${(86 * lines / (t.title.length * .42)).toFixed(2)}cqw)`;
        return `<div class="poster p-serif" style="--bg-c:${col(t.bg)};--fs:${fs}">
          ${cap(t.label)}<p class="title">${esc(t.title)}</p></div>`;
      }
      case 'num': {
        const num = t.num ?? pad2(STATS[t.stat].n);
        const label = t.label ?? STATS[t.stat].label;
        return `<div class="poster p-num" style="--bg-c:${col(t.bg)}">
          <p class="num">${esc(num)}</p>${cap(label)}</div>`;
      }
      case 'ticket': {
        const no = t.no ?? `Nº 0${VENTURES[t.v].no}`;
        return `<div class="poster p-ticket"><div class="stub" style="--fs:${fit(Math.max(...t.title.split(' ').map(w => w.length)), 20, .72, 80)}">
          <p class="t-title">${esc(t.title)}</p>
          <p class="t-meta"><span>${esc(no)}</span><b aria-hidden="true">↗</b></p></div></div>`;
      }
      case 'tags':
        return `<div class="poster p-tags">${CAPABILITIES.map(c => `<span class="tag">${esc(c)}</span>`).join('')}</div>`;
      case 'pebble':
        return `<div class="poster p-pebble">
          <span class="chrome-blob" aria-hidden="true"></span>
          ${cap(t.label)}<p class="name">${esc(t.name)}</p></div>`;
      case 'orbit':
        return `<div class="poster p-orbit">${orbitSVG()}
          <span class="anno a1">(S${VENTURES[t.v].no})</span><span class="anno a2">&lt;HERE&gt;</span>
          <p class="word">${esc(t.word)}</p>${cap(t.note)}</div>`;
      case 'photo': {
        const ph = VENTURES[t.v].photos[t.ph || 0];
        return `<div class="poster p-photo">
          <span class="ph-img" style="background-image:url('assets/photos/${ph.src}');background-position:${ph.pos || '50% 50%'}"></span>
          ${ph.logo ? `<img class="ph-logo" src="assets/photos/${ph.logo}" alt="">` : ''}
          <p class="p-cap ph-chip">${esc(t.label)}</p></div>`;
      }
      case 'logo':
        return `<div class="poster p-logo">
          <img src="assets/logo-mark.png" alt="" class="mark">
          ${cap('Meridian Capital Ventures')}</div>`;
    }
    return '<div class="poster"></div>';
  }

  /* ---------- Tile meaning ---------- */

  // Short code shown above each tile, e.g. "01 HFAS".
  const ABOUT_CODES = { about: 'MCV About', numbers: 'MCV Numbers', process: 'MCV Process', capabilities: 'MCV What we do' };
  const tileCode = t => t.kind === 'venture' ? `${VENTURES[t.v].no} ${VENTURES[t.v].code}`
    : t.kind === 'contact' ? 'MCV Contact' : ABOUT_CODES[t.type];

  function info(t) {
    if (t.kind === 'venture') {
      const v = VENTURES[t.v];
      return {
        label: `Venture ${v.no} · ${v.tag}`, title: v.full, desc: v.desc,
        cta: 'Click to explore', href: v.url, facts: v.facts,
        go: v.url ? 'Explore the project' : 'Ask us about it',
        goHref: v.url || mailto,
      };
    }
    if (t.kind === 'contact') {
      return { label: 'Contact', title: 'Let’s talk', desc: CONTACT, cta: 'Click to explore', href: mailto, go: 'Email us', goHref: mailto,
        facts: [['Email', EMAIL], ['Based in', CITIES.join(' · ')]] };
    }
    const a = ABOUT_INFO[t.type];
    return { label: a.label, title: a.title, desc: a.desc, cta: 'Click to explore', href: null, go: 'Read more about us', goHref: null,
      facts: STATS.map(x => [x.label[0].toUpperCase() + x.label.slice(1), String(x.n)]).concat([['Email', EMAIL]]) };
  }

  /* ---------- Build the ring ---------- */

  const stage = $('#stage');
  const loop = $('#loop');
  const ring = $('#ring');
  const tiles = [];
  const rows = [];

  ROWS.forEach((r, i) => {
    const row = document.createElement('div');
    row.className = 'row';
    // Positive angle places the next row just above the front,
    // so ventures pass the front in order as the ring turns down.
    row.style.transform = `rotateX(${(i * STEP).toFixed(4)}deg) translateZ(${RADIUS.toFixed(2)}px)`;
    r.forEach(t => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'tile';
      const m = info(t);
      b.setAttribute('aria-label', `${m.label}: ${m.title}. ${m.desc}`);
      b.dataset.code = tileCode(t);
      b.innerHTML = poster(t);
      b.dataset.idx = tiles.length;
      tiles.push({ el: b, t, row: i });
      row.appendChild(b);
    });
    ring.appendChild(row);
    rows.push(row);
  });

  /* ---------- Frame content ---------- */

  $('#talkLink').href = mailto;   // the click opens the Let's talk card
  $('#nowTotal').textContent = `/${pad2(VENTURES.length)}`;
  // One scrolling line under the logo: what we do, where, how many.
  const TICKER = [
    'Venture development and production for culture’s defining properties',
    'Fine art · Festivals · Public art · Hospitality · Brands',
    `${STATS[0].n} ventures · ${CITIES.join(' · ')}`,
  ];
  const tickerRun = TICKER.map(x => `<span>${esc(x)}</span><i aria-hidden="true">✦</i>`).join('');
  $('#tickerTrack').innerHTML = `<span class="tk-run">${tickerRun}</span><span class="tk-run" aria-hidden="true">${tickerRun}</span>`;
  $('#tickerText').textContent = TICKER.join('. ') + '.';

  // Bottom-left clock, Eastern time (every venture is on the East Coast).
  const clockFmt = new Intl.DateTimeFormat('en-US', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'America/New_York' });
  const setClock = () => { $('#clock').textContent = clockFmt.format(new Date()); };
  setClock();
  setInterval(setClock, 15000);
  $('#footCities').textContent = 'Harlem · D.C. · Richmond · AC';

  // The 7-step track under Now passing.
  $('#track').innerHTML = VENTURES.map((v, i) => `<li><button type="button" data-v="${i}" aria-label="Spin to ${esc(v.full)}"><span class="tk-bar"></span><span class="tk-no">${v.no}</span></button></li>`).join('');

  $('#ventureList').innerHTML = VENTURES.map((v, i) => {
    const inner = `<span class="v-place"><span class="v-no">${v.no}</span>${esc(v.place[0])}<br><span class="v-reg">${esc(v.place[1])}</span></span>
      <span class="v-main"><span class="v-title">${esc(v.full)}</span><span class="v-desc"><em>${esc(v.tag.split(' · ')[0])}</em> · ${esc(v.desc)}</span></span>
      <span class="v-arrow" aria-hidden="true">${v.url ? '↗' : '+'}</span>`;
    return `<li>${v.url
      ? `<a href="${esc(v.url)}" target="_blank" rel="noopener">${inner}</a>`
      : `<button type="button" data-venture="${i}">${inner}</button>`}</li>`;
  }).join('');

  $('#aboutText').textContent = ABOUT;
  $('#processText').textContent = PROCESS;
  $('#teamList').innerHTML = TEAM.map(p => `<li class="member">
      <span class="m-init" aria-hidden="true">${esc(p.name.split(' ').filter(w => !/^(jr\.?|sr\.?|ii|iii|iv)$/i.test(w)).map(w => w[0]).slice(0, 2).join(''))}</span>
      <span class="m-text"><b>${esc(p.name)}</b>${p.role ? `<span class="m-role">${esc(p.role)}</span>` : ''}${p.focus ? `<span class="m-focus">${esc(p.focus)}</span>` : ''}
      <a href="mailto:${esc(p.email)}">${esc(p.email).replace('@', '<wbr>@')}</a></span></li>`).join('');
  $('#capTags').innerHTML = CAPABILITIES.map(c => `<li>${esc(c)}</li>`).join('');
  $('#aboutNumbers').innerHTML = STATS.map(s => `<li><b>${s.n}</b><span>${esc(s.label)}</span></li>`).join('');
  $('#aboutEmail').href = mailto;
  $('#aboutEmail').textContent = EMAIL;

  /* ---------- Layout: scale the loop to fit ---------- */

  let scale = .5;
  let pxPerDeg = 1;

  function measure() {
    let l = Infinity, t = Infinity, r = -Infinity, b = -Infinity;
    for (const row of rows) {
      const q = row.getBoundingClientRect();
      if (q.width === 0) continue;
      l = Math.min(l, q.left); t = Math.min(t, q.top);
      r = Math.max(r, q.right); b = Math.max(b, q.bottom);
    }
    return { l, t, r, b, w: r - l, h: b - t };
  }

  function layout() {
    const W = innerWidth, H = innerHeight;
    const phone = phoneMQ.matches;
    const tilt = phone ? 'rotateZ(-6deg) rotateY(20deg)' : 'rotateZ(-10deg) rotateY(32deg)';
    const untilt = phone ? 'rotateY(-20deg) rotateZ(6deg)' : 'rotateY(-32deg) rotateZ(10deg)';
    const cy = phone ? 53 : 50;
    const maxH = (phone ? .5 : .74) * H;
    const maxW = (phone ? .92 : narrowMQ.matches ? .5 : .4) * W;

    stage.style.setProperty('--cy', `${cy}%`);
    loop.style.setProperty('--untilt', untilt);
    for (let k = 0; k < 3; k++) {
      loop.style.transform = `scale(${scale}) ${tilt}`;
      const m = measure();
      if (!isFinite(m.w) || m.w <= 0) break;
      const f = Math.min(maxH / m.h, maxW / m.w);
      scale = Math.max(.12, Math.min(2, scale * f));
    }
    loop.style.transform = `scale(${scale}) ${tilt}`;
    const m = measure();
    const cx = (m.l + m.r) / 2, cyPx = (m.t + m.b) / 2;

    const padPx = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--pad')) || 24;
    const side = Math.max(180, Math.min(m.l, W - m.r) - padPx - 12);
    document.documentElement.style.setProperty('--side-w', `${phone ? W : side}px`);

    pxPerDeg = (2 * Math.PI * RADIUS * scale) / 360;
  }

  /* ---------- Motion state ---------- */

  let angle = 0;
  let vel = reduceMotion.matches ? 0 : INTRO;
  let snapTo = null, snapUntil = 0;
  let dragging = false, pointerDown = false, downY = 0, downX = 0, lastY = 0, lastT = 0, throwV = 0;
  let pointerType = 'mouse';
  const mouse = { x: -1, y: -1, inside: false };
  let hovered = null;
  let focusedTile = null;
  let dialogOpen = false;
  let frontVenture = -1;

  const calm = () => (reduceMotion.matches ? 0 : CALM);
  const norm = a => ((a % 360) + 540) % 360 - 180;
  const frontRow = () => ((Math.round(-angle / STEP) % N) + N) % N;
  const angleForRow = i => angle + norm(-i * STEP - angle);

  /* ---------- Frame loop ---------- */

  let last = performance.now();
  function tick(now) {
    const dt = Math.min(.05, (now - last) / 1000);
    last = now;

    if (snapTo !== null) {
      angle += (snapTo - angle) * (1 - Math.exp(-dt * 9));
      vel = 0;
      if (!focusedTile && now > snapUntil) snapTo = null;
    } else if (!dragging) {
      let target = calm();
      if (hovered) target = reduceMotion.matches ? 0 : HOVER;
      if (dialogOpen || focusedTile) target = 0;
      const k = Math.abs(vel) > 40 ? 1.1 : 2.2;
      vel += (target - vel) * (1 - Math.exp(-dt * k));
      angle -= vel * dt;
    }

    ring.style.transform = `rotateX(${angle.toFixed(3)}deg)`;

    for (let i = 0; i < N; i++) {
      const c = Math.cos((angle + i * STEP) * Math.PI / 180);
      const bright = c > 0 ? .8 + .2 * c : .74 + .06 * (1 + c);
      rows[i].style.setProperty('--dim', (1 - bright).toFixed(3));
    }

    if (pointerType === 'mouse' && mouse.inside && !dragging && !dialogOpen) {
      const el = document.elementFromPoint(mouse.x, mouse.y);
      setHover(el ? el.closest('.tile') : null);
    } else if (hovered) {
      setHover(null);
    }

    updateNow();
    requestAnimationFrame(tick);
  }

  /* ---------- Now passing ---------- */

  const nowBody = $('#nowBody'), nowNum = $('#nowNum'), nowName = $('#nowName'), nowDesc = $('#nowDesc'), nowTag = $('#nowTag');
  let swapTimer = 0;

  function updateNow() {
    const vt = ROWS[frontRow()].find(t => t.kind === 'venture');
    if (!vt || vt.v === frontVenture) return;
    frontVenture = vt.v;
    track.querySelectorAll('button').forEach((b, i) => b.classList.toggle('is-on', i === vt.v));
    const v = VENTURES[vt.v];
    const apply = () => {
      nowNum.textContent = v.no;
      nowTag.textContent = v.tag;
      nowName.innerHTML = `${esc(v.full)}&nbsp;<span class="now-icon" aria-hidden="true">${v.url ? '↗' : '+'}</span>`;
      nowDesc.textContent = v.desc;
    };
    clearTimeout(swapTimer);
    if (reduceMotion.matches || !nowNum.textContent.trim()) { apply(); return; }
    nowBody.classList.remove('is-in');
    nowBody.classList.add('is-out');
    swapTimer = setTimeout(() => {
      apply();
      nowBody.classList.remove('is-out');
      void nowBody.offsetWidth;
      nowBody.classList.add('is-in');
    }, 170);
  }
  nowNum.textContent = '';

  const track = $('#track');
  track.addEventListener('click', e => {
    const b = e.target.closest('button[data-v]');
    if (!b) return;
    const vi = Number(b.dataset.v);
    const r = ROWS.findIndex(row => row.some(t => t.kind === 'venture' && t.v === vi));
    snapTo = angleForRow(r);
    snapUntil = performance.now() + 2500;
  });

  const firstTileFor = vi => tiles.find(x => x.t.kind === 'venture' && x.t.v === vi).t;

  nowName.addEventListener('click', e => {
    if (frontVenture < 0) return;
    openTileDialog(firstTileFor(frontVenture), nowName, nowName);
  });

  /* ---------- Hover pop-up ---------- */

  const pop = $('#pop'), popPoster = $('#popPoster'), popLabel = $('#popLabel'), popTitle = $('#popTitle'), popDesc = $('#popDesc'), popCta = $('#popCta'), popIcon = $('#popIcon');

  function setHover(el) {
    if (el === hovered) return;
    if (hovered) hovered.classList.remove('is-hover');
    hovered = el;
    if (!el) { pop.classList.remove('is-on'); return; }
    el.classList.add('is-hover');
    const t = tiles[el.dataset.idx].t;
    const m = info(t);
    popPoster.innerHTML = poster(t);
    popLabel.textContent = m.label;
    popTitle.textContent = m.title;
    popDesc.textContent = m.desc;
    popCta.textContent = m.cta;
    popIcon.textContent = '+';
    placePop();
    pop.classList.add('is-on');
  }

  function placePop() {
    const W = innerWidth, H = innerHeight, gap = 18, edge = 12;
    const w = pop.offsetWidth, h = pop.offsetHeight;
    let x = mouse.x + gap, y = mouse.y + gap, ox = '0%', oy = '0%';
    if (x + w > W - edge) { x = mouse.x - gap - w; ox = '100%'; }
    if (y + h > H - edge) { y = mouse.y - gap - h; oy = '100%'; }
    x = Math.max(edge, x); y = Math.max(edge, y);
    pop.style.setProperty('--px', `${x}px`);
    pop.style.setProperty('--py', `${y}px`);
    pop.style.setProperty('--ox', ox);
    pop.style.setProperty('--oy', oy);
  }

  /* ---------- Pointer: drag to spin, click to open ---------- */

  stage.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    pointerType = e.pointerType;
    pointerDown = true;
    dragging = false;
    downX = e.clientX;
    downY = lastY = e.clientY;
    lastT = performance.now();
    throwV = 0;
    snapTo = null;
  });

  window.addEventListener('pointermove', e => {
    pointerType = e.pointerType;
    mouse.x = e.clientX; mouse.y = e.clientY; mouse.inside = true;
    if (hovered) placePop();

    if (!pointerDown) return;
    const dy = e.clientY - lastY;
    if (!dragging && Math.hypot(e.clientX - downX, e.clientY - downY) > 6) {
      dragging = true;
      stage.classList.add('is-dragging');
      try { stage.setPointerCapture(e.pointerId); } catch (_) {}
      setHover(null);
    }
    if (dragging) {
      const now = performance.now();
      const dDeg = dy / pxPerDeg;
      angle -= dDeg;
      const dt = Math.max(1, now - lastT) / 1000;
      throwV = throwV * .6 + (dDeg / dt) * .4;
      lastT = now;
    }
    lastY = e.clientY;
  });

  function endPointer(e, cancelled) {
    if (!pointerDown) return;
    pointerDown = false;
    if (dragging) {
      dragging = false;
      stage.classList.remove('is-dragging');
      if (performance.now() - lastT > 90) throwV = 0;
      vel = Math.max(-480, Math.min(480, throwV));
      return;
    }
    if (cancelled) return;
    const el = document.elementFromPoint(e.clientX, e.clientY);
    const tileEl = el && el.closest('.tile');
    if (tileEl) activate(tileEl);
  }
  window.addEventListener('pointerup', e => endPointer(e, false));
  window.addEventListener('pointercancel', e => endPointer(e, true));
  document.documentElement.addEventListener('mouseleave', () => { mouse.inside = false; setHover(null); });

  ring.addEventListener('click', e => {
    const tileEl = e.target.closest('.tile');
    if (!tileEl) return;
    e.preventDefault();
    if (e.detail === 0) activate(tileEl);
  });

  // Any tile, by mouse, touch or keyboard: select it and grow it into its project card.
  function activate(tileEl) {
    const t = tiles[tileEl.dataset.idx].t;
    if (t.kind === 'contact') openTalk(tileEl);
    else openTileDialog(t, tileEl, tileEl);
  }

  /* ---------- Dialogs ---------- */

  const tileDlg = $('#tileDialog');
  let selectedEl = null;   // the tile (or button) the open project card grew from
  let closing = false;

  function openTileDialog(t, opener, fromEl) {
    const m = info(t);
    const pv = t.kind === 'venture' ? VENTURES[t.v] : null;
    $('#tileDlgPoster').innerHTML = pv && pv.photos ? gallery(pv) : poster(t);
    $('#tileDlgStrip').innerHTML = pv && pv.strip
      ? `<img src="assets/photos/${pv.strip.src}" alt="${esc(pv.strip.alt)}">` : '';
    $('#tileDlgStrip').hidden = !(pv && pv.strip);
    $('#tileDlgLabel').textContent = m.label;
    $('#tileDlgTitle').textContent = m.title;
    $('#tileDlgText').textContent = m.desc;
    $('#tileDlgFacts').innerHTML = (m.facts || []).map(([k, v]) =>
      `<div class="fact"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
    const go = $('#tileDlgGo');
    $('#tileDlgGoText').textContent = m.go;
    $('#tileDlgGoIcon').textContent = m.href || t.kind === 'about' ? '↗' : '✉';
    go.removeAttribute('target');
    go.onclick = null;
    if (t.kind === 'about') {
      go.href = '#about';
      go.onclick = ev => { ev.preventDefault(); tileDlg.close(); openDialog($('#aboutDialog'), opener); };
    } else if (!m.href) {
      // no public page yet: ask about it in the Let's talk card
      go.href = mailto;
      go.onclick = ev => { ev.preventDefault(); tileDlg.close(); openTalk(opener, m.title); };
    } else {
      go.href = m.goHref;
      if (t.kind === 'venture' && m.href) { go.target = '_blank'; go.rel = 'noopener'; }
    }

    if (selectedEl) selectedEl.classList.remove('is-selected');
    selectedEl = fromEl && fromEl.classList.contains('tile') ? fromEl : null;
    if (selectedEl) selectedEl.classList.add('is-selected');

    openDialog(tileDlg, opener);
    grow(fromEl, false);
  }

  /* Let's talk: book a call, send an email, or copy the address. */
  const talkCopy = $('#talkCopy');
  let copyTimer = 0;

  function openTalk(opener, about) {
    const lines = ['Name:', 'Organization:', 'What you’re building:', 'Best way to reach you:'];
    const subject = about ? `Question about ${about}` : 'Let’s talk: Meridian Capital Ventures';
    $('#talkEmail').href = `${mailto}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\r\n\r\n') + '\r\n')}`;
    $('#talkText').textContent = about ? `Ask us about ${about}.` : 'Have a property worth building? Tell us about it.';
    resetCopy();
    openDialog($('#talkDialog'), opener);
  }
  function resetCopy() {
    clearTimeout(copyTimer);
    talkCopy.textContent = 'Copy address';
    $('#talkStatus').textContent = '';
  }

  $('#talkAddr').textContent = EMAIL;
  if (/^https:\/\//.test(BOOKING_URL)) {
    $('#talkBook').href = BOOKING_URL;
    $('#talkBookRow').hidden = false;
  }
  $('#talkLink').addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    openTalk(e.currentTarget);
  });
  talkCopy.addEventListener('click', async () => {
    let ok = true;
    try { await navigator.clipboard.writeText(EMAIL); }
    catch {
      // copying is blocked: select the address so it can be copied by hand
      ok = false;
      getSelection().selectAllChildren($('#talkAddr'));
    }
    talkCopy.textContent = ok ? 'Copied' : 'Selected';
    $('#talkStatus').textContent = ok ? 'Email address copied' : 'Email address selected. Copy it with your keyboard.';
    clearTimeout(copyTimer);
    copyTimer = setTimeout(resetCopy, 2400);
  });

  // Photo gallery for the project card: one big image, thumbnails to switch.
  function gallery(v) {
    const ph = v.photos;
    const img = (p, i) => `<span class="gal-img${i === 0 ? ' is-on' : ''}" role="img" aria-label="${esc(p.alt)}"
      style="background-image:url('assets/photos/${p.src}');background-position:${p.pos || '50% 50%'}"></span>`;
    return `<div class="gal">
      ${ph.map(img).join('')}
      ${ph[0].logo ? `<img class="ph-logo gal-logo" src="assets/photos/${ph[0].logo}" alt="">` : ''}
      <div class="gal-thumbs" role="group" aria-label="Photos">
        ${ph.map((p, i) => `<button type="button" class="gal-th${i === 0 ? ' is-on' : ''}" data-i="${i}"
          aria-label="Photo ${i + 1} of ${ph.length}" aria-pressed="${i === 0}"
          style="background-image:url('assets/photos/${p.src}');background-position:${p.pos || '50% 50%'}"></button>`).join('')}
      </div></div>`;
  }
  $('#tileDlgPoster').addEventListener('click', e => {
    const b = e.target.closest('.gal-th');
    if (!b) return;
    const i = +b.dataset.i, root = b.closest('.gal');
    root.querySelectorAll('.gal-img').forEach((el, k) => el.classList.toggle('is-on', k === i));
    root.querySelectorAll('.gal-th').forEach((el, k) => { el.classList.toggle('is-on', k === i); el.setAttribute('aria-pressed', k === i); });
    const logo = root.querySelector('.gal-logo');
    if (logo) logo.hidden = i !== 0;
  });

  // FLIP: animate the card between the tile's box on screen and its own box.
  function grow(fromEl, reverse) {
    const card = tileDlg;
    if (reduceMotion.matches || !card.animate) return null;
    const b = card.getBoundingClientRect();
    let from;
    if (fromEl && document.contains(fromEl)) {
      const a = fromEl.getBoundingClientRect();
      if (a.width > 0) {
        from = `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})`;
      }
    }
    if (!from) from = 'translateY(16px) scale(.94)';
    const frames = [
      { transform: from, opacity: .2, borderRadius: '14px' },
      { transform: 'none', opacity: 1, borderRadius: '42px' },
    ];
    const inner = card.querySelector('.dlg-inner');
    const fade = [{ opacity: 0 }, { opacity: 0, offset: .45 }, { opacity: 1 }];
    if (reverse) { frames.reverse(); fade.reverse(); }
    const opts = { duration: reverse ? 360 : 620, easing: reverse ? 'cubic-bezier(.4,0,.8,.2)' : 'cubic-bezier(.16,1,.3,1)' };
    inner.animate(fade, opts);
    return card.animate(frames.map(f => ({ ...f, transformOrigin: '0 0' })), opts);
  }

  function closeTileDialog() {
    if (closing || !tileDlg.open) return;
    closing = true;
    const anim = grow(selectedEl, true);
    const done = () => { closing = false; tileDlg.close(); };
    if (anim) anim.finished.then(done, done); else done();
  }
  tileDlg.addEventListener('cancel', e => { e.preventDefault(); closeTileDialog(); });
  tileDlg.addEventListener('close', () => {
    if (selectedEl) selectedEl.classList.remove('is-selected');
    selectedEl = null;
  });

  function openDialog(dlg, opener) {
    for (const d of document.querySelectorAll('dialog[open]')) if (d !== dlg) d.close();
    dlg._opener = opener || document.activeElement;
    setHover(null);
    if (!dlg.open) dlg.showModal();
    dialogOpen = true;
  }

  for (const dlg of document.querySelectorAll('dialog')) {
    const shut = () => (dlg === tileDlg ? closeTileDialog() : dlg.close());
    dlg.addEventListener('close', () => {
      dialogOpen = !!document.querySelector('dialog[open]');
      const o = dlg._opener;
      dlg._opener = null;
      if (o && document.contains(o) && !dialogOpen) o.focus({ preventScroll: true });
    });
    dlg.addEventListener('click', e => { if (e.target === dlg) shut(); });
    dlg.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', shut));
  }

  document.querySelectorAll('[data-open]').forEach(b =>
    b.addEventListener('click', () => openDialog(document.getElementById(b.dataset.open), b)));

  $('#ventureList').addEventListener('click', e => {
    const b = e.target.closest('[data-venture]');
    if (!b) return;
    openTileDialog(firstTileFor(Number(b.dataset.venture)), $('.nav-link'));
  });

  /* ---------- Keyboard ---------- */

  ring.addEventListener('focusin', e => {
    const tileEl = e.target.closest('.tile');
    if (!tileEl) return;
    if (!tileEl.matches(':focus-visible')) { tileEl.blur(); return; }
    focusedTile = tileEl;
    snapTo = angleForRow(tiles[tileEl.dataset.idx].row);
  });
  ring.addEventListener('focusout', e => {
    if (e.target === focusedTile) {
      focusedTile = null;
      snapUntil = performance.now() + 1200;
    }
  });

  window.addEventListener('keydown', e => {
    if (dialogOpen) return;
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const dir = e.key === 'ArrowDown' ? 1 : -1;
    if (focusedTile) {
      const r = (tiles[focusedTile.dataset.idx].row + dir + N) % N;
      rows[r].querySelector('.tile').focus({ preventScroll: true });
      return;
    }
    const base = snapTo ?? angleForRow(frontRow());
    snapTo = base - dir * STEP;
    snapUntil = performance.now() + 2500;
  });

  stage.addEventListener('scroll', () => { stage.scrollTop = 0; stage.scrollLeft = 0; });

  /* ---------- Start ---------- */

  let resizeRaf = 0;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(resizeRaf);
    resizeRaf = requestAnimationFrame(layout);
  });
  reduceMotion.addEventListener?.('change', () => { if (reduceMotion.matches) vel = 0; });

  layout();
  stage.classList.add('is-ready');
  requestAnimationFrame(t => { last = t; tick(t); });
  document.fonts?.ready.then(layout);
})();
