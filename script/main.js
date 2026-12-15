(function () {
  'use strict';

  // Mobile nav toggle
  var navToggle = document.querySelector('.nav-toggle');
  var navList = document.querySelector('.nav-list');
  if (navToggle && navList) {
    navToggle.addEventListener('click', function () {
      var isOpen = navList.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });
  }

  // Accordion: open/close panel when trigger is clicked
  var triggers = document.querySelectorAll('.accordion-trigger');
  triggers.forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var item = trigger.closest('.accordion-item');
      var isOpen = item.classList.contains('is-open');
      item.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', !isOpen);
    });
  });

  // If page loaded with hash (e.g. work.html#education), open that accordion
  function openLinkedPanel() {
    var hash = window.location.hash.slice(1);
    if (hash) {
      var target = document.getElementById(hash);
      if (target && target.classList.contains('accordion-item')) {
        target.classList.add('is-open');
        var btn = target.querySelector('.accordion-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'true');
      }
    }
  }
  window.addEventListener('hashchange', openLinkedPanel);
  openLinkedPanel();
})();


(function () {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  // Draw two mirrored fans of curves around the text.
  const waves = hero.querySelector('.waves');
  for (let i = 0; i < 52; i++) {
    const t = i / 51;
    const curve = 'M-10 ' + (60 + 330*t) + ' C' + (360 + 320*t) +
      ' ' + (200 - 520*t) + ' ' + (110 - 500*t) + ' ' + (450 + 180*t) +
      ' ' + (690 - 480*t) + ' 620';
    for (const transform of ['', 'rotate(180 720 300)']) {
      const path = document.createElementNS(waves.namespaceURI, 'path');
      path.setAttribute('d', curve);
      path.setAttribute('transform', transform);
      waves.append(path);
    }
  }

  const slides = hero.querySelectorAll('.slide');
  const buttons = hero.querySelectorAll('[aria-pressed]');
  const playback = hero.querySelector('.playback');
  let current = 0;
  let timer;
  function show(index) {
    current = (index + slides.length) % slides.length;
    hero.dataset.slide = current;
    slides.forEach((slide, i) => {
      slide.hidden = i !== current;
      buttons[i].setAttribute('aria-pressed', String(i === current));
    });
  }
  function rotate(enabled) {
    clearInterval(timer);
    timer = enabled ? setInterval(() => show(current + 1), 8500) : null;
    playback.textContent = enabled ? 'Ⅱ' : '▶';
    playback.setAttribute('aria-label', enabled ? 'Pause slideshow' : 'Play slideshow');
    hero.querySelector('.slides').setAttribute('aria-live', enabled ? 'off' : 'polite');
  }
  buttons.forEach((button, i) => {
    button.addEventListener('click', () => {rotate(false); show(i);});
    button.addEventListener('keydown', event => {
      if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
      rotate(false);
      show(i + (event.key === 'ArrowRight' ? 1 : -1));
      buttons[current].focus();
    });
  });
  playback.addEventListener('click', () => rotate(!timer));
  hero.addEventListener('focusin', e => {if (e.target !== playback) rotate(false);});
  let start;
  hero.addEventListener('touchstart', e => {start = e.touches[0];}, {passive:true});
  hero.addEventListener('touchend', e => {
    const end = e.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > Math.max(48, Math.abs(end.clientY - start.clientY))) {
      rotate(false);
      show(current + (dx < 0 ? 1 : -1));
    }
  });
  rotate(!matchMedia('(prefers-reduced-motion: reduce)').matches);
})();

document.querySelector('.print')?.addEventListener('click', () => window.print());
