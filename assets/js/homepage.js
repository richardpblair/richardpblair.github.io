/* Concept A | Homepage navigation; no vendor JavaScript dependencies. */
(() => {
  'use strict';
  const header = document.getElementById('header');
  const toggle = header?.querySelector('.header-toggle');
  const nav = document.getElementById('navmenu');
  const topLink = document.getElementById('scroll-top');
  if (!header || !toggle || !nav) return;

  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const sections = [...document.querySelectorAll('main > section[id]')];
  const mobile = window.matchMedia('(max-width: 991.98px)');

  function setMenu(open) {
    header.classList.toggle('header-show', open);
    toggle.classList.toggle('bi-list', !open);
    toggle.classList.toggle('bi-x', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  }

  toggle.addEventListener('click', () => setMenu(!header.classList.contains('header-show')));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && header.classList.contains('header-show')) {
      setMenu(false);
      toggle.focus();
    }
  });
  links.forEach(link => link.addEventListener('click', () => {
    if (!header.classList.contains('header-show')) return;
    setMenu(false);
    const target = document.getElementById(link.hash.slice(1));
    if (target) {
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
  }));
  mobile.addEventListener('change', () => setMenu(false));

  let scheduled = false;
  function updateScroll() {
    scheduled = false;
    const y = window.scrollY;
    const offset = header.getBoundingClientRect().height + 24;
    let current = sections[0]?.id;
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= offset) current = section.id;
    }
    if (y + window.innerHeight >= document.documentElement.scrollHeight - 2) {
      current = sections[sections.length - 1]?.id;
    }
    links.forEach(link => {
      const active = link.hash === `#${current}`;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    topLink?.classList.toggle('active', y > 100);
  }
  function scheduleUpdate() {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(updateScroll);
  }
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('load', scheduleUpdate);
  setMenu(false);
  scheduleUpdate();
})();