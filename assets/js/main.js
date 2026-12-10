/**
* Template Name: MyPage
* Template URL: https://bootstrapmade.com/mypage-bootstrap-personal-template/
* Updated: Sep 20 2025 with Bootstrap v5.3.8
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Header toggle
   */
const headerToggleBtn = document.querySelector('.header-toggle');

function headerToggle() {
  const header = document.querySelector('#header');

  if (!header || !headerToggleBtn) return;

  const isOpen = header.classList.toggle('header-show');

  headerToggleBtn.classList.toggle('bi-list', !isOpen);
  headerToggleBtn.classList.toggle('bi-x', isOpen);

  headerToggleBtn.setAttribute(
    'aria-expanded',
    String(isOpen)
  );s

  headerToggleBtn.setAttribute(
    'aria-label',
    isOpen ? 'Close navigation' : 'Open navigation'
  );
}

if (headerToggleBtn) {
  headerToggleBtn.addEventListener('click', headerToggle);
}

document.addEventListener('keydown', function (event) {
  if (
    event.key === 'Escape' &&
    document.querySelector('#header.header-show')
  ) {
    headerToggle();
    headerToggleBtn.focus();
  }
});

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.header-show')) {
        headerToggle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Animate the skills items on reveal
   */
  let skillsAnimation = document.querySelectorAll('.skills-animation');
  skillsAnimation.forEach((item) => {
    new Waypoint({
      element: item,
      offset: '80%',
      handler: function(direction) {
        let progress = item.querySelectorAll('.progress .progress-bar');
        progress.forEach(el => {
          el.style.width = el.getAttribute('aria-valuenow') + '%';
        });
      }
    });
  });

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

// Initialize Typed.js
document.addEventListener("DOMContentLoaded", function () {
  const typedElement = document.querySelector(".typed");

  if (typedElement) {
    const items = typedElement.getAttribute("data-typed-items").split(", ");
    const typeSpeed = parseInt(typedElement.getAttribute("data-type-speed")) || 100;
    const backSpeed = parseInt(typedElement.getAttribute("data-back-speed")) || 50;
    const holdDelay = parseInt(typedElement.getAttribute("data-hold-delay")) || 2000;

    new Typed(".typed", {
      strings: items,
      typeSpeed: typeSpeed,
      backSpeed: backSpeed,
      backDelay: holdDelay,
      loop: true
    });
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const image = document.querySelector(".hero-image .main-image");

  if (image) {
    window.addEventListener("mousemove", (e) => {
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      // mouse position from 0 → 1
      const xRatio = e.clientX / viewportWidth;
      const yRatio = e.clientY / viewportHeight;

      // convert to -0.5 → 0.5
      const xFromCenter = xRatio - 0.5;
      const yFromCenter = yRatio - 0.5;

      // adjust tilt strength here
      const rotateY = xFromCenter * 30;     // left/right
      const rotateX = yFromCenter * -30;    // up/down

      image.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
    });

    // optional: recenters on mouse leave window
    window.addEventListener("mouseout", () => {
      image.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
  }
});

})();