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
    { name: 'LaBrew Solomon II', role: 'Chief Innovations Officer', focus: 'Design, brand & technology', email: EMAIL },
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

  /* ---------- The ring: one card per tile ----------
     Four kinds of card, all on the same grid (see "Cards" in styles.css):
       title – caps, one entry per line     quote – serif italic
       num   – one big figure               photo – picture, with a logo if it has one (light: dark label)
     label sits top left; the venture number is added top right. */

  const V = (v, style, p = {}) => ({ kind: 'venture', v, style, ...p });
  const A = (type, style, p = {}) => ({ kind: 'about', type, style, ...p });
  const C = (style, p = {}) => ({ kind: 'contact', style, ...p });

  const CARDS = [
    // 01 · Harlem Fine Arts Show
    V(0, 'title', { label: 'Fine art', title: ['Harlem', 'Fine Arts', 'Show'], bg: 'red' }),
    V(0, 'quote', { label: 'HFAS19 theme', title: 'Art For Innovation', bg: 'pinkL' }),
    V(0, 'title', { label: 'HFAS19', title: ['Feb 19–21', '2027'], bg: 'black' }),
    V(0, 'num', { label: 'Fine Arts Show', num: '19', bg: 'orange' }),
    V(0, 'photo', { label: 'Gallery talks', ph: 0 }),
    V(0, 'title', { label: 'Fine Arts Show', title: ['HFAS20'], bg: 'yellow' }),
    // 02 · Diving Horse
    V(1, 'title', { label: 'Music & arts', title: ['Diving', 'Horse'], bg: 'black', art: 'flame' }),
    V(1, 'photo', { label: 'Festival app', ph: 0 }),
    V(1, 'title', { label: 'Festival 2028', title: ['Atlantic', 'City'], bg: 'pink' }),
    // 03 · Send It On
    V(2, 'title', { label: 'Public art', title: ['Send', 'It On'], bg: 'black' }),
    V(2, 'title', { label: 'Richmond, VA', title: ['Mural'], bg: 'red' }),
    V(2, 'quote', { label: 'Send It On', title: 'A permanent mural, in development', bg: 'cream' }),
    A('numbers', 'num', { label: 'Ventures', stat: 0, bg: 'blue' }),
    // 04 · Prima DC
    V(3, 'photo', { label: 'Lounge', ph: 0 }),
    V(3, 'photo', { label: 'Cocktails', ph: 1 }),
    A('process', 'quote', { label: 'Process', title: 'Listen first.', bg: 'limeL' }),
    // 05 · Silvertone Design Co.
    V(4, 'title', { label: 'Design studio', title: ['Silvertone'], bg: 'blue' }),
    V(4, 'quote', { label: 'Silvertone', title: 'The solution is always there.', bg: 'blueL' }),
    V(4, 'photo', { label: 'Product design', ph: 0 }),
    // 06 · Earthie
    V(5, 'title', { label: 'Drink brand', title: ['Earthie'], bg: 'green' }),
    V(5, 'photo', { label: 'Coming soon', ph: 0, light: true }),
    // 07 · The Coursey Foundation
    V(6, 'title', { label: 'Nonprofit', title: ['Coursey'], bg: 'black' }),
    V(6, 'title', { label: 'Coursey', title: ['Benefit'], bg: 'yellow' }),
    A('numbers', 'num', { label: 'Cities', stat: 1, bg: 'red' }),
    V(6, 'title', { label: 'Legacy', title: ['Ernest D.', 'Coursey', 'Sr.'], bg: 'green' }),
    // Studio and contact
    A('about', 'quote', { label: 'Meridian', title: 'We produce culture that lasts.', bg: 'cream' }),
    A('about', 'logo', { label: 'About', bg: 'card' }),
    C('title', { label: 'Contact', title: ['Write', 'to us'], bg: 'yellow' }),
    A('capabilities', 'title', { label: 'Capabilities', title: ['What', 'we do'], bg: 'black' }),
    C('title', { label: 'Partners', title: ['Let’s talk'], bg: 'orange' }),
  ];

  // The cards lie along a level circle and join into one band: two rows, with the
  // same thin gap above, below and beside every card. CARDS fills it column by
  // column, top then bottom, so it needs an even number of cards.
  const ROWS = 2;
  const COLS = CARDS.length / ROWS;
  const STEP = 360 / COLS;               // degrees per column
  const CARD_W = 200, CARD_H = 124;      // .row in styles.css
  const GAP = 8;
  const RADIUS = (CARD_W + GAP) / 2 / Math.tan(Math.PI / COLS);   // makes the band close exactly
  const EYE = 1800;                      // eye distance; scale() leaves depth alone, so it suits every screen

  const CALM = 7;        // deg/s
  const INTRO = 160;     // deg/s
  const HOVER = 0.5;     // deg/s, almost a stop

  // How far the view follows the cursor, from the middle of the screen to an edge.
  const LOOK = { pitch: 6, yaw: 5, shift: .06 };   // degrees, degrees, share of screen width

  /* ---------- Helpers ---------- */

  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad2 = n => String(n).padStart(2, '0');
  const mailto = `mailto:${EMAIL}`;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const phoneMQ = matchMedia('(max-width: 700px)');
  const col = c => `var(--${c})`;

  /* ---------- Card markup ---------- */

  const DARK = ['black', 'blue'];   // grounds that take white type; the rest take black

  function poster(t) {
    const photo = t.style === 'photo' ? VENTURES[t.v].photos[t.ph] : null;
    const no = t.kind === 'venture' ? VENTURES[t.v].no : 'MCV';
    const lines = a => a.map(l => `<span>${esc(l)}</span>`).join('');
    let body = '';
    if (t.style === 'num') body = `<p class="c-num">${esc(t.num ?? pad2(STATS[t.stat].n))}</p>`;
    else if (t.style === 'quote') body = `<p class="c-quote">${esc(t.title)}</p>`;
    else if (t.style === 'logo') body = '<img class="c-mark" src="assets/logo-wordmark.png" alt="">';
    else if (t.title) body = `<p class="c-title">${lines(t.title)}</p>`;
    else if (photo?.logo) body = `<img class="c-logo" src="assets/photos/${photo.logo}" alt="">`;
    const ground = photo
      ? `<span class="c-photo" style="background-image:url('assets/photos/${photo.src}');background-position:${photo.pos || '50% 50%'}"></span>`
      : t.art ? `<span class="c-${t.art}"></span>` : '';
    return `<div class="poster${(photo && !t.light) || DARK.includes(t.bg) ? ' on-dark' : ''}" style="background-color:${photo ? 'transparent' : col(t.bg)}">
      ${ground}<p class="c-top"><span>${esc(t.label)}</span><span class="c-no">${no}</span></p>${body}</div>`;
  }

  /* ---------- Tile meaning ---------- */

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
  stage.style.perspective = `${EYE}px`;

  CARDS.forEach((t, i) => {
    const row = document.createElement('div');
    row.className = 'row';
    const deg = Math.floor(i / ROWS) * STEP;
    const y = (i % ROWS - (ROWS - 1) / 2) * (CARD_H + GAP);
    row.style.transform = `rotateY(${deg}deg) translate3d(0, ${y}px, ${RADIUS}px)`;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'tile';
    const m = info(t);
    b.setAttribute('aria-label', `${m.label}: ${m.title}. ${m.desc}`);
    b.innerHTML = poster(t);
    b.dataset.idx = i;
    tiles.push({ el: b, t });
    row.appendChild(b);
    ring.appendChild(row);
    rows.push({ el: row, deg });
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
  let tiltX = 20;

  function measure() {
    let l = Infinity, t = Infinity, r = -Infinity, b = -Infinity;
    for (const row of rows) {
      const q = row.el.getBoundingClientRect();
      if (q.width === 0) continue;
      l = Math.min(l, q.left); t = Math.min(t, q.top);
      r = Math.max(r, q.right); b = Math.max(b, q.bottom);
    }
    return { l, t, r, b, w: r - l, h: b - t };
  }

  function layout() {
    const W = innerWidth, H = innerHeight;
    const phone = phoneMQ.matches;
    // Seen a little from above, so the far side shows over the near rim.
    // The ring itself stays level: no sideways lean.
    tiltX = phone ? 30 : 25;
    const tilt = `rotateX(${-tiltX}deg)`;
    const cy = phone ? 46 : 42;
    const maxH = (phone ? .44 : .57) * H;
    const maxW = (phone ? 1.3 : .63) * W;   // on phones the ring runs off both sides

    stage.style.setProperty('--cy', `${cy}%`);
    stage.style.perspectiveOrigin = '';
    const place = () => { loop.style.transform = `scale(${scale}) ${tilt}`; };
    for (let k = 0; k < 4; k++) {
      place();
      const m = measure();
      if (!isFinite(m.w) || m.w <= 0) break;
      const f = Math.min(maxH / m.h, maxW / m.w);
      scale = Math.max(.12, Math.min(2, scale * f));
    }
    place();
    pxPerDeg = (2 * Math.PI * RADIUS * scale) / 360;
  }

  /* ---------- Motion state ---------- */

  let angle = 0;
  let vel = reduceMotion.matches ? 0 : INTRO;
  let snapTo = null, snapUntil = 0;
  let dragging = false, pointerDown = false, downY = 0, downX = 0, lastX = 0, lastT = 0, throwV = 0;
  let pointerType = 'mouse';
  const mouse = { x: -1, y: -1, inside: false };
  const look = { x: 0, y: 0 };   // eased cursor position, -1 to 1 from the middle
  let hovered = null;
  let focusedTile = null;
  let dialogOpen = false;
  let frontVenture = -1;

  const calm = () => (reduceMotion.matches ? 0 : CALM);
  const norm = a => ((a % 360) + 540) % 360 - 180;
  const frontCol = () => ((Math.round(-angle / STEP) % COLS) + COLS) % COLS;
  const angleForCol = c => angle + norm(-c * STEP - angle);
  const colOf = i => Math.floor(i / ROWS);
  // The venture a column stands for: its first venture card, if it has one.
  const leadOf = c => CARDS.slice(c * ROWS, (c + 1) * ROWS).find(t => t.kind === 'venture');

  /* ---------- Frame loop ---------- */

  let last = performance.now();
  function tick(now) {
    const dt = Math.min(.05, (now - last) / 1000);
    last = now;

    if (snapTo !== null) {
      angle += (snapTo - angle) * (1 - Math.exp(-dt * 9));
      vel = 0;
      if (!focusedTile && now > snapUntil && Math.abs(snapTo - angle) < .5) snapTo = null;
    } else if (!dragging) {
      let target = calm();
      if (hovered) target = reduceMotion.matches ? 0 : HOVER;
      if (dialogOpen || focusedTile) target = 0;
      const k = Math.abs(vel) > 40 ? 1.1 : 2.2;
      vel += (target - vel) * (1 - Math.exp(-dt * k));
      angle -= vel * dt;
    }

    // The view follows the cursor: up looks further over the ring, down looks
    // flatter across it, and sideways the near cards drift toward the cursor.
    const follow = mouse.inside && pointerType === 'mouse' && !reduceMotion.matches;
    if (!dialogOpen) {
      const ease = 1 - Math.exp(-dt * 3.2);
      look.x += ((follow ? mouse.x / innerWidth * 2 - 1 : 0) - look.x) * ease;
      look.y += ((follow ? mouse.y / innerHeight * 2 - 1 : 0) - look.y) * ease;
    }
    const pitch = tiltX - look.y * LOOK.pitch;
    const turn = angle + look.x * LOOK.yaw;
    const eyeX = -look.x * LOOK.shift * innerWidth;
    loop.style.transform = `scale(${scale}) rotateX(${(-pitch).toFixed(3)}deg)`;
    stage.style.perspectiveOrigin = `calc(50% + ${eyeX.toFixed(1)}px) var(--cy, 50%)`;
    ring.style.transform = `rotateY(${turn.toFixed(3)}deg)`;

    const eyeZ = EYE * Math.cos(pitch * Math.PI / 180);
    for (const { el, deg } of rows) {
      const rad = (turn + deg) * Math.PI / 180;
      const c = Math.cos(rad);
      const bright = c > 0 ? .86 + .14 * c : .78 + .08 * (1 + c);
      el.style.setProperty('--dim', (1 - bright).toFixed(3));
      // seen from behind: flip the art so it still reads
      el.classList.toggle('is-inside', Math.sin(rad) * eyeX / scale + c * eyeZ < RADIUS);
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
    const vt = leadOf(frontCol());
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
    // Bring the middle of the venture's run of columns to the front.
    const own = [...Array(COLS).keys()].filter(c => leadOf(c)?.v === vi);
    snapTo = angleForCol(own[Math.floor((own.length - 1) / 2)]);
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
    downX = lastX = e.clientX;
    downY = e.clientY;
    lastT = performance.now();
    throwV = 0;
    snapTo = null;
  });

  window.addEventListener('pointermove', e => {
    pointerType = e.pointerType;
    mouse.x = e.clientX; mouse.y = e.clientY; mouse.inside = true;
    if (hovered) placePop();

    if (!pointerDown) return;
    const dx = e.clientX - lastX;
    if (!dragging && Math.hypot(e.clientX - downX, e.clientY - downY) > 6) {
      dragging = true;
      stage.classList.add('is-dragging');
      try { stage.setPointerCapture(e.pointerId); } catch (_) {}
      setHover(null);
    }
    if (dragging) {
      const now = performance.now();
      const dDeg = -dx / pxPerDeg;   // the near side follows the pointer
      angle -= dDeg;
      const dt = Math.max(1, now - lastT) / 1000;
      throwV = throwV * .6 + (dDeg / dt) * .4;
      lastT = now;
    }
    lastX = e.clientX;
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
    snapTo = angleForCol(colOf(Number(tileEl.dataset.idx)));
  });
  ring.addEventListener('focusout', e => {
    if (e.target === focusedTile) {
      focusedTile = null;
      snapUntil = performance.now() + 1200;
    }
  });

  window.addEventListener('keydown', e => {
    if (dialogOpen) return;
    const dir = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    if (focusedTile) {
      const c = (Number(focusedTile.dataset.idx) + dir + CARDS.length) % CARDS.length;
      rows[c].el.querySelector('.tile').focus({ preventScroll: true });
      return;
    }
    const base = snapTo ?? angleForCol(frontCol());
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
