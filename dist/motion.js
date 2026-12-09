(() => {
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const precisePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const pauseButtons = [];
  const animations = new Set();
  let paused = false;
  let frame = 0;
  let refreshScroll = () => {};

  try { paused = localStorage.getItem('pipoupay-motion') === 'paused'; } catch {}
  const canMove = () => !paused && !reduced.matches && !document.hidden;

  function element(tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value) node.textContent = value;
    return node;
  }

  function animate(node, keyframes, options) {
    if (!canMove() || !node?.animate) return;
    const effect = node.animate(keyframes, options);
    animations.add(effect);
    effect.finished.then(() => animations.delete(effect), () => animations.delete(effect));
  }

  function scheduleScroll() {
    if (frame || document.hidden) return;
    frame = requestAnimationFrame(() => { frame = 0; refreshScroll(); });
  }

  function syncMotion() {
    root.classList.toggle('motion-stopped', !canMove());
    root.dataset.motion = canMove() ? 'running' : 'paused';
    if (!canMove()) animations.forEach(effect => effect.cancel());
    pauseButtons.forEach(button => {
      const action = paused ? 'Ativar animações' : 'Pausar animações';
      button.setAttribute('aria-label', action);
      button.title = action;
      button.querySelector('.motion-label').textContent = action;
      button.hidden = reduced.matches;
    });
    scheduleScroll();
  }

  function pauseControl(compact = false) {
    const button = element('button', 'motion-toggle' + (compact ? ' compact' : ''));
    button.type = 'button';
    const icon = element('span', 'motion-toggle-icon');
    icon.setAttribute('aria-hidden', 'true');
    button.append(icon, element('span', 'motion-label'));
    button.addEventListener('click', () => {
      paused = !paused;
      try { localStorage.setItem('pipoupay-motion', paused ? 'paused' : 'on'); } catch {}
      syncMotion();
    });
    pauseButtons.push(button);
    return button;
  }

  function buildGallery() {
    const grid = document.querySelector('#agentes .agents-grid');
    if (!grid) return;
    const agents = Array.from(grid.querySelectorAll('.agent-card'), card => ({
      name: card.querySelector('h3').textContent,
      animal: card.querySelector('.agent-picture span').textContent,
      description: card.querySelector('.agent-copy p').textContent,
      tag: card.querySelector('.agent-tag').textContent,
      image: card.querySelector('img').getAttribute('src'),
    }));
    if (agents.length < 3) return;
    const palettes = [
      ['#79422e','#ffcf86'], ['#624679','#e5b6ff'], ['#375f72','#a0e4fa'],
      ['#815638','#ffe298'], ['#356356','#a4ebcd'], ['#973f48','#ffbbac'],
    ];
    const gallery = element('div', 'team-gallery');
    gallery.setAttribute('role', 'region');
    gallery.setAttribute('aria-roledescription', 'carrossel');
    gallery.setAttribute('aria-label', 'Agentes Pipoupay');
    const scene = element('div', 'team-scene');
    const art = element('div', 'team-art');
    const orbit = element('div', 'team-orbit');
    orbit.setAttribute('aria-hidden', 'true');
    const sparks = element('div', 'team-particles');
    sparks.setAttribute('aria-hidden', 'true');
    [[10,32],[23,74],[83,19],[91,64],[40,12],[73,87],[7,62]].forEach(([x,y], i) => {
      const spark = element('i');
      spark.style.cssText = '--x:'+x+'%;--y:'+y+'%;--delay:'+(-i*1.23)+'s;--size:'+(i%3*4+5)+'px';
      sparks.append(spark);
    });
    const deck = element('div', 'team-deck');
    const status = element('div', 'team-profile');
    status.setAttribute('aria-live', 'polite');
    status.setAttribute('aria-atomic', 'true');
    const specialty = element('p', 'team-specialty');
    const name = element('h3', 'team-name');
    const description = element('p', 'team-description');
    status.append(specialty, name, description);
    const controls = element('div', 'team-direction');
    const count = element('span', 'team-count');
    count.setAttribute('aria-hidden', 'true');
    function arrow(label, glyph, step) {
      const button = element('button', 'team-arrow', glyph);
      button.type = 'button';
      button.setAttribute('aria-label', label);
      button.addEventListener('click', () => show(current + step));
      return button;
    }
    controls.append(arrow('Agente anterior', '←', -1), count, arrow('Próximo agente', '→', 1));
    const info = element('div', 'team-info');
    info.append(status, controls);
    const nav = element('div', 'team-nav');
    nav.setAttribute('role', 'group');
    nav.setAttribute('aria-label', 'Escolha um agente');
    let current = 0;
    let suppressClick = false;
    const portraits = [];
    const selectors = [];
    agents.forEach((agent, i) => {
      const portrait = element('button', 'team-portrait');
      portrait.type = 'button';
      portrait.tabIndex = -1;
      portrait.setAttribute('aria-hidden', 'true');
      const artImage = element('img', 'team-portrait-image');
      artImage.src = agent.image;
      artImage.alt = '';
      artImage.loading = 'lazy';
      artImage.draggable = false;
      const symbol = element('img', 'team-portrait-symbol');
      symbol.src = 'assets/symbol-yellow.svg';
      symbol.alt = '';
      symbol.draggable = false;
      const animal = element('span', 'team-animal', agent.animal);
      portrait.append(artImage, symbol, animal);
      portrait.addEventListener('mousedown', event => event.preventDefault());
      portrait.addEventListener('click', () => { if (!suppressClick) show(i); });
      portraits.push(portrait);
      deck.append(portrait);
      const selector = element('button', 'team-selector');
      selector.type = 'button';
      const thumb = element('img');
      thumb.src = agent.image;
      thumb.alt = '';
      thumb.loading = 'lazy';
      selector.append(thumb, element('span', '', agent.name));
      selector.addEventListener('click', () => show(i));
      nav.append(selector);
      selectors.push(selector);
    });

    function show(index, moving = true) {
      const next = (index % agents.length + agents.length) % agents.length;
      if (moving && next === current) return;
      current = next;
      const agent = agents[current];
      const [color, accent] = palettes[current % palettes.length];
      gallery.style.setProperty('--team-color', color);
      gallery.style.setProperty('--team-accent', accent);
      portraits.forEach((portrait, i) => {
        let offset = (i - current + agents.length) % agents.length;
        if (offset > agents.length / 2) offset -= agents.length;
        portrait.dataset.offset = String(offset);
        selectors[i].setAttribute('aria-pressed', String(i === current));
        selectors[i].tabIndex = i === current ? 0 : -1;
      });
      name.textContent = agent.name;
      specialty.textContent = agent.tag;
      description.textContent = agent.description;
      count.textContent = String(current+1).padStart(2,'0')+' / '+String(agents.length).padStart(2,'0');
      if (moving) animate(status, [
        { opacity: .15, transform:'translateY(8px)' },
        { opacity: 1, transform:'translateY(0)' },
      ], { duration: 350, easing:'ease-out' });
    }
    gallery.addEventListener('keydown', event => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const next = { ArrowLeft: current-1, ArrowRight: current+1, Home: 0, End: agents.length-1 };
      if (!(event.key in next)) return;
      event.preventDefault();
      show(next[event.key]);
      if (nav.contains(event.target)) selectors[current].focus({ preventScroll:true });
    });

    let start = null;
    art.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0) return;
      suppressClick = false;
      start = { x:event.clientX, y:event.clientY, id:event.pointerId };
    });
    art.addEventListener('pointermove', event => {
      if (!start || event.pointerId !== start.id) return;
      const dx = event.clientX-start.x;
      if (Math.abs(dx) < 12 || Math.abs(dx) < Math.abs(event.clientY-start.y)*1.3) return;
      suppressClick = true;
      art.setPointerCapture(event.pointerId);
      if (canMove()) deck.style.setProperty('--drag', Math.max(-25,Math.min(25,dx/4))+'px');
    });
    function endDrag(event) {
      if (!start || start.id !== event.pointerId) return;
      const dx = event.clientX - start.x;
      if (event.type === 'pointerup' && Math.abs(dx)>36 && Math.abs(dx)>Math.abs(event.clientY-start.y)*1.3) {
        suppressClick = true;
        show(current + (dx<0 ? 1 : -1));
      }
      start = null;
      deck.style.removeProperty('--drag');
    }
    art.addEventListener('pointerup', endDrag);
    art.addEventListener('pointercancel', endDrag);
    art.append(orbit, sparks, deck);
    scene.append(info, art, pauseControl(true));
    gallery.append(scene, nav);
    show(0, false);
    grid.replaceWith(gallery);
  }

  buildGallery();
  const hero = document.querySelector('.hero');
  const heroVisual = hero?.querySelector('.hero-visual');
  const heroBottom = hero?.querySelector('.hero-bottom');
  if (heroBottom) heroBottom.prepend(pauseControl());
  const progress = element('div', 'reading-progress');
  progress.setAttribute('aria-hidden', 'true');
  document.body.prepend(progress);
  const scene = document.querySelector('.team-scene');
  const deck = scene?.querySelector('.team-deck');
  refreshScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = 'scaleX('+(max ? Math.min(1, Math.max(0, scrollY/max)) : 0)+')';
    if (!canMove()) return;
    if (hero && scrollY <= hero.offsetHeight + 100) {
      hero.style.setProperty('--hero-scroll', Math.min(30, Math.max(0,scrollY *.065))+'px');
    }
    if (scene) {
      const box = scene.getBoundingClientRect();
      if (box.top < innerHeight && box.bottom > 0) {
        const offset = (box.top + box.height/2 - innerHeight/2) / innerHeight;
        deck.style.setProperty('--scroll-tilt', Math.max(-5, Math.min(5, offset*8))+'deg');
      }
    }
  };
  if (heroVisual) {
    heroVisual.addEventListener('pointermove', event => {
      if (!canMove() || !precisePointer.matches) return;
      const bounds = heroVisual.getBoundingClientRect();
      heroVisual.style.setProperty('--hero-x', ((event.clientX-bounds.left)/bounds.width-.5)*15+'px');
      heroVisual.style.setProperty('--hero-y', ((event.clientY-bounds.top)/bounds.height-.5)*12+'px');
    });
    heroVisual.addEventListener('pointerleave', () => {
      heroVisual.style.removeProperty('--hero-x');
      heroVisual.style.removeProperty('--hero-y');
    });
  }
  if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        reveal.unobserve(entry.target);
        animate(entry.target, [
          { opacity:.25, translate:'0 18px' }, { opacity:1, translate:'0 0' },
        ], { duration:560, easing:'cubic-bezier(.2,.7,.2,1)' });
      });
    }, { threshold:.06 });
    document.querySelectorAll('.section-top,.intelligence-copy,.conversation,.card-stage,.story-heading,.feature,.calculator,.rewards-art,.start-grid article,.faq-grid>div:first-child,.closing-content').forEach(node=>reveal.observe(node));
    const visibility = new IntersectionObserver(entries => entries.forEach(entry => {
      entry.target.classList.toggle('motion-in-view',entry.isIntersecting);
    }));
    [scene,heroVisual].filter(Boolean).forEach(node=>visibility.observe(node));
  } else {
    [scene,heroVisual].filter(Boolean).forEach(node=>node.classList.add('motion-in-view'));
  }
  document.querySelector('.demo-prompts')?.addEventListener('click', event => {
    if (!event.target.closest('[data-demo]')) return;
    for (const id of ['demo-question','demo-answer']) {
      animate(document.getElementById(id), [
        { opacity:.16, translate:'0 6px' }, { opacity:1, translate:'0 0' },
      ], { duration:340, easing:'ease-out' });
    }
    document.querySelectorAll('.insight-bar i').forEach(node => animate(node, [
      { transform:'scaleX(.03)' }, { transform:'scaleX(1)' },
    ], { duration:550, easing:'cubic-bezier(.2,.8,.2,1)' }));
  });
  window.addEventListener('scroll', scheduleScroll, { passive:true });
  window.addEventListener('resize', scheduleScroll);
  document.addEventListener('visibilitychange', syncMotion);
  reduced.addEventListener('change', syncMotion);
  root.classList.add('motion-ready');
  syncMotion();
  if (hero && hero.getBoundingClientRect().bottom > 0) {
    hero.querySelectorAll('.hero-copy h1,.hero-description,.hero-actions').forEach((node, index) => {
      animate(node, [{ opacity: .25, translate: '0 14px' }, { opacity: 1, translate: '0 0' }],
        { duration: 580, delay: index * 55, easing: 'cubic-bezier(.18,.73,.25,1)', fill: 'backwards' });
    });
  }
})();
