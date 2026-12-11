(() => {
  const render = createTeamStudio();
  if (!render) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const names = ['radia', 'salma', 'youssef', 'lina', 'amine'];
  const size = 512;
  const portraits = [];
  for (const img of document.querySelectorAll('.team-avatar, .founder-photo img')) {
    const index = names.indexOf(img.src.split('/').pop().split('-')[0]);
    if (index < 0) continue;
    let frame = img.parentElement;
    if (!frame.matches('.founder-photo')) {
      frame = document.createElement('div');
      img.before(frame);
      frame.append(img);
    }
    frame.classList.add('member-portrait');
    const back = document.createElement('div');
    back.className = 'portrait-greeting';
    back.setAttribute('aria-hidden', 'true');
    back.innerHTML = '<canvas></canvas><strong></strong>';
    back.lastChild.textContent = frame.closest('.english-destination') ? 'Hi!' : 'سلام!';
    const canvas = back.firstChild;
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) continue;
    frame.append(back);
    portraits.push({frame, ctx, index});
  }

  function draw(portrait, seconds) {
    portrait.ctx.drawImage(render(portrait.index, seconds), 0, 0);
  }

  function greet() {
    if (document.hidden || motion.matches) return;
    const visible = portraits.filter(({frame}) => {
      const r = frame.getBoundingClientRect();
      return r.width && r.top < innerHeight && r.bottom > 0 && r.left < innerWidth && r.right > 0;
    });
    if (!visible.length) return;
    const start = performance.now();
    visible.forEach(p => { draw(p, 0); p.frame.classList.add('is-waving'); });
    let lastFrame = start;
    function tick(now) {
      const elapsed = now - start;
      if (elapsed >= 2100 || document.hidden || motion.matches) {
        visible.forEach(p => p.frame.classList.remove('is-waving'));
        return;
      }
      if (now - lastFrame >= 1000 / 24) {
        visible.forEach(p => draw(p, elapsed / 1000));
        lastFrame = now;
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  setInterval(greet, 5000);
})();
