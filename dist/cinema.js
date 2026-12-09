(() => {
  const root = document.documentElement;
  const story = document.querySelector('.money-story');
  const hero = document.querySelector('.hero');
  const chapters = [...document.querySelectorAll('.money-chapter')];
  const step = document.querySelector('.money-step');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let enabled = false;
  let pending = 0;
  let current = -1;
  const scenePause = document.createElement('button');
  scenePause.type = 'button';
  scenePause.className = 'motion-toggle compact money-pause';
  const pauseIcon = document.createElement('span');
  pauseIcon.className = 'motion-toggle-icon';
  pauseIcon.setAttribute('aria-hidden','true');
  const pauseLabel = document.createElement('span');
  pauseLabel.className = 'motion-label';
  scenePause.append(pauseIcon,pauseLabel);
  scenePause.addEventListener('click',()=>document.querySelector('.hero-bottom .motion-toggle')?.click());
  story?.querySelector('.money-stage')?.append(scenePause);
  const clamp = value => Math.min(1, Math.max(0, value));
  const smooth = value => { const t = clamp(value); return t*t*(3-2*t); };

  if (hero) {
    const atmosphere = document.createElement('div');
    atmosphere.className = 'hero-atmosphere';
    atmosphere.setAttribute('aria-hidden', 'true');
    [[7,18,2],[14,65,3],[32,40,2],[47,82,3],[59,17,3],[71,69,2],[84,33,4],[93,76,2],[52,52,2],[90,10,3]].forEach(([x,y,size], i) => {
      const dust = document.createElement('i');
      dust.className = 'hero-dust';
      dust.style.cssText = `--x:${x}%;--y:${y}%;--size:${size}px;--delay:${-i*.83}s`;
      atmosphere.append(dust);
    });
    hero.prepend(atmosphere);
  }

  function update() {
    pending = 0;
    if (!enabled || document.hidden || !story) return;
    const box = story.getBoundingClientRect();
    if (box.bottom < 0 || box.top > innerHeight) return;
    const progress = clamp(-box.top / Math.max(1,box.height-innerHeight));
    const reveal = smooth((progress-.18)/.38);
    const finale = smooth((progress-.65)/.35);
    const values = {
      '--story-progress':progress,
      '--panther-opacity':1-reveal,
      '--panther-x':`${-100*reveal}px`,
      '--panther-y':`${-25*progress}px`,
      '--panther-scale':1+.12*progress,
      '--card-opacity':reveal,
      '--card-x':`${innerWidth<=760 ? (1-reveal)*45-finale*5 : (1-reveal)*120+finale*16}px`,
      '--card-y':`${(1-reveal)*100-finale*32}px`,
      '--card-scale':.68+.32*reveal-.08*finale,
      '--card-turn':`${-30+45*progress}deg`,
      '--card-roll':`${-32+24*reveal+19*finale}deg`,
      '--ring-tilt':`${65-35*progress}deg`,
      '--ring-turn':`${-25+150*progress}deg`,
      '--word-x':`${-180*progress}px`,
      '--chip-y':`${-25*progress}px`,
      '--chip-opacity':.8-.65*reveal
    };
    Object.entries(values).forEach(([key,value])=>story.style.setProperty(key,String(value)));
    const next = progress<.34 ? 0 : progress<.7 ? 1 : 2;
    if (current!==next) {
      current=next;
      chapters.forEach((chapter,index)=>{
        const active=index===next;
        chapter.classList.toggle('is-current',active);
        chapter.setAttribute('aria-hidden',String(!active));
      });
      if(step) step.textContent=`0${next+1} — 03`;
    }
  }
  function schedule() {
    if (!pending) pending=requestAnimationFrame(update);
  }
  function sync() {
    // A hidden tab keeps its layout; all time-based motion is paused by motion.js.
    if (document.hidden) return;
    const action=root.classList.contains('motion-stopped') ? 'Ativar animações' : 'Pausar animações';
    scenePause.setAttribute('aria-label',action);
    scenePause.title=action;
    pauseLabel.textContent=action;
    const next = !reduced.matches && !root.classList.contains('motion-stopped') && innerHeight>=540;
    if (next!==enabled) {
      enabled=next;
      root.classList.toggle('cinema-ready',enabled);
      current=-1;
      if(!enabled) chapters.forEach(chapter=>{chapter.classList.remove('is-current');chapter.removeAttribute('aria-hidden');});
    }
    schedule();
  }
  if ('IntersectionObserver' in window) {
    const visibility=new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle('cinema-in-view',entry.isIntersecting)),{rootMargin:'50px'});
    [document.querySelector('.header'),hero,story].filter(Boolean).forEach(node=>visibility.observe(node));
  } else {
    [document.querySelector('.header'),hero,story].filter(Boolean).forEach(node=>node.classList.add('cinema-in-view'));
  }
  const observer=new MutationObserver(sync);
  observer.observe(root,{attributes:true,attributeFilter:['class']});
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',sync);
  window.addEventListener('pageshow',sync);
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener('change',sync);
  sync();
})();
