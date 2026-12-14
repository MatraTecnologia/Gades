/* PREENCHER antes de publicar: número real do WhatsApp (só dígitos, com 55 e DDD). Vazio = o formulário abre o e-mail. */
const WHATSAPP = "";
const EMAIL = "contato@gades.com.br";

const form = document.getElementById('form');
if (form) form.addEventListener('submit', e => {
  e.preventDefault();
  const v = id => document.getElementById(id).value.trim();
  const msg = `Olá, quero agendar o diagnóstico.\nNome: ${v('nome')}\nEmpresa: ${v('empresa')}\nWhatsApp: ${v('tel')}\nRegime: ${v('regime')}\nPágina: ${document.title}`;
  const url = WHATSAPP
    ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`
    : `mailto:${EMAIL}?subject=${encodeURIComponent('Diagnóstico - ' + v('empresa'))}&body=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
  document.getElementById('ok').style.display = 'block';
});

const hd = document.querySelector('header'), flt = document.getElementById('flt'),
      hero = document.getElementById('inicio'), ct = document.getElementById('contato');
document.querySelectorAll('.hero h1 .w').forEach((w, i) => w.style.animationDelay = (.15 + i * .07) + 's');
const onScroll = () => {
  const y = scrollY, h = hero ? hero.offsetHeight - 80 : 0;
  hd.classList.toggle('solid', !hero || y > h);
  if (flt) {
    const nearForm = ct && ct.getBoundingClientRect().top < innerHeight * .8;
    flt.classList.toggle('on', y > h && !nearForm);
  }
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();

const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('on'); io.unobserve(x.target); } }), { threshold: .12 });
document.querySelectorAll('.rv').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 90 + 'ms'; io.observe(el); });

/* abertura rotativa: frases de js/novidades.js (só na página inicial) */
(() => {
  const L = (window.NOVIDADES || []).filter(n => !n.ate || new Date() <= new Date(n.ate + 'T23:59:59'));
  const hero = document.querySelector('.hero:not(.sub)'), slide = document.getElementById('slide'), bar = document.getElementById('nvBar');
  if (!hero || !slide || L.length < 2) return;
  const T = 7000, tag = document.getElementById('nvTag'), h1 = document.getElementById('nvH'),
        p = document.getElementById('nvP'), lk = document.getElementById('nvLink'), wrap = hero.querySelector('.wrap');
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const imgs = L.map((n, i) => {
    const im = new Image(); im.decoding = "async"; im.src = "img/" + n.img; im.alt = ""; im.className = "hx";
    hero.insertBefore(im, wrap); return im;
  });
  bar.style.setProperty('--t', T + 'ms');
  const bts = L.map((n, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.innerHTML = '<i></i>';
    b.setAttribute('aria-label', 'Mostrar: ' + n.h.replace(/\*/g, ''));
    b.addEventListener('click', () => ir(i)); bar.appendChild(b); return b;
  });
  const titulo = h => {
    let em = false;
    return h.split(/\s+/).filter(Boolean).map((w, k) => {
      let o = em ? '<em>' : '';
      for (const ch of w) { if (ch === '*') { o += em ? '</em>' : '<em>'; em = !em; } else o += esc(ch); }
      if (em) o += '</em>';
      return `<span class="w" style="animation-delay:${(.05 + k * .045).toFixed(2)}s">${o}</span>`;
    }).join(' ');
  };
  let at = 0, tm = null;
  const marca = () => bts.forEach((b, i) => { b.className = i < at ? 'feito' : ''; });
  const liga = () => { const b = bts[at]; b.classList.remove('on'); void b.offsetWidth; b.classList.add('on'); };
  const ir = i => {
    if (i === at) return;
    at = (i + L.length) % L.length; const n = L[at];
    const im = imgs[at], troca = () => imgs.forEach((x, j) => x.classList.toggle("on", j === at));
    (im.decode ? Promise.race([im.decode().catch(() => {}), new Promise(r => setTimeout(r, 400))]) : Promise.resolve()).then(troca);
    slide.classList.add("sai"); lk.style.opacity = 0; hero.classList.add("nv-on");
    setTimeout(() => {
      tag.textContent = n.tag;
      tag.classList.toggle('novo', at > 0); hero.classList.toggle('nv-n', at > 0);
      if (n.fonte) { tag.href = n.fonte; tag.target = '_blank'; tag.rel = 'noopener'; tag.title = 'Fonte oficial'; }
      else { tag.removeAttribute('href'); tag.removeAttribute('target'); tag.removeAttribute('title'); }
      h1.innerHTML = titulo(n.h); p.textContent = n.p;
      lk.href = n.link[0]; lk.textContent = n.link[1]; lk.style.opacity = 1;
      slide.classList.remove('sai'); marca(); liga();
    }, 350);
    agenda();
  };
  let ini = 0, resto = T;
  function agenda(ms = T) { clearTimeout(tm); ini = Date.now(); resto = ms; tm = setTimeout(() => ir(at + 1), ms); }
  if (matchMedia('(hover:hover)').matches) {
  hero.addEventListener('mouseenter', () => { hero.classList.add('pausa'); clearTimeout(tm); resto = Math.max(800, resto - (Date.now() - ini)); });
  hero.addEventListener('mouseleave', () => { hero.classList.remove('pausa'); agenda(resto); });
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) clearTimeout(tm); else { liga(); agenda(); } });
  marca(); liga(); agenda();
})();
