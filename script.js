/* ==========================================================================
   DEVAN — PERSONAL PORTFOLIO, RESUME & BIO-DATA
   Main Application Script
   Part 1: Vanilla JavaScript (Theme, Copy Email, Date/Signature Editor,
           Validation, Print/PDF, Project Storage, Previews)
   Part 2: jQuery (Navigation Underline, Mobile Drawer, Smooth Scroll,
           Page Transitions, Scroll Reveal, 3D Tilt, Interactive Editors)
   ========================================================================== */

'use strict';

/* --------------------------------------------------------------------------
   PART 1: VANILLA JAVASCRIPT MODULES
   -------------------------------------------------------------------------- */
(function () {
  var THEME_KEY = 'portfolio-theme';
  var TECH_STORAGE_KEY = 'devan-project-tech-v1';
  var LINKS_STORAGE_KEY = 'devan-project-links-v1';
  var BIODATA_PLACE_KEY = 'devan-biodata-place';
  var BIODATA_DATE_KEY = 'devan-biodata-date';
  var BIODATA_SIG_TYPE_KEY = 'devan-biodata-sig-type';
  var BIODATA_SIG_IMG_KEY = 'devan-biodata-sig-img';

  /**
   * Show temporary toast notification at bottom center.
   */
  function showToast(message) {
    var toastEl = document.getElementById('toastNotice');
    if (!toastEl) return;

    toastEl.textContent = message;
    toastEl.classList.add('is-shown');

    window.clearTimeout(toastEl._hideTimer);
    toastEl._hideTimer = window.setTimeout(function () {
      toastEl.classList.remove('is-shown');
    }, 3200);
  }

  /**
   * Manage dark/light theme. Dark is strictly the default unless user chooses light.
   */
  function initThemeManager() {
    var toggleBtn = document.getElementById('themeToggle');
    var root = document.documentElement;

    function applyTheme(theme) {
      root.setAttribute('data-theme', theme);
      localStorage.setItem(THEME_KEY, theme);
      if (toggleBtn) {
        var isLight = theme === 'light';
        toggleBtn.setAttribute('aria-pressed', String(isLight));
        toggleBtn.setAttribute(
          'title',
          isLight ? 'Switch to Dark Cinematic Theme' : 'Switch to Optional Light Theme'
        );
      }
    }

    var currentTheme = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    applyTheme(currentTheme);

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        var nextTheme = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        applyTheme(nextTheme);
        showToast(nextTheme === 'light' ? 'Optional light theme enabled' : 'Dark cinematic theme enabled');
      });
    }
  }

  /**
   * Handle A4 white print / Save-as-PDF actions on Resume and Bio-data pages.
   */
  function initPrintActions() {
    var downloadPdfBtn = document.getElementById('downloadPdfBtn');
    var printResumeBtn = document.getElementById('printResumeBtn');
    var printBiodataBtn = document.getElementById('printBiodataBtn');

    if (downloadPdfBtn) {
      downloadPdfBtn.addEventListener('click', function () {
        showToast('Select "Save as PDF" in the print dialog for a clean A4 document.');
        window.print();
      });
    }

    if (printResumeBtn) {
      printResumeBtn.addEventListener('click', function () {
        window.print();
      });
    }

    if (printBiodataBtn) {
      printBiodataBtn.addEventListener('click', function () {
        window.print();
      });
    }
  }

  /**
   * Copy email address on Contact section.
   */
  function initCopyEmail() {
    var copyBtn = document.getElementById('copyEmailBtn');
    if (!copyBtn) return;

    copyBtn.addEventListener('click', function () {
      var email = copyBtn.getAttribute('data-email') || 'devanagouda816@gmail.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(
          function () {
            showToast('Email copied: ' + email);
          },
          function () {
            fallbackCopy(email);
          }
        );
      } else {
        fallbackCopy(email);
      }
    });

    function fallbackCopy(text) {
      var temp = document.createElement('textarea');
      temp.value = text;
      temp.setAttribute('readonly', '');
      temp.style.position = 'absolute';
      temp.style.left = '-9999px';
      document.body.appendChild(temp);
      temp.select();
      try {
        document.execCommand('copy');
        showToast('Email copied: ' + text);
      } catch (err) {
        showToast('Email: ' + text);
      }
      document.body.removeChild(temp);
    }
  }

  /**
   * Client-side contact form validation (never fakes backend email delivery).
   */
  function initContactFormValidation() {
    var form = document.getElementById('contactForm');
    if (!form) return;

    var nameInput = document.getElementById('senderName');
    var emailInput = document.getElementById('senderEmail');
    var messageInput = document.getElementById('senderMessage');

    var nameError = document.getElementById('nameError');
    var emailError = document.getElementById('emailError');
    var messageError = document.getElementById('messageError');
    var formStatus = document.getElementById('formStatus');

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function setFieldError(inputEl, errorEl, message) {
      if (message) {
        inputEl.classList.add('is-invalid');
        inputEl.setAttribute('aria-invalid', 'true');
        errorEl.textContent = message;
        return false;
      }
      inputEl.classList.remove('is-invalid');
      inputEl.removeAttribute('aria-invalid');
      errorEl.textContent = '';
      return true;
    }

    function validateFields() {
      var nameVal = nameInput.value.trim();
      var emailVal = emailInput.value.trim();
      var msgVal = messageInput.value.trim();

      var validName = setFieldError(
        nameInput,
        nameError,
        nameVal.length < 2 ? 'Please enter your name (at least 2 characters).' : ''
      );

      var validEmail = setFieldError(
        emailInput,
        emailError,
        !emailPattern.test(emailVal) ? 'Please enter a valid email address.' : ''
      );

      var validMessage = setFieldError(
        messageInput,
        messageError,
        msgVal.length < 10 ? 'Please write a message of at least 10 characters.' : ''
      );

      return validName && validEmail && validMessage;
    }

    [nameInput, emailInput, messageInput].forEach(function (field) {
      field.addEventListener('input', function () {
        if (field.classList.contains('is-invalid')) {
          validateFields();
        }
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      if (!validateFields()) {
        formStatus.style.display = 'none';
        showToast('Please fix the highlighted form fields.');
        return;
      }

      var senderName = nameInput.value.trim();
      formStatus.textContent =
        'Validation passed for ' +
        senderName +
        '. Note: This static site has no backend email server configured—please click devanagouda816@gmail.com to send a direct email.';
      formStatus.style.display = 'block';
      form.reset();
      showToast('Form inputs validated.');
    });
  }

  /**
   * Bio-data interactive Place, Date Picker, and Signature (Type / Upload / Clear).
   */
  function initBiodataEditor() {
    var placeInput = document.getElementById('placeInput');
    var placeDisplay = document.getElementById('biodataPlaceDisplay');
    var dateInput = document.getElementById('datePickerInput');
    var dateDisplay = document.getElementById('biodataDateDisplay');
    var typedInput = document.getElementById('typedSignatureInput');
    var typedPreview = document.getElementById('signatureTypedPreview');
    var fileInput = document.getElementById('signatureFileInput');
    var imgPreview = document.getElementById('signatureImagePreview');
    var clearBtn = document.getElementById('clearSignatureBtn');

    if (!placeInput || !dateInput) return;

    function formatIsoToDmy(iso) {
      if (!iso || iso.indexOf('-') === -1) return 'Select a date';
      var parts = iso.split('-');
      if (parts.length !== 3) return iso;
      return parts[2] + '-' + parts[1] + '-' + parts[0];
    }

    // Place
    var savedPlace = localStorage.getItem(BIODATA_PLACE_KEY);
    if (savedPlace) {
      placeInput.value = savedPlace;
      placeDisplay.textContent = savedPlace;
    }

    placeInput.addEventListener('input', function () {
      var val = placeInput.value.trim() || 'Hassan';
      placeDisplay.textContent = val;
      localStorage.setItem(BIODATA_PLACE_KEY, val);
    });

    // Date Picker (defaults to today's date if none saved)
    var today = new Date();
    var todayIso =
      today.getFullYear() +
      '-' +
      String(today.getMonth() + 1).padStart(2, '0') +
      '-' +
      String(today.getDate()).padStart(2, '0');
    var savedDate = localStorage.getItem(BIODATA_DATE_KEY) || todayIso;
    dateInput.value = savedDate;
    dateDisplay.textContent = formatIsoToDmy(savedDate);

    dateInput.addEventListener('change', function () {
      var picked = dateInput.value || todayIso;
      dateDisplay.textContent = formatIsoToDmy(picked);
      localStorage.setItem(BIODATA_DATE_KEY, picked);
      showToast('Bio-data date updated.');
    });

    // Signature: Typed or Uploaded Image
    function renderSignature(typedText, imageDataUrl) {
      if (imageDataUrl) {
        imgPreview.src = imageDataUrl;
        imgPreview.style.display = 'block';
        typedPreview.style.display = 'none';
        typedPreview.textContent = '';
      } else {
        imgPreview.removeAttribute('src');
        imgPreview.style.display = 'none';
        typedPreview.style.display = 'block';
        typedPreview.textContent = typedText || '';
      }
    }

    var savedTyped = localStorage.getItem(BIODATA_SIG_TYPE_KEY) || '';
    var savedImg = localStorage.getItem(BIODATA_SIG_IMG_KEY) || '';
    if (savedTyped) typedInput.value = savedTyped;
    renderSignature(savedTyped, savedImg);

    typedInput.addEventListener('input', function () {
      var text = typedInput.value;
      localStorage.removeItem(BIODATA_SIG_IMG_KEY);
      localStorage.setItem(BIODATA_SIG_TYPE_KEY, text);
      renderSignature(text, '');
    });

    fileInput.addEventListener('change', function () {
      var file = fileInput.files && fileInput.files[0];
      if (!file) return;
      if (!file.type.startsWith('image/')) {
        showToast('Please select a valid image file for signature.');
        return;
      }

      var reader = new FileReader();
      reader.onload = function (e) {
        var dataUrl = e.target && e.target.result ? String(e.target.result) : '';
        if (!dataUrl) return;
        typedInput.value = '';
        localStorage.removeItem(BIODATA_SIG_TYPE_KEY);
        try {
          localStorage.setItem(BIODATA_SIG_IMG_KEY, dataUrl);
        } catch (storageErr) {
          // Ignore quota errors on large images; preview still works in current session
        }
        renderSignature('', dataUrl);
        showToast('Signature image uploaded.');
      };
      reader.readAsDataURL(file);
    });

    clearBtn.addEventListener('click', function () {
      typedInput.value = '';
      fileInput.value = '';
      localStorage.removeItem(BIODATA_SIG_TYPE_KEY);
      localStorage.removeItem(BIODATA_SIG_IMG_KEY);
      renderSignature('', '');
      showToast('Signature cleared.');
    });
  }

  /**
   * Restore saved editable project technologies and optional links.
   */
  function getStoredMap(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || '{}');
    } catch (e) {
      return {};
    }
  }

  function renderProjectLinks(containerEl, linksObj) {
    if (!containerEl) return;
    var gh = linksObj && linksObj.github ? linksObj.github : '';
    var demo = linksObj && linksObj.demo ? linksObj.demo : '';

    // Clear existing non-button children
    var editBtn = containerEl.querySelector('.js-edit-links');
    containerEl.innerHTML = '';

    var leftWrap = document.createElement('div');
    leftWrap.style.display = 'flex';
    leftWrap.style.flexWrap = 'wrap';
    leftWrap.style.gap = '8px';
    leftWrap.style.alignItems = 'center';

    if (!gh && !demo) {
      var emptySpan = document.createElement('span');
      emptySpan.className = 'project-link-empty';
      emptySpan.textContent = 'Optional GitHub / Demo links not added';
      leftWrap.appendChild(emptySpan);
    } else {
      if (gh) {
        var ghLink = document.createElement('a');
        ghLink.href = gh;
        ghLink.target = '_blank';
        ghLink.rel = 'noopener noreferrer';
        ghLink.className = 'badge badge--accent';
        ghLink.textContent = 'GitHub';
        leftWrap.appendChild(ghLink);
      }
      if (demo) {
        var demoLink = document.createElement('a');
        demoLink.href = demo;
        demoLink.target = '_blank';
        demoLink.rel = 'noopener noreferrer';
        demoLink.className = 'badge badge--lavender';
        demoLink.textContent = 'Live Demo';
        leftWrap.appendChild(demoLink);
      }
    }

    containerEl.appendChild(leftWrap);
    if (editBtn) {
      editBtn.textContent = gh || demo ? 'Edit Links' : 'Add Links';
      containerEl.appendChild(editBtn);
    }
  }

  function initProjectCustomizations() {
    var techMap = getStoredMap(TECH_STORAGE_KEY);
    var linksMap = getStoredMap(LINKS_STORAGE_KEY);

    document.querySelectorAll('[data-project-id]').forEach(function (card) {
      var id = card.getAttribute('data-project-id');
      var techDisplay = card.querySelector('.js-tech-display');
      if (techDisplay && techMap[id]) {
        var isResumePage = document.body.getAttribute('data-page') === 'resume';
        techDisplay.textContent = isResumePage ? 'Technologies: ' + techMap[id] : techMap[id];
      }

      var linksDisplay = card.querySelector('.js-links-display');
      if (linksDisplay && linksMap[id]) {
        renderProjectLinks(linksDisplay, linksMap[id]);
      }
    });
  }

  /**
   * Interactive 3D Cube toggle & Sliding Window Protocol simulation preview.
   */
  function initProjectPreviews() {
    var cubeToggleBtn = document.getElementById('toggleCubeSpin');
    var cubeEl = document.getElementById('previewCube3d');
    if (cubeToggleBtn && cubeEl) {
      cubeToggleBtn.addEventListener('click', function () {
        var paused = cubeEl.classList.toggle('is-paused');
        cubeToggleBtn.textContent = paused ? 'Resume Rotation' : 'Pause Rotation';
      });
    }

    var stepBtn = document.getElementById('stepWindowBtn');
    var framesWrap = document.getElementById('windowSimFrames');
    if (stepBtn && framesWrap) {
      var startIdx = 0;
      var windowSize = 3;
      var frames = framesWrap.querySelectorAll('.frame-box');

      stepBtn.addEventListener('click', function () {
        startIdx = (startIdx + 1) % (frames.length - windowSize + 1);
        frames.forEach(function (box, idx) {
          var inWindow = idx >= startIdx && idx < startIdx + windowSize;
          box.classList.toggle('is-in-window', inWindow);
        });
      });
    }
  }

  function initFooterYear() {
    var yearEl = document.getElementById('currentYear');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  function initOfflineRevealFallback() {
    if (typeof window.jQuery !== 'undefined') return;
    document.querySelectorAll('.reveal').forEach(function (el) {
      el.classList.add('is-visible');
    });
    document.querySelectorAll('.skill-fill').forEach(function (bar) {
      var level = Number(bar.getAttribute('data-level')) || 0;
      bar.style.width = level + '%';
    });
  }

  window.PortfolioUtils = {
    showToast: showToast,
    techKey: TECH_STORAGE_KEY,
    linksKey: LINKS_STORAGE_KEY,
    getStoredMap: getStoredMap,
    renderProjectLinks: renderProjectLinks
  };

  window.addEventListener('pageshow', function () {
    document.body.classList.remove('is-exiting');
  });

  document.addEventListener('DOMContentLoaded', function () {
    initThemeManager();
    initPrintActions();
    initCopyEmail();
    initContactFormValidation();
    initBiodataEditor();
    initProjectCustomizations();
    initProjectPreviews();
    initFooterYear();
    initOfflineRevealFallback();
  });
})();

