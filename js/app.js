(() => {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Faixa de especialidades: troca sozinha e avança ao toque
  const words = $$('.word');
  const spotDots = $$('.spot-dots i');
  let word = 0;
  let timer;
  const nextWord = () => {
    const previous = words[word];
    word = (word + 1) % words.length;
    previous.classList.replace('is-active', 'is-exiting');
    setTimeout(() => previous.classList.remove('is-exiting'), 560);
    words[word].classList.add('is-active');
    spotDots.forEach((d, i) => d.classList.toggle('active', i === word));
  };
  const restart = () => {
    clearInterval(timer);
    if (!still) timer = setInterval(nextWord, 3000);
  };
  $('#spotlight').addEventListener('click', () => { nextWord(); restart(); });
  restart();

  // Galeria
  const track = $('#track');
  const slides = $$('.slide');
  const dots = $$('.dot');
  let current = 0;
  const mark = (i) => {
    current = i;
    dots.forEach((d, k) => d.classList.toggle('active', k === i));
  };
  const go = (i) => {
    const target = (i + slides.length) % slides.length;
    track.scrollTo({ left: slides[target].offsetLeft, behavior: still ? 'auto' : 'smooth' });
    mark(target);
  };
  $('#prev').addEventListener('click', () => go(current - 1));
  $('#next').addEventListener('click', () => go(current + 1));
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
  let scrollEnd;
  track.addEventListener('scroll', () => {
    clearTimeout(scrollEnd);
    scrollEnd = setTimeout(() => {
      // no fim da faixa o último slide não chega à borda esquerda
      if (track.scrollLeft >= track.scrollWidth - track.clientWidth - 2) return mark(slides.length - 1);
      const gaps = slides.map((s) => Math.abs(s.offsetLeft - track.scrollLeft));
      mark(gaps.indexOf(Math.min(...gaps)));
    }, 80);
  }, { passive: true });

  // Foto ampliada
  const box = $('#lightbox');
  slides.forEach((s) => s.addEventListener('click', () => {
    const photo = s.querySelector('img');
    const big = box.querySelector('img');
    big.src = photo.src;
    big.alt = photo.alt;
    box.showModal();
  }));
  box.addEventListener('click', (e) => { if (e.target.tagName !== 'IMG') box.close(); });

  // Compartilhar
  const toast = $('#toast');
  let hide;
  const say = (text) => {
    toast.textContent = text;
    toast.classList.add('show');
    clearTimeout(hide);
    hide = setTimeout(() => toast.classList.remove('show'), 2200);
  };
  $('#shareBtn').addEventListener('click', async () => {
    const data = { title: document.title, text: 'Prevê antes de executar', url: location.href };
    if (navigator.share) {
      try { await navigator.share(data); return; } catch (error) { if (error.name === 'AbortError') return; }
    }
    try { await navigator.clipboard.writeText(location.href); say('Link copiado!'); }
    catch { say('Não foi possível copiar'); }
  });

  // Entrada das seções ao rolar
  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js');
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }), { threshold: 0.1 });
    $$('.reveal').forEach((el) => observer.observe(el));
  }

  // Partículas e brilhos sobre o fundo claro
  const canvas = $('#starfield');
  const ctx = canvas.getContext('2d');
  let width, height, specks, sparkles;
  const random = (min, max) => min + Math.random() * (max - min);
  const size = () => {
    width = canvas.width = innerWidth;
    height = canvas.height = innerHeight;
    specks = Array.from({ length: Math.min(75, Math.floor((width * height) / 14000)) }, () => ({
      x: random(0, width), y: random(0, height), r: random(.35, 1.5), alpha: random(.05, .21), rise: random(.03, .17), phase: random(0, 6.28)
    }));
    sparkles = Array.from({ length: 12 }, () => ({ x: random(0, width), y: random(0, height), r: random(3, 7.5), phase: random(0, 6.28), speed: random(.008, .028) }));
    if (still) draw();
  };
  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#0f0f0f';
    for (const p of specks) {
      if (!still) {
        p.y -= p.rise;
        p.phase += .012;
        if (p.y < -4) { p.y = height + 4; p.x = random(0, width); }
      }
      ctx.globalAlpha = p.alpha * (.65 + .35 * Math.sin(p.phase));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, 6.283);
      ctx.fill();
    }
    for (const s of sparkles) {
      if (!still) s.phase += s.speed;
      ctx.globalAlpha = Math.max(0, Math.sin(s.phase)) * .22;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const radius = i % 2 ? s.r * .22 : s.r;
        ctx.lineTo(s.x + Math.cos((i * Math.PI) / 4) * radius, s.y + Math.sin((i * Math.PI) / 4) * radius);
      }
      ctx.fill();
    }
    if (!still) requestAnimationFrame(draw);
  };
  addEventListener('resize', size);
  size();
  if (!still) draw();
})();
