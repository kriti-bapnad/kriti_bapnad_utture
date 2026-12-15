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
