(() => {
  const root = document.documentElement;
  const toggle = document.getElementById('theme');
  const preferred = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  let saved;
  try { saved = localStorage.getItem('academic-theme'); } catch {}
  function setTheme(theme) {
    root.dataset.theme = theme;
    toggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    toggle.setAttribute('aria-pressed', String(theme === 'dark'));
  }
  setTheme(saved === 'dark' || saved === 'light' ? saved : preferred);
  toggle.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try { localStorage.setItem('academic-theme', next); } catch {}
  });
  const links = [...document.querySelectorAll('nav a')];
  let pending = false;
  function highlight() {
    pending = false;
    let active = null;
    const threshold = document.querySelector('.site-header').offsetHeight + 45;
    for (const link of links) {
      const section = document.querySelector(link.hash);
      if (section.getBoundingClientRect().top <= threshold) active = link;
    }
    if (window.scrollY > 50 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) active = links.at(-1);
    for (const link of links) {
      link.classList.toggle('active', link === active);
      if (link === active) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    }
  }
  window.addEventListener('scroll', () => {
    if (!pending) { pending = true; requestAnimationFrame(highlight); }
  }, {passive:true});
  window.addEventListener('resize',highlight);
  highlight();
})();
