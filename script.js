/* Fill these in before going live. Anything left empty is not shown. */
const FORM_ENDPOINT = ''; // address of the form service that emails the client
const SOCIAL = { LinkedIn: '', X: '', Instagram: '', YouTube: '' };

/* Shared header + footer (one place to edit for every page) */
const page = document.body.dataset.page || '';
const links = [
  ['index.html', 'Home', 'home'],
  ['about.html', 'About', 'about'],
  ['ventures.html', 'Ventures', 'ventures'],
  ['journey.html', 'Journey', 'journey'],
  ['vision.html', 'Vision', 'vision'],
  ['forums.html', 'Forums', 'forums'],
  ['gallery.html', 'Gallery', 'gallery'],
  ['media.html', 'Media', 'media'],
];
const navHTML = links.map(([h, t, k]) => `<a href="${h}" class="${k === page ? 'active' : ''}">${t}</a>`).join('');

document.body.insertAdjacentHTML('afterbegin', `
<header class="header" id="header">
  <div class="topbar"><div class="container"><span>Dubai · London · New York · Singapore</span><span>Entrepreneur · Industry Builder · Emerging Markets</span></div></div>
  <div class="container nav">
    <a href="index.html" class="brand" aria-label="Home"><span class="mono">KC</span><span>Karan A Chanana</span></a>
    <nav class="menu" id="menu">${navHTML}<a href="contact.html" class="btn btn-sm">Get in touch</a></nav>
    <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="menu"><span></span><span></span><span></span></button>
  </div>
</header>`);

document.body.insertAdjacentHTML('beforeend', `
<footer class="footer">
  <div class="container f-grid">
    <div>
      <a href="index.html" class="brand"><span class="mono">KC</span><span>Karan A Chanana</span></a>
      <p class="f-note">Building scaled distribution and organised industries out of emerging-market businesses.</p>
      <div class="social">${Object.entries(SOCIAL).filter(([, u]) => u).map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="${n}">${{ LinkedIn: 'in', X: 'X', Instagram: 'ig', YouTube: 'yt' }[n]}</a>`).join('')}</div>
    </div>
    <div><h5>Explore</h5><a href="about.html">About</a><a href="ventures.html">Ventures</a><a href="journey.html">Journey</a><a href="vision.html">Vision</a></div>
    <div><h5>Discover</h5><a href="gallery.html">Gallery</a><a href="media.html">Media</a><a href="forums.html">Global Forums</a><a href="contact.html">Contact</a></div>
    <div><h5>Based in</h5><p class="f-note" style="margin:0">Dubai and London</p></div>
  </div>
  <div class="container f-bottom">
    <span>© ${new Date().getFullYear()} Karan A Chanana. All rights reserved.</span>
    <span><a href="credits.html">Photo credits</a></span></div>
