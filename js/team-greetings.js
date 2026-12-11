(async () => {
  const sheet = new Image();
  sheet.src = '../assets/team/greetings.webp';
  try { await sheet.decode(); } catch { return; }
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const names = ['radia', 'salma', 'youssef', 'lina', 'amine'];
  const size = sheet.naturalWidth / 3;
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
    portraits.push({frame, ctx, x: index % 3 * size, y: Math.floor(index / 3) * size});
  }

  // Bend the raised forearm around the elbow, tapering displacement to zero at the sleeve.
  function draw({ctx, x, y}, phase) {
    ctx.drawImage(sheet, x, y, size, size, 0, 0, size, size);
    const start = Math.round(size * .67);
    const end = Math.round(size * .90);
    for (let row = Math.floor(size * .23); row < size * .84; row += 2) {
      const shift = phase * size * .037 * Math.min(1, (.84 - row / size) / .48);
      const middle = end + shift;
      ctx.drawImage(sheet, x + start, y + row, end - start, 2, start, row, middle - start, 2);
      ctx.drawImage(sheet, x + end, y + row, size - end, 2, middle, row, size - middle, 2);
    }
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
    function tick(now) {
      const elapsed = now - start;
      if (elapsed >= 2100 || document.hidden || motion.matches) {
        visible.forEach(p => p.frame.classList.remove('is-waving'));
        return;
      }
      const phase = Math.sin(elapsed / 135) * Math.min(1, elapsed / 400, (2100 - elapsed) / 400);
      visible.forEach(p => draw(p, phase));
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  setInterval(greet, 5000);
})();
