/* PREENCHER antes de publicar: número real do WhatsApp (só dígitos, com 55 e DDD). Vazio = o formulário abre o e-mail. */
const WHATSAPP = "5543999016496";
const EMAIL = "william@gades.com.br";

const form = document.getElementById('form');
if (form) form.addEventListener('submit', e => {
  e.preventDefault();
  const v = id => document.getElementById(id).value.trim();
  // Nome e empresa com iniciais maiúsculas (preposições ficam minúsculas)
  const cap = s => s.toLowerCase().replace(/(^|\s)(\S)/g, (m, a, b) => a + b.toUpperCase())
                    .replace(/\s(D[aeo]s?|E)\s/g, m => m.toLowerCase());
  // Telefone: (43) 99999-9999
  const fone = s => {
    let d = s.replace(/\D/g, ''); if (d.length > 11 && d.startsWith('55')) d = d.slice(2);
    if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
    if (d.length === 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
    return s;
  };
  const nome = cap(v('nome')), primeiro = nome.split(' ')[0], empresa = cap(v('empresa'));
  const pag = document.title.split('|')[0].trim();
  const assunto = /^Gades/.test(pag) ? '' : `\nVim pela página *${pag}*.`;
  const msg = `Olá! Sou ${primeiro} e encontrei a Gades pelo site.\n`
    + `Gostaria de agendar um *diagnóstico tributário*.${assunto}\n\n`
    + `*Nome:* ${nome}\n*Empresa:* ${empresa}\n*Regime tributário:* ${v('regime')}\n*Telefone:* ${fone(v('tel'))}`;
  const url = WHATSAPP
    ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`
    : `mailto:${EMAIL}?subject=${encodeURIComponent('Diagnóstico tributário - ' + empresa)}&body=${encodeURIComponent(msg.replace(/\*/g, ''))}`;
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

/* abertura rotativa: frases de js/novidades.js (só na página inicial).
   Um único relógio controla a troca e a barra de progresso. */
(() => {
  const L = (window.NOVIDADES || []).filter(n => !n.ate || new Date() <= new Date(n.ate + 'T23:59:59'));
  const hero = document.querySelector('.hero:not(.sub)'), slide = document.getElementById('slide'), bar = document.getElementById('nvBar');
  if (!hero || !slide || L.length < 2) return;
  const T = 5000, tag = document.getElementById('nvTag'), h1 = document.getElementById('nvH'),
        p = document.getElementById('nvP'), lk = document.getElementById('nvLink'), cta = document.getElementById('nvCta'), wrap = hero.querySelector('.wrap');
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const imgs = L.map(n => {
    const im = new Image(); im.decoding = 'async'; im.dataset.src = 'img/' + n.img; im.alt = ''; im.className = 'hx';
    hero.insertBefore(im, wrap); return im;
  });
  /* carrega só a foto da vez e a próxima (antes baixava todas ao abrir a página) */
  const carrega = i => { const im = imgs[(i + imgs.length) % imgs.length]; if (!im.src) im.src = im.dataset.src; };
  carrega(0); carrega(1);
  const bts = L.map((n, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.innerHTML = '<i></i>';
    b.setAttribute('aria-label', 'Mostrar: ' + n.h.replace(/\*/g, ''));
    b.addEventListener('click', () => ir(i)); bar.appendChild(b); return b;
  });
  const fills = bts.map(b => b.firstChild);
  const titulo = h => {
    let em = false;
    return h.split(/\s+/).filter(Boolean).map((w, k) => {
      let o = em ? '<em>' : '';
      for (const ch of w) { if (ch === '*') { o += em ? '</em>' : '<em>'; em = !em; } else o += esc(ch); }
      if (em) o += '</em>';
      return `<span class="w" style="animation-delay:${(.05 + k * .045).toFixed(2)}s">${o}</span>`;
    }).join(' ');
  };

  let at = 0, passado = 0, ultimo = performance.now(), trocaTm = null;
  const pinta = () => fills.forEach((f, i) => {
    f.style.width = (i < at ? 100 : i > at ? 0 : Math.min(100, passado / T * 100)) + '%';
  });
  function ir(i) {
    i = (i + L.length) % L.length;
    if (i === at) return;
    at = i; passado = 0; pinta();
    carrega(at); carrega(at + 1);
    const n = L[at], im = imgs[at], troca = () => imgs.forEach((x, j) => x.classList.toggle('on', j === at));
    (im.decode ? Promise.race([im.decode().catch(() => {}), new Promise(r => setTimeout(r, 400))]) : Promise.resolve()).then(troca);
    slide.classList.add('sai'); lk.style.opacity = 0; if (cta) cta.style.opacity = 0; hero.classList.add('nv-on');
    clearTimeout(trocaTm);
    trocaTm = setTimeout(() => {
      tag.textContent = n.tag;
      tag.classList.toggle('novo', !!n.novo);
      if (n.fonte) { tag.href = n.fonte; tag.target = '_blank'; tag.rel = 'noopener'; tag.title = 'Fonte oficial'; }
      else { tag.removeAttribute('href'); tag.removeAttribute('target'); tag.removeAttribute('title'); }
      h1.innerHTML = titulo(n.h); p.textContent = n.p;
      lk.href = n.link[0]; lk.textContent = n.link[1]; lk.style.opacity = 1;
      if (cta) { cta.textContent = n.cta || 'Quero saber quanto'; cta.style.opacity = 1; }
      slide.classList.remove('sai');
    }, 350);
  }
  const tick = () => {
    const agora = performance.now(), dt = Math.min(agora - ultimo, 100); ultimo = agora;
    if (!document.hidden) {
      passado += dt;
      if (passado >= T) ir(at + 1); else pinta();
    }
  };
  pinta(); setInterval(tick, 40);
})();


/* menu do celular */
(() => {
  const bt = document.getElementById('menuBt'), hd = document.querySelector('header');
  if (!bt) return;
  const fecha = () => { hd.classList.remove('aberto'); document.body.classList.remove('trava'); bt.setAttribute('aria-expanded', 'false'); bt.setAttribute('aria-label', 'Abrir menu'); };
  bt.addEventListener('click', () => {
    const abrir = !hd.classList.contains('aberto');
    if (!abrir) return fecha();
    hd.classList.add('aberto'); document.body.classList.add('trava');
    bt.setAttribute('aria-expanded', 'true'); bt.setAttribute('aria-label', 'Fechar menu');
  });
  hd.querySelectorAll('nav a').forEach(a => a.addEventListener('click', fecha));
  addEventListener('keydown', e => { if (e.key === 'Escape') fecha(); });
  addEventListener('resize', () => { if (innerWidth > 1240) fecha(); });
})();
