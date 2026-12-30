(function () {
  'use strict';
  var root = document.querySelector('[data-portfolio]') || document.body;
  var controller = new AbortController();
  var options = { signal: controller.signal };
  var menu = root.querySelector('.menu-toggle');
  var nav = root.querySelector('#mobile-nav');
  function closeMenu(restoreFocus) {
    if (!menu || !nav) return;
    nav.hidden = true;
    menu.setAttribute('aria-expanded', 'false');
    menu.querySelector('span').textContent = '+';
    if (restoreFocus) menu.focus();
  }
  if (menu && nav) {
    menu.addEventListener('click', function () {
      var open = menu.getAttribute('aria-expanded') === 'true';
      nav.hidden = open;
      menu.setAttribute('aria-expanded', String(!open));
      menu.querySelector('span').textContent = open ? '+' : '−';
    }, options);
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) closeMenu(false);
    }, options);
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !nav.hidden) closeMenu(true);
    }, options);
    document.addEventListener('click', function (event) {
      if (!nav.hidden && !nav.contains(event.target) && !menu.contains(event.target)) closeMenu(false);
    }, options);
    window.addEventListener('resize', function () {
      if (window.innerWidth > 760) closeMenu(false);
    }, options);
  }
  var contact = root.querySelector('.vcard-link');
  if (contact) {
    contact.addEventListener('click', function (event) {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      var card = 'BEGIN:VCARD\r\nVERSION:3.0\r\nN:Raza;Muhammad;Zaeem;;\r\nFN:Muhammad Zaeem Raza\r\nTITLE:Managing Director\r\nORG:Business Link Consultancies\r\nTEL;TYPE=CELL:+971586412052\r\nEMAIL;TYPE=INTERNET:businesslink52@gmail.com\r\nURL:https://wa.me/971586412052\r\nEND:VCARD\r\n';
      var url = URL.createObjectURL(new Blob([card], { type: 'text/vcard;charset=utf-8' }));
      var link = document.createElement('a');
      link.href = url;
      link.download = 'zaeem-contact.vcf';
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 30000);
    }, options);
  }
  root.querySelectorAll('[data-year]').forEach(function (element) { element.textContent = String(new Date().getFullYear()); });
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var observer;
  if (!reduced.matches && 'IntersectionObserver' in window) {
    root.classList.add('js-motion');
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    root.querySelectorAll('.reveal').forEach(function (element) { observer.observe(element); });
  }
  function motionChanged() { if (reduced.matches) root.classList.remove('js-motion'); }
  reduced.addEventListener('change', motionChanged, options);
  var frame = root.querySelector('[data-tilt]');
  var fine = window.matchMedia('(min-width: 761px) and (hover: hover) and (pointer: fine)');
  if (frame) {
    frame.addEventListener('pointermove', function (event) {
      if (reduced.matches || !fine.matches) return;
      var rect = frame.getBoundingClientRect();
      var x = (event.clientX - rect.left) / rect.width - 0.5;
      var y = (event.clientY - rect.top) / rect.height - 0.5;
      frame.style.transform = 'perspective(1000px) rotateY(' + (x * 4) + 'deg) rotateX(' + (-y * 4) + 'deg)';
    }, options);
    frame.addEventListener('pointerleave', function () { frame.style.transform = ''; }, options);
  }
  root.setAttribute('data-interactive', 'true');
  document.addEventListener('portfolio:cleanup', function () {
    controller.abort();
    if (observer) observer.disconnect();
    root.classList.remove('js-motion');
    root.removeAttribute('data-interactive');
  }, { once: true, signal: controller.signal });
}());
