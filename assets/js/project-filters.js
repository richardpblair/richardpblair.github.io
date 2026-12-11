
/* Concept A | Stage 5: accessible project category filters. */
(function () {
  'use strict';

  const section = document.getElementById('portfolio');
  if (!section) return;

  const controls = section.querySelector('.pf-project-filters');
  const status = section.querySelector('#pf-project-status');
  const cards = Array.from(section.querySelectorAll('[data-project-category]'));

  if (!controls || !cards.length) return;

  const buttons = Array.from(controls.querySelectorAll('button[data-project-filter]'));

  if (!buttons.length) return;

  function filterProjects(category) {
    let visible = 0;

    cards.forEach(card => {
      const matches = category === 'all' || card.dataset.projectCategory === category;
      card.hidden = !matches;

      if (matches) visible++;
    });

    buttons.forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.projectFilter === category));
    });

    if (status) {
      status.textContent = `${visible} ${visible === 1 ? 'project' : 'projects'} displayed.`;
    }
  }

  buttons.forEach(button => {
    button.addEventListener('click', () => filterProjects(button.dataset.projectFilter));
  });

  controls.hidden = false;
  filterProjects('all');
})();
