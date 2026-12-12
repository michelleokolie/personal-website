// Michelle Okolie — personal site
// Two small behaviors:
//  1. Nav scroll-spy: highlights the current section and flips the nav's
//     color scheme between "over the steel hero" (light-on-dark) and
//     "over the paper page" (dark-on-light). On the mobile top-bar layout
//     the nav background is always steel, so it stays in the light scheme.
//  2. Footer year, so it never goes stale.

(function () {
  var SECTION_IDS = ['about', 'education', 'experience', 'projects', 'leadership', 'skills', 'elsewhere', 'contact'];
  var isMobileNav = function () {
    return window.matchMedia('(max-width: 860px)').matches;
  };

  // Sections can be taken off the page with the `hidden` attribute (e.g. Elsewhere);
  // their nav links hide with them and they're skipped by the spy.
  function presentSections() {
    return SECTION_IDS.filter(function (id) {
      var node = document.getElementById(id);
      return node && !node.hidden;
    });
  }

  function initNavSpy() {
    var links = Array.prototype.slice.call(document.querySelectorAll('[data-navlink]'));
    var brand = document.querySelector('[data-navbrand]');
    var hero = document.getElementById('top');
    if (!links.length || !hero) return;

    var present = presentSections();
    links.forEach(function (link) {
      link.hidden = present.indexOf(link.dataset.navlink) === -1;
    });

    function computeActive() {
      var vh = window.innerHeight;
      var last = document.getElementById(present[present.length - 1]);
      if (last && last.getBoundingClientRect().bottom <= vh + 6) {
        return present[present.length - 1];
      }
      var line = vh * 0.34;
      var found = present[0];
      present.forEach(function (id) {
        if (document.getElementById(id).getBoundingClientRect().top <= line) found = id;
      });
      return found;
    }

    function paint() {
      var active = computeActive();
      var overHero = isMobileNav() ? true : hero.getBoundingClientRect().bottom > 80;
      var idleColor = overHero ? 'var(--color-accent-300)' : 'var(--color-neutral-600)';
      var onColor = overHero ? '#f2f2f3' : 'var(--color-accent-700)';

      if (brand) brand.style.color = overHero ? '#f2f2f3' : 'var(--color-text)';
      links.forEach(function (link) {
        var isActive = !overHero && link.dataset.navlink === active;
        link.style.color = isActive ? onColor : idleColor;
      });
    }

    var opts = { passive: true, capture: true };
    window.addEventListener('scroll', paint, opts);
    document.addEventListener('scroll', paint, opts);
    window.addEventListener('resize', paint);
    window.addEventListener('load', paint);

    if (window.ResizeObserver) {
      new ResizeObserver(paint).observe(hero);
    }

    requestAnimationFrame(paint);
    setTimeout(paint, 300);
    paint();
  }

  function initYear() {
    var target = document.querySelector('[data-year]');
    if (target) target.textContent = new Date().getFullYear();
  }

  // Mobile top bar: fade whichever edge of the link row has more links past it.
  function initNavFade() {
    var row = document.querySelector('.nav-links');
    if (!row) return;
    function update() {
      var max = row.scrollWidth - row.clientWidth;
      row.classList.toggle('more-left', row.scrollLeft > 2);
      row.classList.toggle('more-right', row.scrollLeft < max - 2);
    }
    row.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('load', update);
    update();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initNavSpy();
    initNavFade();
    initYear();
  });
})();