/* --------------------------------------------------------------------------
   PART 2: JQUERY INTERACTIONS & ANIMATIONS
   -------------------------------------------------------------------------- */
(function ($) {
  if (!$) return;

  $(function () {
    var $window = $(window);
    var $document = $(document);
    var $header = $('#siteHeader');
    var $navDesktop = $('.nav-desktop');
    var $navLinks = $('.nav-desktop .nav-link');
    var $navUnderline = $('.nav-underline');
    var $navToggle = $('#navToggle');
    var $mobileNav = $('#mobileNav');
    var $backToTop = $('#backToTop');
    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* 1. Animated Desktop Navigation Underline */
    function moveUnderline($target) {
      if (!$target.length || !$navUnderline.length || $navDesktop.is(':hidden')) return;
      var left = $target.position().left + 14;
      var width = $target.outerWidth() - 28;
      $navUnderline
        .addClass('is-ready')
        .stop(true, false)
        .animate({ left: left, width: Math.max(width, 16) }, 220);
    }

    var $activeNav = $navLinks.filter('.is-active').first();
    if ($activeNav.length) {
      moveUnderline($activeNav);
    }

    $navLinks.on('mouseenter focus', function () {
      moveUnderline($(this));
    });

    $navDesktop.on('mouseleave', function () {
      var $currentActive = $navLinks.filter('.is-active').first();
      if ($currentActive.length) {
        moveUnderline($currentActive);
      }
    });

    $window.on('resize', function () {
      var $currentActive = $navLinks.filter('.is-active').first();
      if ($currentActive.length) {
        moveUnderline($currentActive);
      }
      if ($window.width() >= 768 && $mobileNav.is(':visible')) {
        $mobileNav.hide();
        $navToggle.removeClass('is-open').attr('aria-expanded', 'false');
      }
    });

    /* 2. Responsive Mobile Navigation Drawer */
    $navToggle.on('click', function () {
      var isOpen = $navToggle.hasClass('is-open');
      $navToggle.toggleClass('is-open', !isOpen).attr('aria-expanded', String(!isOpen));
      $mobileNav.stop(true, true).slideToggle(240);
    });

    $('.nav-mobile-link').on('click', function () {
      $mobileNav.stop(true, true).slideUp(200);
      $navToggle.removeClass('is-open').attr('aria-expanded', 'false');
    });

    /* 3. Smooth Page Transitions for Internal HTML Links */
    $document.on('click', 'a[data-transition]', function (event) {
      var href = $(this).attr('href');
      if (
        !href ||
        href.charAt(0) === '#' ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        $(this).attr('target') === '_blank'
      ) {
        return;
      }

      if (prefersReducedMotion) return;

      event.preventDefault();
      $('body').addClass('is-exiting');
      window.setTimeout(function () {
        window.location.href = href;
      }, 190);
    });

    /* 4. Smooth Scrolling for Same-Page Anchor Links */
    $document.on('click', 'a[href^="#"]', function (event) {
      var targetSelector = $(this).attr('href');
      if (!targetSelector || targetSelector === '#') return;

      var $targetEl = $(targetSelector);
      if ($targetEl.length) {
        event.preventDefault();
        var offsetTop = Math.max($targetEl.offset().top - 86, 0);
        $('html, body').stop(true).animate({ scrollTop: offsetTop }, prefersReducedMotion ? 0 : 520);

        if (targetSelector === '#contact') {
          $navLinks.removeClass('is-active');
          var $contactLink = $navLinks.filter('[data-nav="contact"]');
          $contactLink.addClass('is-active');
          moveUnderline($contactLink);
        }
      }
    });

    /* 5. Scroll Reveal, Skill Indicators, Scroll-Spy & Back-to-Top */
    var isBackToTopVisible = false;
    var isHomePage = $('body').data('page') === 'home';
    var $contactSection = $('#contact');

    function checkRevealAndSkills() {
      var scrollTop = $window.scrollTop();
      var viewportBottom = scrollTop + $window.height() * 0.92;

      $header.toggleClass('is-scrolled', scrollTop > 16);

      if (scrollTop > 320 && !isBackToTopVisible) {
        isBackToTopVisible = true;
        $backToTop.stop(true, true).fadeIn(200).css('display', 'flex');
      } else if (scrollTop <= 320 && isBackToTopVisible) {
        isBackToTopVisible = false;
        $backToTop.stop(true, true).fadeOut(200);
      }

      if (isHomePage && $contactSection.length) {
        var contactTop = $contactSection.offset().top - 160;
        var targetNav = scrollTop >= contactTop ? 'contact' : 'home';
        var $targetLink = $navLinks.filter('[data-nav="' + targetNav + '"]');
        if ($targetLink.length && !$targetLink.hasClass('is-active')) {
          $navLinks.removeClass('is-active');
          $targetLink.addClass('is-active');
          moveUnderline($targetLink);
        }
      }

      $('.reveal').each(function () {
        var $el = $(this);
        if ($el.hasClass('is-visible')) return;
        if ($el.offset().top <= viewportBottom) {
          $el.addClass('is-visible');
        }
      });

      $('.skill-fill').each(function () {
        var $bar = $(this);
        if ($bar.data('animated')) return;
        if ($bar.offset().top <= viewportBottom) {
          var level = Number($bar.data('level')) || 0;
          $bar.data('animated', true).css('width', level + '%');
        }
      });

      if (!prefersReducedMotion) {
        $('[data-parallax]').each(function () {
          var factor = parseFloat($(this).data('parallax')) || 0;
          $(this).css('transform', 'translate3d(0, ' + (scrollTop * factor).toFixed(1) + 'px, 0)');
        });
      }
    }

    /* 6. 3D Perspective Tilt on Hero Portrait Frame (Desktop) */
    if (!prefersReducedMotion) {
      var $frame = $('[data-parallax-frame]');
      if ($frame.length && $window.width() >= 768) {
        $('.hero').on('mousemove', function (e) {
          var rect = this.getBoundingClientRect();
          var relX = (e.clientX - rect.left) / rect.width - 0.5;
          var relY = (e.clientY - rect.top) / rect.height - 0.5;
          var rotateY = (relX * 7).toFixed(2);
          var rotateX = (-relY * 7).toFixed(2);
          $frame.css(
            'transform',
            'perspective(1100px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateZ(6px)'
          );
        });

        $('.hero').on('mouseleave', function () {
          $frame.css('transform', 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0px)');
        });
      }
    }

    $window.on('scroll', checkRevealAndSkills);
    checkRevealAndSkills();

    /* 7. Back-to-Top Smooth Scroll */
    $backToTop.on('click', function () {
      $('html, body').stop(true).animate({ scrollTop: 0 }, prefersReducedMotion ? 0 : 480);
    });

    /* 8. Editable Project Technologies (index.html) */
    $document.on('click', '.js-edit-tech', function () {
      var $card = $(this).closest('[data-project-id]');
      var currentTech = $card.find('.js-tech-display').text().trim();
      $card.find('.js-tech-input').val(currentTech);
      $card.find('.js-tech-editor').stop(true, true).slideDown(180);
      $card.find('.js-tech-input').trigger('focus');
    });

    $document.on('click', '.js-cancel-tech', function () {
      $(this).closest('[data-project-id]').find('.js-tech-editor').stop(true, true).slideUp(160);
    });

    $document.on('click', '.js-save-tech', function () {
      var $card = $(this).closest('[data-project-id]');
      var id = $card.attr('data-project-id');
      var updated = $card.find('.js-tech-input').val().trim();
      if (!updated) {
        window.PortfolioUtils.showToast('Please enter at least one technology.');
        return;
      }

      var map = window.PortfolioUtils.getStoredMap(window.PortfolioUtils.techKey);
      map[id] = updated;
      localStorage.setItem(window.PortfolioUtils.techKey, JSON.stringify(map));

      $card.find('.js-tech-display').hide().text(updated).fadeIn(200);
      $card.find('.js-tech-editor').slideUp(160);
      window.PortfolioUtils.showToast('Project technologies updated.');
    });

    /* 9. Editable Optional Project Links (GitHub & Live Demo) */
    $document.on('click', '.js-edit-links', function () {
      var $card = $(this).closest('[data-project-id]');
      var id = $card.attr('data-project-id');
      var linksMap = window.PortfolioUtils.getStoredMap(window.PortfolioUtils.linksKey);
      var current = linksMap[id] || {};
      $card.find('.js-github-input').val(current.github || '');
      $card.find('.js-demo-input').val(current.demo || '');
      $card.find('.js-links-editor').stop(true, true).slideDown(180);
    });

    $document.on('click', '.js-cancel-links', function () {
      $(this).closest('[data-project-id]').find('.js-links-editor').stop(true, true).slideUp(160);
    });

    $document.on('click', '.js-save-links', function () {
      var $card = $(this).closest('[data-project-id]');
      var id = $card.attr('data-project-id');
      var gh = $card.find('.js-github-input').val().trim();
      var demo = $card.find('.js-demo-input').val().trim();

      function isValidHttpUrl(str) {
        if (!str) return true;
        return /^https?:\/\/[^\s]+$/i.test(str);
      }

      if (!isValidHttpUrl(gh) || !isValidHttpUrl(demo)) {
        window.PortfolioUtils.showToast('URLs must start with http:// or https://');
        return;
      }

      var map = window.PortfolioUtils.getStoredMap(window.PortfolioUtils.linksKey);
      map[id] = { github: gh, demo: demo };
      localStorage.setItem(window.PortfolioUtils.linksKey, JSON.stringify(map));

      window.PortfolioUtils.renderProjectLinks($card.find('.js-links-display')[0], map[id]);
      $card.find('.js-links-editor').slideUp(160);
      window.PortfolioUtils.showToast('Project links updated.');
    });
  });
})(window.jQuery);
