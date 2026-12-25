/* Charmaine's World — Modern UI Interactions (no external dependencies) */
(function () {
  'use strict';

  // Sticky header elevation
  var header = document.querySelector('.site-header');
  var backBtn = document.querySelector('.back-to-top');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('scrolled', y > 24);
    if (backBtn) backBtn.classList.toggle('show', y > 360);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backBtn) {
    backBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Mobile menu toggle
  var menuBtn = document.querySelector('.menu-toggle');
  var navLinks = document.querySelector('.nav-links');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', function () {
      var expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
      navLinks.classList.toggle('open', !expanded);
    });
  }

  // Carousel
  document.querySelectorAll('[data-carousel]').forEach(function (carousel) {
    var track = carousel.querySelector('.carousel-track');
    var slides = Array.prototype.slice.call(carousel.querySelectorAll('.carousel-slide'));
    var prevBtn = carousel.querySelector('.carousel-btn.prev');
    var nextBtn = carousel.querySelector('.carousel-btn.next');
    var dotsWrap = carousel.querySelector('.carousel-dots');
    if (!track || slides.length <= 1) return;

    var index = 0;
    var timer = null;
    var dots = [];

    if (dotsWrap) {
      slides.forEach(function (_, i) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
        dot.addEventListener('click', function () {
          go(i);
          restart();
        });
        dotsWrap.appendChild(dot);
        dots.push(dot);
      });
    }

    function go(i) {
      index = (i + slides.length) % slides.length;
      track.style.transform = 'translateX(-' + (index * 100) + '%)';
      dots.forEach(function (d, di) {
        d.classList.toggle('active', di === index);
      });
    }

    function start() {
      stop();
      timer = setInterval(function () { go(index + 1); }, 5000);
    }

    function stop() {
      if (timer) clearInterval(timer);
    }

    function restart() {
      start();
    }

    if (prevBtn) prevBtn.addEventListener('click', function () { go(index - 1); restart(); });
    if (nextBtn) nextBtn.addEventListener('click', function () { go(index + 1); restart(); });

    carousel.addEventListener('mouseenter', stop);
    carousel.addEventListener('mouseleave', start);

    var touchStartX = null;
    carousel.addEventListener('touchstart', function (e) {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });
    carousel.addEventListener('touchend', function (e) {
      if (touchStartX === null) return;
      var dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) {
        go(index + (dx < 0 ? 1 : -1));
        restart();
      }
      touchStartX = null;
    }, { passive: true });

    start();
  });

  // FAQ accordion
  document.querySelectorAll('.faq-question').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      var isOpen = item.classList.contains('open');
      item.classList.toggle('open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  // Suburb directory search & filter
  var searchInput = document.getElementById('suburb-search');
  var filterPills = Array.prototype.slice.call(document.querySelectorAll('.filter-pill[data-region]'));
  var suburbTiles = Array.prototype.slice.call(document.querySelectorAll('.suburb-tile[data-name]'));
  var emptyMsg = document.getElementById('suburb-empty');
  var countEl = document.getElementById('suburb-count');

  if (suburbTiles.length) {
    var activeRegion = 'all';

    function applyFilter() {
      var q = (searchInput ? searchInput.value : '').trim().toLowerCase();
      var visible = 0;
      suburbTiles.forEach(function (tile) {
        var name = (tile.getAttribute('data-name') || '').toLowerCase();
        var postcode = (tile.getAttribute('data-postcode') || '').toLowerCase();
        var region = (tile.getAttribute('data-region') || '').toLowerCase();
        var matchRegion = activeRegion === 'all' || region === activeRegion;
        var matchQuery = !q || name.indexOf(q) !== -1 || postcode.indexOf(q) !== -1 || region.indexOf(q) !== -1;
        var show = matchRegion && matchQuery;
        tile.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      if (countEl) countEl.textContent = visible + ' area' + (visible === 1 ? '' : 's') + ' shown';
      if (emptyMsg) emptyMsg.style.display = visible === 0 ? 'block' : 'none';
    }

    if (searchInput) {
      searchInput.addEventListener('input', applyFilter);
    }

    filterPills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        activeRegion = (pill.getAttribute('data-region') || 'all').toLowerCase();
        filterPills.forEach(function (p) { p.classList.toggle('active', p === pill); });
        applyFilter();
      });
    });

    applyFilter();
  }

  // Contact form mailto handoff (no PHP mailer source code available in backup)
  var contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (contactForm.querySelector('[name="full_name"]').value || '').trim();
      var email = (contactForm.querySelector('[name="email"]').value || '').trim();
      var phone = (contactForm.querySelector('[name="phone"]').value || '').trim();
      var service = (contactForm.querySelector('[name="service"]').value || 'Psychic Reading');
      var message = (contactForm.querySelector('[name="message"]').value || '').trim();
      var notice = document.getElementById('contact-notice');

      var subject = encodeURIComponent('Reading Enquiry: ' + service + (name ? ' — ' + name : ''));
      var body = encodeURIComponent(
        'Name: ' + name + '\n' +
        'Email: ' + email + '\n' +
        'Phone: ' + phone + '\n' +
        'Service / Suburb: ' + service + '\n\n' +
        'Message:\n' + message
      );
      var mailtoUrl = 'mailto:charmaine@charmainesworld.com?subject=' + subject + '&body=' + body;

      if (notice) {
        notice.innerHTML =
          'Thank you, <strong>' + name.replace(/</g, '&lt;') + '</strong>! Your email app will open to send your message to ' +
          '<a href="' + mailtoUrl + '">charmaine@charmainesworld.com</a>. ' +
          'For immediate 24/7 readings, call <a href="tel:+61738436419"><strong>(07) 3843 6419</strong></a>.';
        notice.classList.add('show');
      }
      window.location.href = mailtoUrl;
    });
  }
})();
