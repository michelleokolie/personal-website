// Michelle Okolie — personal site
// Two behaviors, ported from the Claude Design prototype's DCLogic component:
//  1. Reveal-on-scroll for [data-reveal] sections (IntersectionObserver).
//  2. Nav scroll-spy: highlights the current section and flips the nav's
//     color scheme between "over the steel hero" (light-on-dark) and
//     "over the paper page" (dark-on-light). On the mobile top-bar layout
//     the nav background is always steel, so it stays in the light scheme.

(function () {
  var SECTION_IDS = ['about', 'work', 'experience', 'now', 'elsewhere', 'contact'];
  var isMobileNav = function () {
    return window.matchMedia('(max-width: 860px)').matches;
  };

  function initReveal() {
    var targets = document.querySelectorAll('[data-reveal]');
    if (!targets.length) return;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    targets.forEach(function (t) { observer.observe(t); });
  }

  function initNavSpy() {
    var links = Array.prototype.slice.call(document.querySelectorAll('[data-navlink]'));
    var brand = document.querySelector('[data-navbrand]');
    var foot = document.querySelector('[data-navfoot]');
    var hero = document.getElementById('top');
    if (!links.length || !hero) return;

    function computeActive() {
      var vh = window.innerHeight;
      var last = document.getElementById(SECTION_IDS[SECTION_IDS.length - 1]);
      if (last && last.getBoundingClientRect().bottom <= vh + 6) {
        return SECTION_IDS[SECTION_IDS.length - 1];
      }
      var line = vh * 0.34;
      var found = SECTION_IDS[0];
      SECTION_IDS.forEach(function (id) {
        var node = document.getElementById(id);
        if (node && node.getBoundingClientRect().top <= line) found = id;
      });
      return found;
    }

    function paint() {
      var active = computeActive();
      var overHero = isMobileNav() ? true : hero.getBoundingClientRect().bottom > 80;
      var idleColor = overHero ? 'var(--color-accent-300)' : 'var(--color-neutral-600)';
      var onColor = overHero ? '#f2f2f3' : 'var(--color-accent-700)';

      if (brand) brand.style.color = overHero ? '#f2f2f3' : 'var(--color-text)';
      if (foot) foot.style.color = overHero ? 'var(--color-accent-400)' : 'var(--color-neutral-500)';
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

  document.addEventListener('DOMContentLoaded', function () {
    initReveal();
    initNavSpy();
    initYear();
  });
})();
