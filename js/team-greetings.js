(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const positions = {
    radia: '0% 0%', salma: '50% 0%', youssef: '100% 0%',
    lina: '0% 100%', amine: '50% 100%'
  };
  const cards = document.querySelectorAll('.founder-section, .team-card');
  for (const card of cards) {
    const member = card.querySelector('img').src.split('/').pop().split('-')[0];
    const back = document.createElement('div');
    back.className = 'member-greeting';
    back.setAttribute('aria-hidden', 'true');
    back.style.setProperty('--portrait-position', positions[member]);
    back.innerHTML = '<div class="greeting-portrait"><i></i></div><strong></strong>';
    back.lastElementChild.textContent = card.closest('.english-destination') ? 'Hi!' : 'سلام!';
    card.append(back);
  }

  setInterval(() => {
    if (document.hidden || motion.matches) return;
    for (const card of cards) {
      const bounds = card.getBoundingClientRect();
      if (!bounds.width || bounds.bottom <= 0 || bounds.top >= innerHeight ||
          bounds.right <= 0 || bounds.left >= innerWidth || card.matches(':focus-within')) continue;
      card.classList.add('is-greeting');
      setTimeout(() => card.classList.remove('is-greeting'), 3000);
    }
  }, 10000);
})();
