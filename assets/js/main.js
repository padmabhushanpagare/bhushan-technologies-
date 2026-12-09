/* ==========================================================================
   Bhushan Technologies — Vanilla JS Interactions
   ========================================================================== */

(function () {
  'use strict';

  // Footer copyright year
  var yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Accessible mobile navigation drawer
  var menuToggle = document.getElementById('menu-toggle');
  var mobileNav = document.getElementById('mobile-nav');

  function closeMobileNav() {
    if (!menuToggle || !mobileNav) return;
    mobileNav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', function () {
      var isOpen = mobileNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute(
        'aria-label',
        isOpen ? 'Close navigation menu' : 'Open navigation menu'
      );
    });

    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMobileNav);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && mobileNav.classList.contains('is-open')) {
        closeMobileNav();
        menuToggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (
        mobileNav.classList.contains('is-open') &&
        !mobileNav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMobileNav();
      }
    });
  }

  // Active navigation highlight on scroll
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.nav-desktop .nav-link[href^="#"]')
  );
  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute('href').slice(1);
      return document.getElementById(id);
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length > 0) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var activeId = entry.target.id;
            navLinks.forEach(function (link) {
              var matches = link.getAttribute('href') === '#' + activeId;
              link.setAttribute('aria-current', matches ? 'true' : 'false');
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach(function (sec) {
      navObserver.observe(sec);
    });
  }

  // Subtle reveal animation (respects prefers-reduced-motion)
  var revealItems = document.querySelectorAll('.reveal');
  var prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealItems.forEach(function (el) {
      el.classList.add('is-visible');
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    revealItems.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  // Reusable copy-to-clipboard helper
  function bindCopyButton(btnId, sourceId, defaultLabel, attrName) {
    var btn = document.getElementById(btnId);
    var src = document.getElementById(sourceId);
    if (!btn || !src) return;

    btn.addEventListener('click', function () {
      var value = (attrName ? src.getAttribute(attrName) : src.textContent) || '';
      value = value.trim();
      if (!value) return;

      function showCopied() {
        btn.textContent = 'Copied';
        btn.setAttribute('aria-label', 'Copied to clipboard');
        setTimeout(function () {
          btn.textContent = defaultLabel;
          btn.removeAttribute('aria-label');
        }, 2000);
      }

      function showCopyError() {
        btn.textContent = 'Copy failed';
        setTimeout(function () {
          btn.textContent = defaultLabel;
        }, 2500);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(showCopied).catch(showCopyError);
      } else {
        var temp = document.createElement('textarea');
        temp.value = value;
        temp.setAttribute('readonly', '');
        temp.style.position = 'absolute';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        var copied = false;
        try {
          copied = document.execCommand('copy');
        } catch (e) {
          copied = false;
        }
        document.body.removeChild(temp);
        if (copied) {
          showCopied();
        } else {
          showCopyError();
        }
      }
    });
  }

  var emailLink = document.getElementById('business-email-link');
  bindCopyButton('copy-email-btn', 'business-email-link', 'Copy email', 'data-email');
  bindCopyButton('copy-phone-btn', 'business-phone-link', 'Copy number', 'data-phone');

  // WhatsApp enquiry composer
  var enquiryForm = document.getElementById('enquiry-form');
  var formStatus = document.getElementById('form-status');
  var phoneLink = document.getElementById('business-phone-link');

  if (enquiryForm && phoneLink) {
    enquiryForm.addEventListener('submit', function (event) {
      event.preventDefault();

      if (!enquiryForm.checkValidity()) {
        enquiryForm.reportValidity();
        if (formStatus) {
          formStatus.textContent = 'Please enter your name, a valid email if provided, and a brief project summary.';
          formStatus.className = 'form-status form-status--err';
        }
        return;
      }

      var phone = (phoneLink.getAttribute('data-phone') || '').replace(/\D/g, '');
      var name = (document.getElementById('enquiry-name').value || '').trim();
      var company = (document.getElementById('enquiry-company').value || '').trim();
      var senderEmail = (document.getElementById('enquiry-email').value || '').trim();
      var service = (document.getElementById('enquiry-service').value || '').trim();
      var brief = (document.getElementById('enquiry-brief').value || '').trim();

      if (!phone || !name || !brief) {
        if (formStatus) {
          formStatus.textContent = 'Please complete your name and project summary before continuing.';
          formStatus.className = 'form-status form-status--err';
        }
        return;
      }

      var bodyLines = [
        'Hi Bhushan, I would like to discuss a project with Bhushan Technologies.',
        '',
        'Name: ' + name,
        'Company: ' + (company || 'Not specified'),
        'Reply Email: ' + (senderEmail || 'Not provided'),
        'Focus Area: ' + (service || 'General Enquiry'),
        '',
        'Project Summary:',
        brief
      ];
      var whatsappHref = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(bodyLines.join('\n'));

      if (formStatus) {
        formStatus.textContent = 'Opening WhatsApp with your project details. Review the message and send it when ready.';
        formStatus.className = 'form-status form-status--ok';
      }

      var whatsappLink = document.createElement('a');
      whatsappLink.href = whatsappHref;
      whatsappLink.target = '_blank';
      whatsappLink.rel = 'noopener noreferrer';
      whatsappLink.style.display = 'none';
      document.body.appendChild(whatsappLink);
      whatsappLink.click();
      document.body.removeChild(whatsappLink);
    });
  }
})();