</footer>
<a href="#" class="totop" id="totop" aria-label="Back to top">↑</a>
<div class="lightbox" id="lightbox"><button aria-label="Close">×</button><img alt=""></div>`);

/* Sticky header + back-to-top */
const header = document.getElementById('header'), totop = document.getElementById('totop');
const onScroll = () => { header.classList.toggle('solid', scrollY > 40); totop.classList.toggle('show', scrollY > 600); };
addEventListener('scroll', onScroll); onScroll();
totop.addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); });

/* Mobile menu */
const burger = document.getElementById('burger'), menu = document.getElementById('menu');
const setMenu = open => {
  menu.classList.toggle('open', open); burger.classList.toggle('x', open); document.body.classList.toggle('menu-open', open);
  burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
};
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); burger.focus(); } });
matchMedia('(min-width:1021px)').addEventListener('change', () => setMenu(false));

/* Karan photo slots: hide the <img> if the file is missing, so the KC placeholder shows */
document.querySelectorAll('.kphoto img').forEach(img => {
  const fail = () => img.remove();
  if (img.complete && img.naturalWidth === 0) fail(); else img.addEventListener('error', fail);
});

/* Hero slider */
const slides = document.querySelectorAll('.slide'), dots = document.querySelectorAll('#dots button'), photos = document.querySelectorAll('.hp');
if (slides.length) {
  let cur = 0, timer;
  const show = i => {
    [slides, dots, photos].forEach(list => list[cur] && list[cur].classList.remove('active', 'on'));
    cur = i;
    slides[cur].classList.add('active'); dots[cur].classList.add('on'); photos[cur] && photos[cur].classList.add('active');
  };
  const auto = () => { clearInterval(timer); timer = setInterval(() => show((cur + 1) % slides.length), 6500); };
  dots.forEach((d, i) => d.addEventListener('click', () => { show(i); auto(); }));
  auto();
}

/* Tabs */
document.querySelectorAll('.tab[data-tab]').forEach(t => t.addEventListener('click', () => {
  document.querySelectorAll('.tab[data-tab], .panel').forEach(el => el.classList.remove('on'));
  t.classList.add('on'); document.getElementById(t.dataset.tab).classList.add('on');
}));

/* Gallery filters */
document.querySelectorAll('.tab[data-filter]').forEach(t => t.addEventListener('click', () => {
  document.querySelectorAll('.tab[data-filter]').forEach(b => b.classList.remove('on')); t.classList.add('on');
  const f = t.dataset.filter;
  document.querySelectorAll('.g-item').forEach(g => g.classList.toggle('hide', f !== 'all' && g.dataset.cat !== f));
}));

/* Lightbox */
const lb = document.getElementById('lightbox'), lbImg = lb.querySelector('img');
document.querySelectorAll('.g-item').forEach(g => g.addEventListener('click', () => {
  const img = g.querySelector('img'); if (!img) return;
  lbImg.src = img.src; lb.classList.add('open');
}));
lb.addEventListener('click', e => { if (e.target !== lbImg) lb.classList.remove('open'); });
addEventListener('keydown', e => { if (e.key === 'Escape') lb.classList.remove('open'); });

/* Reveal on scroll */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const t = e.target; t.classList.add('in'); io.unobserve(t); setTimeout(() => t.classList.remove('reveal', 'in'), 1000); } }), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* Counters */
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || '';
  const start = end > 1000 ? end - 120 : 0, t0 = performance.now(), dur = 1700;
  const step = now => { const p = Math.min((now - t0) / dur, 1); el.textContent = Math.round(start + (end - start) * (1 - Math.pow(1 - p, 3))) + suf; if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step); cio.unobserve(el);
}), { threshold: .6 });
document.querySelectorAll('[data-count]').forEach(el => cio.observe(el));

/* Contact form: only says "sent" when the message really was sent */
document.querySelectorAll('form.form').forEach(f => f.addEventListener('submit', async e => {
  e.preventDefault();
  const note = f.querySelector('.ok'), say = (t, ok) => { note.textContent = t; note.classList.toggle('err', !ok); note.hidden = false; };
  if (!FORM_ENDPOINT) return say('This form is not connected yet, so your message was not sent.');
  const b = f.querySelector('button'); b.disabled = true;
  try {
    const res = await fetch(FORM_ENDPOINT, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } });
    if (!res.ok) throw 0;
    f.reset(); say('Thank you. Your message has been sent.', true);
  } catch { say('Your message could not be sent. Please try again.'); }
  b.disabled = false;
}));

/* 3D tilt on hero portrait */
const frame = document.querySelector('.hp-frame');
if (frame && matchMedia('(hover:hover)').matches) {
  const wrap = frame.parentElement;
  wrap.addEventListener('mousemove', e => {
    const r = wrap.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    frame.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) scale(1.02)`;
  });
  wrap.addEventListener('mouseleave', () => frame.style.transform = '');
}
/* Hero background: also auto-advance photos independently if slider absent */

/* ===== Hover v2: spotlight, tilt, magnetic buttons, hero light ===== */
if (matchMedia('(hover:hover)').matches) {
  document.querySelectorAll('.step,.hub,.icard,.card,.gen:not(.hl),.regions div,.press a,.forum,.c-info div,.pillar').forEach(el => {
    el.classList.add('spot');
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });
  document.querySelectorAll('.v-img,.fcard,.visual>.kphoto:not(.small)').forEach(el => {
    el.classList.add('tilt');
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-6px)`;
    });
    el.addEventListener('mouseleave', () => el.style.transform = '');
  });
  document.querySelectorAll('.btn').forEach(b => {
    b.addEventListener('mousemove', e => {
      const r = b.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
      b.style.transform = `translate(${x * .18}px,${y * .3 - 2}px)`;
    });
    b.addEventListener('mouseleave', () => b.style.transform = '');
  });
  const hero = document.querySelector('.hero');
  if (hero) {
    const light = document.createElement('span'); light.className = 'hero-light'; hero.appendChild(light);
    hero.addEventListener('mousemove', e => {
      const r = hero.getBoundingClientRect();
      light.style.transform = `translate(${e.clientX - r.left}px,${e.clientY - r.top}px)`;
    });
  }
}
