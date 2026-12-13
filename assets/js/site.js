/* Backpack Bharat: light GSAP animations. Content stays visible if this fails or motion is reduced. */
(function () {
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  if (!window.gsap) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  // Split the hero headline into words (keeps <em> styling).
  function wrapWords(node) {
    Array.prototype.slice.call(node.childNodes).forEach(function (n) {
      if (n.nodeType === 3) {
        var frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          var w = document.createElement('span'); w.className = 'w';
          var i = document.createElement('span'); i.className = 'wi'; i.textContent = part;
          w.appendChild(i); frag.appendChild(w);
        });
        n.parentNode.replaceChild(frag, n);
      } else if (n.nodeType === 1) { wrapWords(n); }
    });
  }

  var hero = document.querySelector('[data-hero]');
  if (hero) {
    var title = hero.querySelector('[data-split]');
    if (title) wrapWords(title);

    var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.hero-title .wi', { yPercent: 115, duration: 0.85, stagger: 0.07 }, 0.1)
      .from('[data-hero-in]', { y: 22, opacity: 0, duration: 0.7, stagger: 0.09 }, 0.35)
      .from('.sun-g', { y: 70, opacity: 0, duration: 1.6, transformOrigin: '50% 50%' }, 0.1);

    gsap.to('.sun-halo', { attr: { r: 132 }, opacity: 0.12, duration: 3.2, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to('.cloud-a', { x: -50, duration: 9, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to('.cloud-b', { x: 60, duration: 12, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to('.wave-a', { x: -40, duration: 6, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to('.wave-b', { x: 36, duration: 7, repeat: -1, yoyo: true, ease: 'sine.inOut' });

    // Paper plane flying along the dotted route.
    var path = hero.querySelector('#flightPath'), plane = hero.querySelector('#plane');
    if (path && plane && path.getTotalLength) {
      var len = path.getTotalLength(), pos = { p: 0 };
      gsap.to(pos, {
        p: 1, duration: 10, repeat: -1, ease: 'none', delay: 0.6,
        onUpdate: function () {
          var a = path.getPointAtLength(pos.p * len), b = path.getPointAtLength(Math.min(len, pos.p * len + 2));
          var ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
          plane.setAttribute('transform', 'translate(' + a.x + ',' + a.y + ') rotate(' + ang + ')');
          plane.style.opacity = pos.p < 0.04 ? pos.p / 0.04 : pos.p > 0.94 ? (1 - pos.p) / 0.06 : 1;
        }
      });
    }

    // Count-up numbers (final value is already in the HTML).
    hero.querySelectorAll('[data-count]').forEach(function (el) {
      var target = parseInt(el.getAttribute('data-count'), 10);
      if (isNaN(target)) return;
      var o = { v: 0 };
      el.textContent = '0';
      gsap.to(o, { v: target, duration: 1.4, delay: 0.7, ease: 'power1.out',
        onUpdate: function () { el.textContent = Math.round(o.v); },
        onComplete: function () { el.textContent = target; } });
    });
  }

  if (!window.ScrollTrigger) return;

  // Fade-and-rise sections, with staggered children in grids.
  gsap.utils.toArray('[data-reveal]').forEach(function (el) {
    gsap.from(el, { y: 36, opacity: 0, duration: 0.8, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });
  gsap.utils.toArray('[data-stagger]').forEach(function (grid) {
    gsap.from(grid.children, { y: 30, opacity: 0, duration: 0.65, ease: 'power2.out', stagger: 0.09,
      scrollTrigger: { trigger: grid, start: 'top 90%', once: true } });
  });

  // Reading progress bar on guide pages.
  var bar = document.querySelector('.progress span'), art = document.querySelector('article');
  if (bar && art) {
    gsap.to(bar, { scaleX: 1, ease: 'none',
      scrollTrigger: { trigger: art, start: 'top top', end: 'bottom bottom', scrub: 0.3 } });
  }
})();
