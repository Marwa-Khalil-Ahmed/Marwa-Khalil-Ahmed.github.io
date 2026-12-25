(function () {
  var root = document.documentElement;

  /* ---------- theme ---------- */
  var themeBtn = document.getElementById('theme-toggle');
  var stored = null;
  try { stored = localStorage.getItem('mk-theme'); } catch (e) {}
  if (stored === 'dark' || stored === 'light') root.setAttribute('data-theme', stored);
  function setTheme(t) {
    root.setAttribute('data-theme', t);
    try { localStorage.setItem('mk-theme', t); } catch (e) {}
    if (themeBtn) themeBtn.setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false');
  }
  setTheme(root.getAttribute('data-theme') || 'light');
  if (themeBtn) themeBtn.addEventListener('click', function () {
    setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });

  /* ---------- intro curtain ---------- */
  var intro = document.querySelector('.intro');
  if (intro) {
    var played = false;
    try { played = sessionStorage.getItem('mk-intro') === '1'; } catch (e) {}
    if (played) { intro.remove(); }
    else {
      intro.setAttribute('data-intro', 'play');
      setTimeout(function () { intro.setAttribute('data-intro', 'open'); }, 620);
      setTimeout(function () {
        intro.remove();
        try { sessionStorage.setItem('mk-intro', '1'); } catch (e) {}
      }, 1800);
    }
  }

  /* ---------- reveals ---------- */
  var reveal = document.querySelectorAll('[data-reveal], [data-split]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.setAttribute('data-in', ''); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    reveal.forEach(function (el) { io.observe(el); });
  } else {
    reveal.forEach(function (el) { el.setAttribute('data-in', ''); });
  }

  /* ---------- nav: mobile sheet ---------- */
  var sheet = document.getElementById('mobile-navigation');
  var toggle = document.querySelector('.nav__toggle');
  if (toggle && sheet) {
    toggle.addEventListener('click', function () {
      var open = sheet.hasAttribute('data-open');
      if (open) { sheet.removeAttribute('data-open'); toggle.setAttribute('aria-expanded', 'false'); }
      else { sheet.setAttribute('data-open', ''); toggle.setAttribute('aria-expanded', 'true'); }
    });
    sheet.addEventListener('click', function (e) {
      if (e.target.closest('a')) { sheet.removeAttribute('data-open'); toggle.setAttribute('aria-expanded', 'false'); }
    });
  }
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav__links a'));
  var sections = navLinks.map(function (a) { return document.querySelector(a.getAttribute('href')); });

  /* ---------- scroll driven states ---------- */
  var indexRows = Array.prototype.slice.call(document.querySelectorAll('.index__row'));
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var mid = window.innerHeight * 0.45;
      var best = null, bestD = 1e9;
      indexRows.forEach(function (r) {
        var b = r.getBoundingClientRect();
        var c = b.top + b.height / 2;
        var d = Math.abs(c - mid);
        if (b.bottom > 60 && b.top < window.innerHeight - 60 && d < bestD) { bestD = d; best = r; }
      });
      indexRows.forEach(function (r) {
        if (r === best) r.setAttribute('data-active', ''); else r.removeAttribute('data-active');
      });
      var active = null;
      sections.forEach(function (s, i) {
        if (!s) return;
        var b = s.getBoundingClientRect();
        if (b.top <= 140 && b.bottom > 140) active = i;
      });
      navLinks.forEach(function (a, i) {
        if (i === active) a.setAttribute('data-active', ''); else a.removeAttribute('data-active');
      });
      var navEl = document.querySelector('.nav');
      if (navEl) {
        if (window.scrollY > 32) navEl.setAttribute('data-compact', ''); else navEl.removeAttribute('data-compact');
      }
      var hero = document.querySelector('.hero');
      if (hero) {
        var y = window.scrollY;
        var person = hero.querySelector('.hero__person');
        if (person && y < window.innerHeight * 1.2) {
          person.style.transform = 'translateY(' + (y * 0.08) + 'px)';
        }
      }
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- project screenshot gallery ---------- */
  var gal = document.querySelector('[data-gallery]');
  if (gal) {
    var main = gal.querySelector('[data-gallery-main]');
    var label = gal.querySelector('[data-gallery-label]');
    var btns = Array.prototype.slice.call(gal.querySelectorAll('[data-shot]'));
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        btns.forEach(function (x) {
          if (x === b) x.setAttribute('aria-pressed', 'true');
          else x.setAttribute('aria-pressed', 'false');
        });
        if (main) {
          main.setAttribute('src', b.getAttribute('data-src'));
          main.setAttribute('alt', b.getAttribute('data-alt'));
        }
        if (label) label.textContent = b.getAttribute('data-label');
      });
    });
  }

  /* ---------- contact form: hand the message to the mail app ---------- */
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var subject = 'Project enquiry from ' + (d.get('name') || 'your website');
      var body = 'Name: ' + (d.get('name') || '') + '\n' +
                 'Email: ' + (d.get('email') || '') + '\n\n' +
                 (d.get('message') || '');
      var note = form.querySelector('.form__note');
      window.location.href = 'mailto:marwakhalil1234567@gmail.com' +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);
      if (note) {
        note.setAttribute('data-sent', '');
        note.textContent = 'Your email app should be opening with the message ready to send.';
      }
    });
  }

  /* ---------- year ---------- */
  var y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());
})();
