/* AaRr Global Educare — runtime brand layer v2 (canonical nav/footer + content migration) */
(function () {
  'use strict';

  var D = window.AaRr || {};
var SITE_ORIGIN = 'https://aarr-global-educare.vercel.app';
  if (!D.nav) return;

  var BRAND = D.brand || 'AaRr Global Educare';
  var LEGACY_LINK = /^\/(?:mba|masters|master|msc|med|ma-in|dba|doctor|data-science|machine-learning|digital-marketing|artificial-intelligence|gen-ai|generative-ai|executive|forward-deployed|chief-|applied-ai|certification|bootcamps|offline-centres|free-courses|free-masterclass|management-program|software-engineering|business-analytics|the-u-and|op-jindal|ctaio|hrm-|iit-|iim-|refer-and-earn|internzip|tutorials|blog|gen-ai-and-agentic-ai-programs|data-science-and-generative-ai|education-courses|hdfc-life)/i;
  var UPGRAD_HOSTS = /(?:^|\.)upgrad\.com$|upgrad-enterprise|upgrad-rekrut|upgrad\.online|knowledgehut\.com/i;
  var SOCIAL = /facebook\.com|instagram\.com|linkedin\.com|twitter\.com|x\.com\/|youtube\.com|t\.me\/|play\.google\.com|apps\.apple\.com|itunes\.apple/i;
  var AUTH = /(^|\/)(?:login|log-in|signin|sign-in|signup|sign-up|register|enroll(?:ment)?)(\/|[?#]|$)/i;

  /* Fresh document loads start at the top. Back/forward restores the previous
     position, and in-page hash navigation keeps its native behavior. */
  var scrollIntent = false;
  function markScrollIntent() { scrollIntent = true; }
  window.addEventListener('wheel', markScrollIntent, { passive: true, once: true });
  window.addEventListener('touchmove', markScrollIntent, { passive: true, once: true });
  window.addEventListener('keydown', markScrollIntent, { once: true });
  function resetFreshScroll() {
    if (scrollIntent || location.hash) return;
    var nav = performance.getEntriesByType ? performance.getEntriesByType('navigation')[0] : null;
    if (nav && nav.type === 'back_forward') return;
    window.scrollTo(0, 0);
    requestAnimationFrame(function () {
      if (!scrollIntent) window.scrollTo(0, 0);
    });
  }
  function settleFreshScroll() {
    resetFreshScroll();
    setTimeout(resetFreshScroll, 60);
    setTimeout(resetFreshScroll, 400);
  }
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) return;
    settleFreshScroll();
  });
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', resetFreshScroll);
  } else {
    resetFreshScroll();
  }
  window.addEventListener('load', settleFreshScroll, { once: true });

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function txt(node) { return (node && node.textContent || '').replace(/\s+/g, ' ').trim(); }
  var CUSTOM_SEL = '.ar-home-sec,.ar-slide-card,.ar-subject-card,.ar-faculty-card,.ar-journey-panel,.ar-stats-band,.ar-award,.ar-support-card,.ar-region-card,.ar-testimonial-quote,.ar-testimonial-side,.ar-mentor-panel,.ar-sc';
  function customEl(node) { return !!(node && node.closest && node.closest(CUSTOM_SEL)); }
  function isActive(href) {
    var p = location.pathname;
    if (href === '/') return p === '/' || p === '/index.html';
    return p.indexOf(href) === 0;
  }

  /* One shared source for the homepage and Subjects overview cards. */
  var SUBJECT_POCKETS = [
    ['MATHEMATICS', 'blue', 'mathematics', 'mathematics'],
    ['SCIENCE', 'green', 'science', 'science-subjects'],
    ['ENGLISH', 'blue', 'english', 'english'],
    ['ICT & COMPUTER SCIENCE', 'green', 'technology', 'technology-computing'],
    ['ECONOMICS', 'blue', 'economics', 'economics'],
    ['BUSINESS STUDIES', 'green', 'business', 'business'],
    ['FOREIGN LANGUAGES', 'blue', 'language', 'foreign-language-learning']
  ];
  var SUBJECT_SKETCHES = {
    mathematics: '<svg viewBox="0 0 180 132" aria-hidden="true"><path d="M22 105 69 22l48 83M40 74h57M120 30v70M105 47h30M140 81c12 0 21 9 21 21"/><circle cx="69" cy="22" r="8"/><path d="m119 101 28-18"/></svg>',
    science: '<svg viewBox="0 0 180 132" aria-hidden="true"><circle cx="92" cy="64" r="13"/><ellipse cx="92" cy="64" rx="55" ry="22"/><ellipse cx="92" cy="64" rx="55" ry="22" transform="rotate(60 92 64)"/><ellipse cx="92" cy="64" rx="55" ry="22" transform="rotate(-60 92 64)"/><path d="M27 104h43M40 104V83l13-20 13 20v21"/><circle cx="136" cy="32" r="4"/></svg>',
    english: '<svg viewBox="0 0 180 132" aria-hidden="true"><path d="M25 35c23-9 42-7 64 8v58c-22-15-41-17-64-8zM155 35c-23-9-42-7-64 8v58c22-15 41-17 64-8zM89 43h3v58h-3"/><path d="m125 22 15 15-37 37-18 4 5-17z"/></svg>',
    technology: '<svg viewBox="0 0 180 132" aria-hidden="true"><rect x="25" y="28" width="104" height="69" rx="7"/><path d="M14 108h128M65 108l8-11h31l8 11M58 58l-13 9 13 9M96 76l13-9-13-9M80 82l10-30"/><path d="M144 35v38m-9-29h18m-18 19h18"/></svg>',
    economics: '<svg viewBox="0 0 180 132" aria-hidden="true"><path d="M26 108h132M34 96V72h19v24M70 96V48h19v48M106 96V62h19v34M142 96V34h19v62"/><path d="m31 54 31-19 24 13 27-27 37 10"/><path d="m143 23 8 8-11 4"/></svg>',
    business: '<svg viewBox="0 0 180 132" aria-hidden="true"><rect x="31" y="48" width="118" height="62" rx="8"/><path d="M70 48v-9c0-7 6-12 13-12h14c7 0 13 5 13 12v9M31 70h118M81 70v10h18V70M54 95h20M106 95h20"/><path d="m121 25 18 18M139 25v18h-18"/></svg>',
    language: '<svg viewBox="0 0 180 132" aria-hidden="true"><circle cx="88" cy="66" r="40"/><path d="M48 66h80M88 26c13 12 20 25 20 40s-7 28-20 40M88 26c-13 12-20 25-20 40s7 28 20 40M55 42c10 6 22 9 33 9s23-3 33-9M55 90c10-6 22-9 33-9s23 3 33 9"/><path d="M127 30h30v22h-14l-9 9v-9h-7z"/></svg>'
  };
  function subjectPocketMarkup() {
    return SUBJECT_POCKETS.map(function (subject, index) {
      var languages = subject[2] === 'language' ? '<div class="ar-language-labels"><span>Spanish</span><span>French</span></div>' : '';
      return '<a class="ar-subject-pocket ar-subject-pocket--' + subject[1] + ' ar-subject-pocket--' + subject[2] + '" href="/subjects/#' + subject[3] + '"><h2>' + subject[0] + '</h2><span class="ar-subject-pocket-number" aria-hidden="true">0' + (index + 1) + '</span>' + languages + '<div class="ar-subject-sketch">' + SUBJECT_SKETCHES[subject[2]] + '</div></a>';
    }).join('');
  }

  /* One canonical list of subject labels, shared by the desktop dropdown and the
     mobile drawer so every subject reads on a single line. */
  var SUBJECT_NAV_LINKS = [
    ['Mathematics', '/subjects/#mathematics'],
    ['Science', '/subjects/#science-subjects'],
    ['English', '/subjects/#english'],
    ['ICT & Computer Science', '/subjects/#technology-computing'],
    ['Economics', '/subjects/#economics'],
    ['Business Studies', '/subjects/#business'],
    ['Foreign Languages', '/subjects/#foreign-language-learning']
  ];

  /* ---------------- canonical header ---------------- */
  function buildNavItem(item) {
    var li = el('li');
    var a = el('a', 'ar-nav-link');
    a.href = item.href;
    a.appendChild(document.createTextNode(item.label));
    if (isActive(item.href)) {
      a.className += ' is-active';
      a.setAttribute('aria-current', 'page');
    }
    if (item.drop && item.drop.length) {
      li.className = 'ar-has-drop';
      a.setAttribute('aria-haspopup', 'true');
      a.setAttribute('aria-expanded', 'false');
      a.appendChild(el('span', 'ar-caret'));
      var drop = el('div', 'ar-drop');
      drop.setAttribute('role', 'menu');
      drop.setAttribute('aria-label', item.label);
      item.drop.forEach(function (col) {
        var c = el('div', 'ar-drop-col');
        if (col.title) c.appendChild(el('span', 'ar-drop-title', col.title));
        col.links.forEach(function (l) {
          var la = el('a', null, l[0]);
          la.href = l[1];
          la.setAttribute('role', 'menuitem');
          c.appendChild(la);
        });
        drop.appendChild(c);
      });
      li.appendChild(a);
      li.appendChild(drop);
    } else {
      li.appendChild(a);
    }
    return li;
  }

  function normalizeSubjectNavigation() {
    var links = SUBJECT_NAV_LINKS;
    $$('.ar-header .ar-nav-link[href="/subjects/"]').forEach(function (top) {
      var item = top.closest('li');
      if (!item || item.dataset.arSubjectsNav === '1') return;
      top.classList.add('ar-subjects-nav-link');
      var drop = $('.ar-drop', item);
      if (!drop) return;
      drop.innerHTML = '<div class="ar-drop-col">' + links.map(function (link) {
        return '<a href="' + link[1] + '" role="menuitem">' + link[0] + '</a>';
      }).join('') + '</div>';
      item.dataset.arSubjectsNav = '1';
    });
  }

  function buildHeader() {
    var header = el('header', 'ar-header');
    header.setAttribute('data-canonical', '1');
    var bar = el('div', 'ar-header-bar');

    var logo = el('a', 'ar-logo');
    logo.href = '/';
    logo.setAttribute('aria-label', BRAND + ' — Home');
    var img = new Image();
    img.src = D.img.logo;
    img.alt = BRAND;
    img.width = 320; img.height = 340;
    logo.appendChild(img);

    var navWrap = el('nav', 'ar-nav-wrap');
    navWrap.setAttribute('aria-label', 'Primary');
    var ul = el('ul', 'ar-nav');
    D.nav.forEach(function (item) { ul.appendChild(buildNavItem(item)); });
    navWrap.appendChild(ul);

    var right = el('div', 'ar-right');
    var cta = el('a', 'ar-cta ar-cta-nav', D.hero.primaryCta);
    cta.href = '/contact-us/';
    var burger = el('button', 'ar-burger');
    burger.type = 'button';
    burger.setAttribute('aria-label', 'Open menu');
    burger.setAttribute('aria-expanded', 'false');
    burger.appendChild(el('span'));
    right.appendChild(cta);
    right.appendChild(burger);

    bar.appendChild(logo);
    bar.appendChild(navWrap);
    bar.appendChild(right);
    header.appendChild(bar);
    return header;
  }

  /* ---------------- dropdown interaction ---------------- */
  function wireDropdowns(root) {
    $$('.ar-has-drop', root || document).forEach(function (li) {
      var link = $('.ar-nav-link', li);
      if (!link) return;
      link.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          li.classList.add('is-open');
          link.setAttribute('aria-expanded', 'true');
          var first = $('.ar-drop a', li);
          if (first) first.focus();
        }
      });
      li.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          li.classList.remove('is-open');
          link.setAttribute('aria-expanded', 'false');
          link.focus();
        }
      });
      if (window.matchMedia && window.matchMedia('(hover: none)').matches) {
        link.addEventListener('click', function (e) {
          if (!li.classList.contains('is-open')) {
            e.preventDefault();
            $$('.ar-has-drop.is-open').forEach(function (o) {
              if (o !== li) o.classList.remove('is-open');
            });
            li.classList.add('is-open');
            link.setAttribute('aria-expanded', 'true');
          }
        });
        document.addEventListener('click', function (e) {
          if (!li.contains(e.target)) {
            li.classList.remove('is-open');
            link.setAttribute('aria-expanded', 'false');
          }
        });
      }
    });
  }

  /* ---------------- mobile drawer ---------------- */
  function wireBurger() {
    var b = $('.ar-burger');
    if (!b || b.dataset.arWired === '1') return;
    b.dataset.arWired = '1';
    b.setAttribute('aria-expanded', 'false');
    b.addEventListener('click', function () {
      if (drawer && drawer.classList.contains('open')) closeDrawer(); else openDrawer();
    });
  }

  var drawer = null;
  function closeDrawer() {
    if (drawer) drawer.classList.remove('open');
    var b = $('.ar-burger');
    if (b) b.setAttribute('aria-expanded', 'false');
  }
  function openDrawer() {
    if (!drawer) {
      drawer = el('div', 'ar-drawer');
      var panel = el('div', 'ar-drawer-panel');
      var head = el('div', 'ar-drawer-head');
      var logo = new Image();
      logo.src = D.img.logo;
      logo.alt = BRAND;
      var close = el('button', 'ar-drawer-close', '×');
      close.type = 'button';
      close.setAttribute('aria-label', 'Close menu');
      close.addEventListener('click', closeDrawer);
      head.appendChild(logo);
      head.appendChild(close);
      panel.appendChild(head);
      D.nav.forEach(function (item) {
        if (item.drop && item.drop.length) {
          var group = el('button', 'ar-drawer-group');
          if (item.href === '/subjects/') group.classList.add('ar-subjects-nav-link');
          group.type = 'button';
          group.setAttribute('aria-expanded', 'false');
          group.appendChild(document.createTextNode(item.label));
          group.appendChild(el('span', 'ar-caret'));
          var sub = el('div', 'ar-drawer-sub');
          if (item.href === '/subjects/') sub.classList.add('ar-subjects-nav-submenu');
          var top = el('a', 'ar-drawer-link', item.label + ' overview');
          top.href = item.href;
          top.addEventListener('click', closeDrawer);
          sub.appendChild(top);
          if (item.href === '/subjects/') {
            // Flat, single-line subject rows (Task 7).
            SUBJECT_NAV_LINKS.forEach(function (l) {
              var sa = el('a', 'ar-subjects-nav-item', l[0]);
              sa.href = l[1];
              sa.addEventListener('click', closeDrawer);
              sub.appendChild(sa);
            });
          } else {
            item.drop.forEach(function (col) {
              if (col.title) sub.appendChild(el('span', 'ar-drop-title', col.title));
              col.links.forEach(function (l) {
                var a = el('a', null, l[0]);
                a.href = l[1];
                a.addEventListener('click', closeDrawer);
                sub.appendChild(a);
              });
            });
          }
          group.addEventListener('click', function () {
            var open = group.classList.toggle('is-open');
            group.setAttribute('aria-expanded', open ? 'true' : 'false');
          });
          panel.appendChild(group);
          panel.appendChild(sub);
        } else {
          var a = el('a', 'ar-drawer-link', item.label);
          a.href = item.href;
          a.addEventListener('click', closeDrawer);
          panel.appendChild(a);
        }
      });
      var cta = el('a', 'ar-cta', D.hero.primaryCta);
      cta.href = '/contact-us/';
      cta.addEventListener('click', closeDrawer);
      panel.appendChild(cta);
      var contact = el('div', 'ar-drawer-contact');
      contact.innerHTML = '<a href="tel:' + D.contact.phone + '">' + D.contact.phoneDisplay +
        '</a><br/><a href="' + D.contact.whatsapp + '" target="_blank" rel="noopener">Chat with our team</a>';
      panel.appendChild(contact);
      var backdrop = el('div', 'ar-drawer-backdrop');
      backdrop.addEventListener('click', closeDrawer);
      drawer.appendChild(backdrop);
      drawer.appendChild(panel);
      document.body.appendChild(drawer);
    }
    drawer.classList.add('open');
    var burger = $('.ar-burger');
    if (burger) burger.setAttribute('aria-expanded', 'true');
  }

  /* ---------------- canonical footer ---------------- */
  function footerCol(title, links) {
    var c = el('nav', 'ar-footer-col');
    c.setAttribute('aria-label', title);
    c.appendChild(el('h3', 'ar-footer-head', title));
    var ul = el('ul', 'ar-footer-links');
    (links || []).forEach(function (l) {
      var li = el('li');
      var a = el('a', null, l[0]);
      a.href = l[1];
      li.appendChild(a);
      ul.appendChild(li);
    });
    c.appendChild(ul);
    return c;
  }

  function buildFooter() {
    var FO = D.footer || {};
    var f = el('footer', 'ar-footer');
    f.setAttribute('data-canonical', '1');
    var wrap = el('div', 'ar-wrap');

    var top = el('div', 'ar-footer-top');
    var logo = el('a', 'ar-logo');
    logo.href = '/';
    logo.setAttribute('aria-label', BRAND + ' — Home');
    var img = new Image();
    img.src = D.img.logo;
    img.alt = BRAND;
    logo.appendChild(img);
    var intro = el('div', 'ar-footer-intro');
    intro.appendChild(el('p', 'ar-footer-name', BRAND));
    intro.appendChild(el('p', 'ar-footer-tag', D.tagline || ''));
    intro.appendChild(el('p', 'ar-footer-desc', FO.description || ''));
    var cta = el('a', 'ar-cta ar-footer-cta', (FO.cta && FO.cta.label) || D.hero.primaryCta);
    cta.href = (FO.cta && FO.cta.href) || '/contact-us/';
    intro.appendChild(cta);
    if (FO.socials && FO.socials.length) {
      var soc = el('div', 'ar-footer-social');
      FO.socials.forEach(function (s) {
        var a = el('a', null, s.label);
        a.href = s.href;
        a.target = '_blank';
        a.rel = 'noopener';
        soc.appendChild(a);
      });
      intro.appendChild(soc);
    }
    top.appendChild(logo);
    top.appendChild(intro);

    var grid = el('div', 'ar-footer-grid');
    grid.appendChild(footerCol('Quick Links', FO.quick));
    grid.appendChild(footerCol('Curriculum We Support', FO.curricula));
    grid.appendChild(footerCol('Explore Subjects', FO.subjects));

    var c4 = el('div', 'ar-footer-col');
    c4.appendChild(el('h3', 'ar-footer-head', 'Get in Touch'));
    var ul4 = el('ul', 'ar-footer-links ar-footer-contact');
    function item(node) { var li = el('li'); li.appendChild(node); ul4.appendChild(li); }
    item(el('span', 'ar-footer-org', D.legal || BRAND));
    item(el('span', null, D.city || ''));
    var ph = el('a', null, D.contact.phoneDisplay);
    ph.href = 'tel:' + D.contact.phone;
    item(ph);
    var em = el('a', null, D.contact.email);
    em.href = 'mailto:' + D.contact.email;
    item(em);
    var wa = el('a', null, 'WhatsApp us');
    wa.href = D.contact.whatsapp;
    wa.target = '_blank';
    wa.rel = 'noopener';
    item(wa);
    c4.appendChild(ul4);
    grid.appendChild(c4);

    var legal = el('div', 'ar-footer-legal');
    var copy = el('p', 'ar-footer-copy');
    copy.appendChild(document.createTextNode('© '));
    copy.appendChild(el('span', 'ar-footer-year', String(new Date().getFullYear())));
    copy.appendChild(document.createTextNode(' ' + (D.legal || BRAND) + '. All rights reserved.'));
    legal.appendChild(copy);
    var llinks = el('p', 'ar-footer-legal-links');
    var legalLinks = FO.legal && FO.legal.length ? FO.legal : [
      ['Privacy Policy', '/privacy-policy/'],
      ['Terms & Conditions', '/terms-and-conditions/'],
      ['Cancellation & Refund Policy', '/cancellation-refund-policy/']
    ];
    legalLinks.forEach(function (l, i) {
      if (i) llinks.appendChild(document.createTextNode(' · '));
      // Real internal links to the dedicated legal pages.
      var a = el('a', null, l[0]);
      a.href = l[1];
      llinks.appendChild(a);
    });
    legal.appendChild(llinks);

    wrap.appendChild(top);
    wrap.appendChild(grid);
    wrap.appendChild(legal);
    f.appendChild(wrap);
    return f;
  }

  function updateFooterYear() {
    var y = String(new Date().getFullYear());
    $$('.ar-footer-year').forEach(function (n) {
      if (n.textContent !== y) n.textContent = y;
    });
  }

  /* ---------------- link + text hygiene ---------------- */
  function cleanLinks() {
    $$('a[href]').forEach(function (a) {
      var href = a.getAttribute('href') || '';
      var host = '';
      try { host = new URL(href, location.href).hostname; } catch (e) {}
      if (UPGRAD_HOSTS.test(host) || /upgrad\.com/i.test(href)) {
        a.setAttribute('href', '/contact-us/');
        return;
      }
      if (SOCIAL.test(href)) {
        if (a.closest('.ar-footer') || a.closest('.ar-drawer')) return;
        a.style.display = 'none';
        return;
      }
      if (LEGACY_LINK.test(href) && !a.closest('.ar-header') && !a.closest('.ar-footer')) {
        a.setAttribute('href', /subject|math|english|science|spanish|french/i.test(href) ? '/subjects/' : '/curriculum-boards/');
        return;
      }
      if (AUTH.test(href) && !/contact/i.test(href)) {
        if (a.closest('header') || a.closest('nav')) a.style.display = 'none';
        else a.setAttribute('href', '/contact-us/');
      }
    });
  }

  function fixAlts() {
    $$('img[alt], [aria-label]').forEach(function (n) {
      var alt = n.getAttribute('alt');
      if (alt && /upgrad|knowledgehut/i.test(alt)) n.setAttribute('alt', BRAND);
      var label = n.getAttribute('aria-label');
      if (label && /upgrad|knowledgehut/i.test(label)) {
        n.setAttribute('aria-label', label.replace(/upgrad|knowledgehut/gi, BRAND));
      }
    });
  }

  function scrubText(root) {
    var walker = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement;
        while (p) {
          var t = p.tagName;
          if (t === 'SCRIPT' || t === 'STYLE' || t === 'NOSCRIPT' || t === 'TEXTAREA') return NodeFilter.FILTER_REJECT;
          p = p.parentElement;
        }
        return /upgrad|knowledgehut/i.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (n) {
      n.nodeValue = n.nodeValue.replace(/upgrad|knowledgehut/gi, BRAND);
    });
  }

  function hideBrokenImages() {
    $$('img').forEach(function (im) {
      im.addEventListener('error', function () {
        im.style.visibility = 'hidden';
      });
      if (im.complete && im.naturalWidth === 0 && im.getAttribute('src')) im.style.visibility = 'hidden';
    });
  }

  function fixSearch() {
    var search = $('input[type="search"]');
    if (!search) return;
    search.placeholder = 'Search boards, subjects & programmes…';
    if (!search.dataset.arDone) {
      search.dataset.arDone = '1';
      search.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') location.href = '/curriculum-boards/';
      });
    }
  }

  /* ---------------- homepage content migration ---------------- */
  function findHeading(re) {
    var hs = $$('h1,h2,h3,h4');
    for (var i = 0; i < hs.length; i++) {
      if (re.test(txt(hs[i]))) return hs[i];
    }
    return null;
  }
  function sectionOf(node) {
    var n = node;
    for (var i = 0; i < 7 && n && n.parentElement; i++) {
      n = n.parentElement;
      if (n.tagName === 'SECTION') return n;
      var cls = String(n.className || '');
      if (/section|wrapper|container/i.test(cls) || n.children.length > 3) return n;
    }
    return n;
  }
  function sectionWithCards(node) {
    var n = node;
    for (var i = 0; i < 14 && n && n.parentElement; i++) {
      n = n.parentElement;
      if (n.querySelector && n.querySelector('a img, a picture, a video')) return n;
      if (n.tagName === 'SECTION') return n;
    }
    return sectionOf(node);
  }
  function headingBlock(h) {
    var block = h;
    for (var i = 0; i < 3 && block.parentElement; i++) {
      block = block.parentElement;
      if (block.querySelector('p') && txt(block).length > txt(h).length) break;
    }
    return block;
  }
  function headingP(block, h) {
    var ps = $$('p', block);
    for (var i = 0; i < ps.length; i++) {
      if (ps[i] === h) continue;
      if (ps[i].closest('.slider-frame') || customEl(ps[i])) continue;
      return ps[i];
    }
    return null;
  }
  function setTexts(container, texts) {
    var nodes = $$('h3, h4', container);
    if (!nodes.length) nodes = $$('p, span', container);
    nodes.slice(0, texts.length).forEach(function (n, i) { n.textContent = texts[i]; });
    return nodes;
  }
  function tileImages(container) {
    $$('img', container).forEach(function (im) {
      if (!im.closest('.ar-header') && !im.closest('.ar-footer')) {
        im.removeAttribute('srcset');
        im.src = D.img.tile;
      }
    });
  }
  function avatarImages(container) {
    if (container && container.closest && container.closest(CUSTOM_SEL)) return;
    $$('img', container).forEach(function (im) {
      if (im.closest('.ar-faculty-card')) return;
      var card = im.parentElement;
      for (var i = 0; i < 3 && card && card.parentElement && card.tagName !== 'BODY'; i++) {
        if (card.querySelector('h3,h4,p')) break;
        card = card.parentElement;
      }
      im.removeAttribute('srcset');
      im.src = D.img.avatar;
      if (card) {
        var name = card.querySelector('h3,h4');
        var role = card.querySelector('p');
        var idx = parseInt(im.dataset.arIdx || im.getAttribute('data-idx') || '-1', 10);
        if (!(idx >= 0)) idx = Array.prototype.indexOf.call(container.querySelectorAll('img'), im) % D.teachers.categories.length;
        if (name) name.textContent = D.teachers.categories[idx][0];
        if (role) role.textContent = D.teachers.categories[idx][1];
      }
    });
  }
  var TAG_CYCLE = ['Grades 3–12', '1:1 Online', 'International Curriculum', 'Flexible Timings', 'Exam Support'];
  function hideCardChrome(a) {
    $$('button', a).forEach(function (b) {
      if (/syllabus|brochure|callback|apply|enrol/i.test(txt(b))) b.style.display = 'none';
    });
    var leaves = $$('span,p,div,strong,h5,h6,em,b,i,small', a).filter(function (n) { return n.children.length === 0 && txt(n); });
    leaves.forEach(function (n) {
      var t = txt(n);
      if (t.length > 30) return;
      if (/^(?:Syllabus|View Syllabus|Download Brochure|Explore Options|Know More|Request Callback|Watch Demo)$/i.test(t) || /^\d+\s*(?:Months?|Weeks?|Hours?|Years?)$/i.test(t)) {
        var target = n.closest('a,button');
        if (target && target !== a) target.style.display = 'none';
        else if (n.parentElement && n.parentElement !== a && txt(n.parentElement).length < 30) n.parentElement.style.display = 'none';
      }
    });
  }
  function cardNodes(container) {
    var all = $$('div,li,article', container).filter(function (n) {
      if (!(n.querySelector && n.querySelector('img,picture'))) return false;
      if (n.querySelector('h1,h2,h3')) return false;
      var t = txt(n);
      return t.length >= 30 && t.length <= 1200;
    });
    return all.filter(function (n) {
      return !all.some(function (m) { return m !== n && n.contains(m); });
    });
  }
  function relabelCards(container, labels, hrefs, desc) {
    if (!container || (container.closest && container.closest(CUSTOM_SEL))) return [];
    var dflt = desc || 'Personalised one-to-one teaching aligned to your curriculum and goals.';
    var anchors = $$('a', container).filter(function (a) {
      if (customEl(a)) return false;
      return a.querySelector('img,h3,h4,p,span') && txt(a).length > 3;
    });
    var divCards = cardNodes(container).filter(function (n) {
      var t = n.tagName;
      if (t === 'A') return false;
      if (customEl(n)) return false;
      return !n.closest('a');
    });
    var cards = anchors.concat(divCards);
    cards.slice(0, labels.length).forEach(function (a, i) {
      if (a.tagName === 'A') a.setAttribute('href', hrefs[i % hrefs.length]);
      var name = labels[i % labels.length];
      var cands = $$('h1,h2,h3,h4,h5,h6,p,span,div,strong,em,b,i', a).filter(function (n) {
        return n.children.length === 0 && txt(n).length > 1 && txt(n).length < 90;
      });
      var bf = 0;
      cands.forEach(function (n) { var fs = parseFloat(getComputedStyle(n).fontSize) || 0; if (fs > bf) bf = fs; });
      var slots = cands.filter(function (n) { return (parseFloat(getComputedStyle(n).fontSize) || 0) >= bf - 1; });
      slots.forEach(function (n, j) {
        if (j === 0) n.textContent = name;
        else n.style.display = 'none';
      });
      var small = a.querySelector('h3,h4');
      if (small && slots.indexOf(small) === -1) small.textContent = TAG_CYCLE[i % TAG_CYCLE.length];
      $$('span,p,div,strong,h5,h6,em,b,i,small', a).forEach(function (n) {
        if (slots.indexOf(n) !== -1) return;
        var t = txt(n);
        if (t.length <= 22) return;
        if (/Learn More|Syllabus|Curriculum|Flexible Timings|Months?|Hours?|Weeks?|Online$/i.test(t)) return;
        if (!n.children.length) { n.textContent = dflt; return; }
        if (n.children.length <= 10 && t.length < 200 && $$('img,button,a,svg', n).length === 0) n.textContent = dflt;
      });
      var HIDE_RE = /Executive (?:Diploma|Programme|PG|Program)|MBA from|Advanced Certificate|Post Graduate|Professional Certificate|Certificate in|Masterclass|PG Diploma|PGP in/i;
      $$('span,p,div,h5,h6,em,b,i,small', a).forEach(function (n) {
        if (n.children.length || slots.indexOf(n) !== -1) return;
        var t = txt(n);
        if (t.length < 14 || t.length > 200) return;
        if (HIDE_RE.test(t)) n.style.display = 'none';
      });
      var im = a.querySelector('img');
      if (im) { im.removeAttribute('srcset'); im.src = D.img.tile; }
      hideCardChrome(a);
    });
    return cards;
  }

  /* ---------------- hero video (restored media component) ---------------- */
  var reducedMQ = null;
  try { reducedMQ = window.matchMedia('(prefers-reduced-motion: reduce)'); } catch (e) {}
  function reducedMotion() { return !!(reducedMQ && reducedMQ.matches); }

  function tryHeroPlay(v, force) {
    if (!v) return;
    if (!force && reducedMotion()) return;
    if (!force && v.dataset.arUserPaused === '1') return;
    if (!force && v.dataset.arInView === '0') return;
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }
  function tryHeroPause(v) { if (v && !v.paused) { try { v.pause(); } catch (e) {} } }
  function heroCtlOf(v) {
    var h = v.parentElement;
    var c = h ? h.querySelector('.ar-hero-ctl') : null;
    if (c && v.dataset.arVidId && c.dataset.arFor !== v.dataset.arVidId) return null;
    return c;
  }

  var HERO_ICON = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 5v14l11-7z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>',
    sound: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zm-2.5-7v2a6.5 6.5 0 0 1 0 10v2a8.5 8.5 0 0 0 0-14z"/></svg>',
    muted: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 9l5 5m0-5l-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
  };
  function setPlayState(btn, v) {
    if (!btn) return;
    var paused = !v || v.paused;
    btn.innerHTML = paused ? HERO_ICON.play : HERO_ICON.pause;
    btn.setAttribute('aria-label', paused ? 'Play background video' : 'Pause background video');
  }
  function setMuteState(btn, v) {
    if (!btn) return;
    var muted = !v || v.muted;
    btn.innerHTML = muted ? HERO_ICON.muted : HERO_ICON.sound;
    btn.setAttribute('aria-label', muted ? 'Unmute background video' : 'Mute background video');
  }

  var heroVidSeq = 0;
  function ensureHeroControls(v) {
    var host = v.parentElement;
    if (!host) return null;
    if (!v.dataset.arVidId) v.dataset.arVidId = 'v' + (++heroVidSeq);
    var ctl = host.querySelector('.ar-hero-ctl');
    if (ctl) {
      if (ctl.dataset.arFor && ctl.dataset.arFor === v.dataset.arVidId) return ctl;
      ctl.remove();
    }
    ctl = el('div', 'ar-hero-ctl');
    ctl.dataset.arFor = v.dataset.arVidId;
    ctl.setAttribute('role', 'group');
    ctl.setAttribute('aria-label', 'Background video controls');
    var play = el('button', 'ar-hero-ctl-btn');
    play.type = 'button';
    var mute = el('button', 'ar-hero-ctl-btn');
    mute.type = 'button';
    ctl.appendChild(play);
    ctl.appendChild(mute);
    host.appendChild(ctl);
    setPlayState(play, v);
    setMuteState(mute, v);
    play.addEventListener('click', function () {
      if (v.paused) { delete v.dataset.arUserPaused; v.dataset.arUserPlay = '1'; setPlayState(play, v); tryHeroPlay(v, true); }
      else { delete v.dataset.arUserPlay; v.dataset.arUserPaused = '1'; tryHeroPause(v); setPlayState(play, v); }
    });
    mute.addEventListener('click', function () {
      v.muted = !v.muted;
      if (v.muted) { v.setAttribute('muted', ''); delete v.dataset.arUserUnmuted; }
      else { v.removeAttribute('muted'); v.dataset.arUserUnmuted = '1'; }
      setMuteState(mute, v);
    });
    v.addEventListener('play', function () { setPlayState(play, v); });
    v.addEventListener('pause', function () { setPlayState(play, v); });
    v.addEventListener('volumechange', function () { setMuteState(mute, v); });
    return ctl;
  }

  function heroVideoEl() {
    var hero = document.getElementById('ow_ug_home_banner_2');
    var v = hero ? hero.querySelector('video') : null;
    if (!v) v = $('video');
    if (v && (v.closest('.ar-footer') || v.closest('.ar-drawer'))) v = null;
    return v;
  }

  function initHeroVideo() {
    var v = heroVideoEl();
    if (!v) return;
    if (String(v.className || '').indexOf('ar-hero-video') === -1) {
      v.className = (v.className ? v.className + ' ' : '') + 'ar-hero-video';
    }
    v.removeAttribute('controls');
    var poster = window.matchMedia && window.matchMedia('(max-width: 767px)').matches ? '/__brand/img/hero-video-poster-v2-mobile.webp' : '/__brand/img/hero-video-poster-v2-desktop.webp';
    v.setAttribute('poster', poster);
    var heroHost = v.parentElement;
    if (heroHost && !heroHost.querySelector('.ar-hero-poster')) {
      var picture = el('picture', 'ar-hero-poster');
      picture.setAttribute('aria-hidden', 'true');
      picture.innerHTML = '<source media="(max-width: 767px)" srcset="/__brand/img/hero-video-poster-v2-mobile.webp" type="image/webp"><img src="' + poster + '" alt="" width="1920" height="1080" fetchpriority="high" decoding="async">';
      heroHost.insertBefore(picture, v);
    }
    if (v.dataset.arUserUnmuted !== '1' && !v.muted) v.muted = true;
    if (!v.loop) v.loop = true;
    v.playsInline = true;
    v.setAttribute('playsinline', '');
    ensureHeroControls(v);
    if (!v.dataset.arVidWired) {
      v.dataset.arVidWired = '1';
      var heroSec = function () { return document.getElementById('ow_ug_home_banner_2'); };
      var ready = function () {
        var c = heroCtlOf(v);
        if (c) c.classList.add('is-ready');
      };
      var reveal = function () {
        ready();
        var h = heroSec();
        if (h) h.classList.add('ar-hero-live', 'ar-hero-video-visible');
      };
      var off = function () {
        var c = heroCtlOf(v);
        if (c) c.classList.remove('is-ready');
        var h = heroSec();
        if (h) h.classList.remove('ar-hero-live');
      };
      v.addEventListener('loadedmetadata', ready);
      v.addEventListener('loadeddata', ready);
      v.addEventListener('canplay', ready);
      v.addEventListener('playing', reveal);
      v.addEventListener('error', off);
      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) { v.dataset.arInView = '1'; tryHeroPlay(v); }
            else { v.dataset.arInView = '0'; tryHeroPause(v); }
          });
        }, { threshold: 0.15 });
        io.observe(v);
      }
    }
    if (D.heroVideo) {
      var sources = v.querySelectorAll('source');
      if (reducedMotion()) { v.removeAttribute('autoplay'); v.autoplay = false; }
      if ((v.getAttribute('src') || '') !== D.heroVideo || sources.length) {
        Array.prototype.forEach.call(sources, function (s) { s.remove(); });
        v.setAttribute('src', D.heroVideo);
        try { v.load(); } catch (e) {}
      }
    }
    var hero = document.getElementById('ow_ug_home_banner_2');
    if (hero) {
      $$('video', hero).forEach(function (v2) {
        if (v2 !== v) v2.style.display = 'none';
      });
    }
    if (reducedMotion()) {
      if (v.dataset.arUserPlay !== '1') tryHeroPause(v);
    } else {
      tryHeroPlay(v);
    }
  }

  function heroTweaks() {
    if (location.pathname !== '/' && location.pathname !== '/index.html') return;
    document.body.classList.add('ar-home');
    initHeroVideo();

    var hero = document.getElementById('ow_ug_home_banner_2');
    if (hero) {
      var overlay = hero.querySelector('div.absolute.inset-x-0.bottom-0');
      if (overlay) overlay.remove();
      Array.prototype.forEach.call(hero.querySelectorAll('.font-merriweather'), function (n) { n.remove(); });
      Array.prototype.forEach.call(hero.querySelectorAll('a.h-40px'), function (a) { a.remove(); });
      Array.prototype.forEach.call(hero.querySelectorAll('img'), function (im) { if (!im.closest('.ar-hero-poster')) im.remove(); });
      Array.prototype.forEach.call(hero.querySelectorAll('video'), function (v2, i) { if (i > 0) v2.remove(); });
    }

    heroCopy();
  }

  function heroCopy() {
    if (location.pathname !== '/' && location.pathname !== '/index.html') return;
    var hero = document.getElementById('ow_ug_home_banner_2');
    if (!hero) return;
    var headlineHTML = '<span class="ar-brand-navy">AaRr</span> <span class="ar-brand-green">Global</span> <span class="ar-brand-navy">Educare</span>';
    var taglineHTML = '<span>Connecting Expert Certified Educators</span><span>Personalised 1:1 Online Tuitions</span><span>Unlocking Every Possibility</span><span>For Every IGCSE &amp; IB Learner</span>';
    var content = hero.querySelector('.ar-hero-content');
    if (!content) {
      content = el('div', 'ar-hero-content');
      var h = el('h1', 'ar-hero-headline');
      h.innerHTML = headlineHTML;
      var tag = el('div', 'ar-hero-tagline');
      tag.innerHTML = taglineHTML;
      var row = el('div', 'ar-hero-cta-row');
      var primary = el('a', 'ar-cta', D.hero.primaryCta); primary.href = '/contact-us/';
      var secondary = el('a', 'ar-cta secondary', D.hero.secondaryCta); secondary.href = '/curriculum-boards/';
      row.appendChild(primary); row.appendChild(secondary);
      content.appendChild(h); content.appendChild(tag); content.appendChild(row);
      hero.appendChild(content);
    } else {
      $$('.ar-hero-eyebrow, .ar-hero-banner-tagline', content).forEach(function (n) { n.remove(); });
      $$('.ar-hero-experience', content).forEach(function (n) { n.remove(); });
      var h2 = content.querySelector('.ar-hero-headline');
      if (!h2) {
        h2 = el('h1', 'ar-hero-headline');
        content.appendChild(h2);
      } else if (h2.tagName !== 'H1') {
        var h1r = el('h1', 'ar-hero-headline');
        h2.parentNode.replaceChild(h1r, h2);
        h2 = h1r;
      }
      if (h2.innerHTML !== headlineHTML) h2.innerHTML = headlineHTML;
      $$('.ar-hero-brand-tagline', content).forEach(function (n) { n.remove(); });
      var tag2 = content.querySelector('.ar-hero-tagline');
      if (!tag2) {
        tag2 = el('div', 'ar-hero-tagline');
        h2.insertAdjacentElement('afterend', tag2);
      }
      if (tag2.innerHTML !== taglineHTML) tag2.innerHTML = taglineHTML;
      var row2 = content.querySelector('.ar-hero-cta-row');
      if (!row2) {
        row2 = el('div', 'ar-hero-cta-row');
        content.appendChild(row2);
      }
      var ctaPrimary = row2.querySelector('a.ar-cta:not(.secondary)');
      if (!ctaPrimary) {
        ctaPrimary = el('a', 'ar-cta');
        row2.insertBefore(ctaPrimary, row2.firstChild);
      }
      ctaPrimary.href = '/contact-us/';
      if (ctaPrimary.textContent !== D.hero.primaryCta) ctaPrimary.textContent = D.hero.primaryCta;
      var ctaSecondary = row2.querySelector('a.ar-cta.secondary');
      if (!ctaSecondary) {
        ctaSecondary = el('a', 'ar-cta secondary');
        row2.appendChild(ctaSecondary);
      }
      ctaSecondary.href = '/curriculum-boards/';
      if (ctaSecondary.textContent !== D.hero.secondaryCta) ctaSecondary.textContent = D.hero.secondaryCta;
    }
    var currentH = content.querySelector('.ar-hero-headline');
    $$('h1').forEach(function (oldH1) {
      if (oldH1 === currentH || hero.contains(oldH1) || !/Global Learning\.|Endless Possibilities\./i.test(txt(oldH1))) return;
      var oldSection = oldH1.closest('section');
      if (oldSection && oldSection.contains(hero)) {
        var next = oldH1.nextElementSibling;
        while (next && (next.classList.contains('ar-hero-tagline') || next.classList.contains('ar-hero-cta-row'))) {
          var toRemove = next;
          next = next.nextElementSibling;
          toRemove.remove();
        }
        oldH1.remove();
      } else if (oldSection && oldSection !== document.body) {
        oldSection.remove();
      } else {
        oldH1.remove();
      }
    });
  }

  function migrateSections() {
    if (location.pathname !== '/' && location.pathname !== '/index.html') return;
    var curricula = D.curricula.cambridge.concat(D.curricula.ib).map(function (c) { return c[1]; });
    var curriculumHrefs = D.curricula.cambridge.concat(D.curricula.ib).map(function (c) { return '/curriculum-boards/#' + c[0]; });
    var subjectNames = D.subjects.map(function (s) { return s[1]; });
    var subjectHrefs = D.subjects.map(function (s) { return '/subjects/#' + s[0]; });

    var h = findHeading(/Trending Courses|most popular programs/i);
    if (h && !customEl(h)) {
      h.textContent = 'Explore Our Curriculum';
      var blk = headingBlock(h);
      var p = headingP(blk, h);
      if (p && p !== h) p.textContent = 'Cambridge and IB pathways, from primary years to board examinations.';
      relabelCards(sectionWithCards(h), curricula, curriculumHrefs, 'Cambridge, IB and IGCSE support aligned to school timelines.');
    }

    h = findHeading(/Step into leadership roles/i);
    if (h && !customEl(h)) {
      h.textContent = 'Personalised Subject Tutoring';
      var b2 = headingBlock(h); var p2 = headingP(b2, h);
      if (p2 && p2 !== h) p2.textContent = 'Focused one-to-one teaching across core, language, humanities and technology subjects.';
      relabelCards(sectionWithCards(h), subjectNames, subjectHrefs, 'Taught one-to-one by experienced international curriculum educators.');
    }

    h = findHeading(/Study in United States/i);
    if (h && !customEl(h)) {
      h.textContent = 'Global Access, Wherever Your Child Learns';
      var b3 = headingBlock(h); var p3 = headingP(b3, h);
      if (p3 && p3 !== h) p3.textContent = 'Students supported across ' + D.facts.countries.join(', ') + '.';
      relabelCards(sectionWithCards(h), D.facts.countries, D.facts.countries.map(function () { return '/contact-us/'; }), 'One-to-one online learning wherever your child studies.');
    }

    h = findHeading(/Generative AI|Microsoft/i);
    if (h && !customEl(h)) {
      h.textContent = 'One-to-One Virtual Classrooms';
      var b4 = headingBlock(h); var p4 = headingP(b4, h);
      if (p4 && p4 !== h) p4.textContent = D.facts.approach;
      var s4 = sectionWithCards(h);
      relabelCards(s4, ['Live One-to-One Sessions', 'Interactive Whiteboards', 'Recorded Session Access', 'Flexible Scheduling'], ['/contact-us/', '/contact-us/', '/contact-us/', '/contact-us/']);
      tileImages(s4);
    }

    h = findHeading(/Scholarships|Classroom Programs/i);
    if (h && !customEl(h)) {
      h.textContent = 'International Curriculum Preparation';
      var b5 = headingBlock(h); var p5 = headingP(b5, h);
      if (p5 && p5 !== h) p5.textContent = 'Cambridge, IB and IGCSE support aligned to school timelines.';
      var s5 = sectionWithCards(h);
      relabelCards(s5, ['Past-Paper Practice', 'Exam Technique', 'Revision Courses', 'Assessment Feedback'], ['/curriculum-boards/', '/curriculum-boards/', '/curriculum-boards/', '/contact-us/']);
      tileImages(s5);
    }

    h = findHeading(/A Century Of Marketing/i);
    if (h && !customEl(h)) {
      h.textContent = 'Academic Mentorship Programs';
      var b6 = headingBlock(h); var p6 = headingP(b6, h);
      if (p6 && p6 !== h) p6.textContent = 'A dedicated learning partner who understands and supports each child.';
      var s6 = sectionWithCards(h);
      relabelCards(s6, ['Dedicated Learning Partner', 'Progress Reviews', 'Study Skills', 'Confidence Building'], ['/contact-us/', '/contact-us/', '/contact-us/', '/contact-us/']);
      tileImages(s6);
    }

    h = findHeading(/Offline Centre|Job Ready Skills/i);
    if (h && !customEl(h)) {
      h.textContent = 'Dedicated Learning Partners';
      var b7 = headingBlock(h); var p7 = headingP(b7, h);
      if (p7 && p7 !== h) p7.textContent = 'Every student is paired with educators experienced in their subject and curriculum.';
      var s7 = sectionWithCards(h);
      relabelCards(s7, ['Subject Specialists', 'Curriculum Experts', 'Academic Leadership', 'Personalised Instruction'], ['/faculty/', '/faculty/', '/faculty/', '/contact-us/']);
      tileImages(s7);
    }

    h = findHeading(/Hear from our graduates|TESTIMONIALS/i);
    if (h && !customEl(h)) {
      h.textContent = 'What Parents Say';
      var sec = sectionOf(h);
      var cards = $$('img', sec);
      if (cards.length) {
        var firstCard = cards[0].parentElement;
        for (var i = 0; i < 4 && firstCard && firstCard.parentElement; i++) {
          if (firstCard.querySelector('p') && txt(firstCard).length > 40) break;
          firstCard = firstCard.parentElement;
        }
        if (firstCard) {
          var ps = $$('p', firstCard).filter(function (x) { return txt(x).length > 20; });
          D.testimonial.paragraphs.slice(0, Math.max(1, ps.length)).forEach(function (t, i2) {
            if (ps[i2]) ps[i2].textContent = t;
          });
          var strong = firstCard.querySelector('h3,h4,strong');
          if (strong) strong.textContent = D.testimonial.author;
          $$('img', firstCard).forEach(function (im) { im.removeAttribute('srcset'); im.src = D.img.avatar; });
        }
        $$('img', sec).slice(cards.length > 0 ? 1 : 0).forEach(function (im) {
          var card = im.parentElement && im.parentElement.parentElement;
          if (card && card !== firstCard) card.style.display = 'none';
        });
      }
    }

    h = findHeading(/INSTRUCTORS/i);
    if (h && !customEl(h) && !sectionOf(h).querySelector('.ar-faculty-card')) {
      h.textContent = D.teachers.headline;
      var secT = sectionOf(h);
      var subP = headingP(headingBlock(h), h);
      if (subP && subP !== h) subP.textContent = D.teachers.support;
      avatarImages(secT);
    }

    h = findHeading(/Awards & Accomplishments/i);
    if (h && !customEl(h) && !sectionOf(h).querySelector('.ar-award-grid')) {
      h.textContent = 'Trusted by Families Worldwide';
      var secA = sectionOf(h);
      var facts = ['Women-Led, Founded by Parents', D.facts.tutors, D.facts.format, 'Students Across ' + D.facts.countries.length + ' Countries'];
      setTexts(secA, facts);
      tileImages(secA);
    }

    h = findHeading(/Career Success Starts|Your Path to/i);
    if (h && !customEl(h) && !sectionOf(h).querySelector('.ar-journey-step-card')) {
      h.textContent = 'Your Learning Journey';
      var secJ = sectionOf(h);
      setTexts(secJ, ['Understand your child\u2019s needs', 'Design a personalised plan', 'Learn one-to-one online', 'Track progress together']);
    }

    h = findHeading(/Choose your area of interest/i);
    if (h && !customEl(h) && !sectionOf(h).querySelector('.ar-subject-grid')) {
      h.textContent = 'Explore by Subject';
      var bB = headingBlock(h); var pB = headingP(bB, h);
      if (pB && pB !== h) pB.textContent = 'Core, language, humanities and technology subjects taught one-to-one.';
      relabelCards(sectionOf(h), subjectNames, subjectHrefs);
    }

    var hh = findHeading(/Learner Support/i);
    if (hh && !customEl(hh)) {
      hh.textContent = "AaRr Global Educare Learner's Support";
      var pL = headingP(headingBlock(hh), hh);
      if (pL && pL !== hh) pL.textContent = 'Questions? Call ' + D.contact.phoneDisplay + ' or email ' + D.contact.email + '.';
    }

    $$('section, div').forEach(function (sec) {
      var t = txt(sec).slice(0, 90);
      if (/MBA Courses|Data Science Courses|Doctorate Courses|Project Management Certifications|Generative AI & Agentic AI Courses/i.test(t) && txt(sec).length < 160) {
        var h2 = sec.querySelector('h3,h4');
        if (h2) h2.textContent = 'Explore Our Curriculum';
      }
    });
  }

  function homeRepair() {
    if (location.pathname !== '/' && location.pathname !== '/index.html') return;

    function esc(s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
      });
    }
    function sectionFor(re) {
      var hs = $$('h1,h2,h3,h4').filter(function (x) { return re.test(txt(x)); });
      var vis = hs.filter(function (x) {
        var r = x.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      });
      var h = vis[0] || hs[0];
      return h ? h.closest('section') : null;
    }
    function cardHTML(c, cta) {
      return '<div class="ar-sc">' +
        '<span class="ar-sc-tag">' + esc(c[2]) + '</span>' +
        '<h3 class="ar-sc-title">' + esc(c[0]) + '</h3>' +
        '<p class="ar-sc-desc">' + esc(c[1]) + '</p>' +
        '<a class="ar-sc-link" href="' + esc(c[3]) + '">' + esc(cta || 'Learn more') + ' <span aria-hidden="true">&rarr;</span></a>' +
        '</div>';
    }
    function rebuildSlides(re, cards, cta) {
      var sec = sectionFor(re);
      if (!sec) return;
      var roots = $$('.slider-frame .rounded-24', sec);
      if (!roots.length) roots = $$('.slider-frame .slide > div > div', sec);
      roots.slice(0, cards.length).forEach(function (root, i) {
        var c = cards[i];
        if (root.dataset.arCardV === '3' && root.querySelector('.ar-sc-title') && txt(root.querySelector('.ar-sc-title')) === c[0]) return;
        root.dataset.arCardV = '3';
        root.classList.add('ar-slide-card');
        root.setAttribute('aria-label', c[0]);
        root.innerHTML = cardHTML(c, cta);
      });
    }

    var curricula = [
      ['Cambridge Primary', 'A strong foundation in literacy, numeracy and enquiry for younger learners.', 'Cambridge', '/curriculum-boards/#cambridge-primary'],
      ['Cambridge Lower Secondary', 'Bridging years that build subject depth and independent study habits.', 'Cambridge', '/curriculum-boards/#cambridge-lower-secondary'],
      ['Cambridge IGCSE', 'Broad, internationally recognised preparation with focused subject support.', 'Cambridge', '/curriculum-boards/#cambridge-igcse'],
      ['Cambridge International AS Level', 'The first half of the advanced pathway, with focused subject specialisation.', 'Cambridge', '/curriculum-boards/#cambridge-as'],
      ['Cambridge International A Level', 'In-depth preparation for university admissions and independent thinking.', 'Cambridge', '/curriculum-boards/#cambridge-a-level'],
      ['IB Primary Years Programme (PYP)', 'Concept-driven learning that nurtures curiosity in young students.', 'IB', '/curriculum-boards/#ib-pyp'],
      ['IB Middle Years Programme (MYP)', 'Interdisciplinary study that connects academics with the real world.', 'IB', '/curriculum-boards/#ib-myp'],
      ['IB Diploma Programme (IBDP)', 'Rigorous two-year preparation for university and beyond.', 'IB', '/curriculum-boards/#ibdp'],
      ['IBDP SL & HL', 'Subject guidance at Standard and Higher Level, aligned to the IBDP framework.', 'IB', '/curriculum-boards/#ibdp-core'],
      ['Extended Essay & TOK', 'Mentored guidance for the two core components of the IB Diploma.', 'IB', '/curriculum-boards/#ibdp-core']
    ];
    var tutoring = [
      ['English Language & Literature', 'Reading, writing, analysis and exam technique from primary literacy through IGCSE and IBDP essays.', 'Core', '/subjects/#english'],
      ['Mathematics', 'Pure mathematics, statistics and mechanics, with structured problem-solving and past-paper practice.', 'Core', '/subjects/#mathematics'],
      ['Sciences', 'Physics, chemistry and biology taught concept-first, with worked examples and practical reasoning.', 'Sciences', '/subjects/#science'],
      ['Languages', 'Spanish and French, from grammar and conversation to board-level reading and writing.', 'Languages', '/subjects/#spanish'],
      ['Humanities & Technology', 'Economics, business studies, history, geography and ICT taught with case studies and source analysis.', 'Humanities', '/subjects/#economics']
    ];
    var classrooms = [
      ['Live One-to-One Sessions', 'Every class is a focused online session with one student and one educator, never a recorded lecture.', 'Our format', '/contact-us/'],
      ['Interactive Virtual Lessons', 'Screen sharing, guided worked examples and live discussion keep students actively involved.', 'Our format', '/contact-us/'],
      ['Personalised Learning Plans', 'Session pace, content and practice are adapted to the student\u2019s curriculum, strengths and goals.', 'Our approach', '/contact-us/'],
      ['Progress Reviews', 'Regular feedback helps parents see what has been covered and where support should focus next.', 'Our approach', '/contact-us/'],
      ['Flexible Scheduling', 'Classes are planned around school timetables, learning goals and family routines.', 'Our format', '/contact-us/']
    ];
    var prep = [
      ['Past-Paper Practice', 'Guided practice with Cambridge and IB-style questions, mark schemes and examiner expectations.', 'Exam preparation', '/curriculum-boards/'],
      ['Exam Technique', 'Time management, command words, structure and accuracy developed through focused practice.', 'Exam preparation', '/curriculum-boards/'],
      ['Revision Courses', 'Targeted revision that revisits weak topics and builds confidence before school examinations.', 'Exam preparation', '/contact-us/'],
      ['Assessment Feedback', 'Clear, actionable feedback on written work and practice papers, with next steps for improvement.', 'Exam preparation', '/contact-us/']
    ];
    function editorialRows(items, cta) {
      return items.map(function (c) {
        return '<a class="ar-editorial-row" href="' + esc(c[3]) + '"><span><strong>' + esc(c[0]) + '</strong><small>' + esc(c[1]) + '</small></span><b aria-hidden="true">→</b></a>';
      }).join('');
    }
    function directorySection(re, eyebrow, intro, items, ctaHref, ctaLabel, extraClass) {
      var sec = sectionFor(re);
      if (!sec) return;
      if (sec.dataset.arDirectoryV === '4' && sec.querySelector('.ar-editorial-wrap')) return;
      sec.dataset.arDirectoryV = '4';
      sec.className = 'ar-home-sec ar-editorial-sec ' + (extraClass || '');
      sec.innerHTML = '<div class="ar-editorial-wrap"><div class="ar-editorial-intro"><span class="ar-home-eyebrow">' + eyebrow + '</span><h2>' + esc(txt(sec.querySelector('h2')) || '') + '</h2><p>' + intro + '</p>' + (ctaHref ? '<a class="ar-text-cta" href="' + ctaHref + '">' + ctaLabel + ' <span aria-hidden="true">→</span></a>' : '') + '</div><div class="ar-editorial-list">' + items + '</div></div>';
    }
    var curriculumRows = '<div class="ar-editorial-group"><h3>Cambridge</h3>' + editorialRows([
      ['Cambridge Primary', 'A strong foundation in literacy, numeracy and enquiry.', 'Cambridge', '/curriculum-boards/#cambridge-primary'],
      ['Cambridge Lower Secondary', 'Build subject depth and independent study habits.', 'Cambridge', '/curriculum-boards/#cambridge-lower-secondary'],
      ['Cambridge IGCSE', 'Broad, internationally recognised subject preparation.', 'Cambridge', '/curriculum-boards/#cambridge-igcse'],
      ['Cambridge AS & A Level', 'Focused advanced study for university pathways.', 'Cambridge', '/curriculum-boards/#cambridge-a-level']
    ]) + '</div><div class="ar-editorial-group"><h3>International Baccalaureate</h3>' + editorialRows([
      ['IB Primary Years Programme (PYP)', 'Concept-driven learning that nurtures curiosity.', 'IB', '/curriculum-boards/#ib-pyp'],
      ['IB Middle Years Programme (MYP)', 'Interdisciplinary study connected to the real world.', 'IB', '/curriculum-boards/#ib-myp'],
      ['IB Diploma Programme (IBDP)', 'Rigorous preparation for university and beyond.', 'IB', '/curriculum-boards/#ibdp']
    ]) + '</div>';
    directorySection(/Explore Our Curriculum/i, 'Curriculum pathways', 'Cambridge and IB support from primary years through advanced examinations, shaped around each learner\'s school timeline.', curriculumRows, '/curriculum-boards/', 'View curriculum overview', 'ar-curriculum-editorial');

    var subjectRows = tutoring.map(function (c) { return '<a class="ar-editorial-row" href="' + esc(c[3]) + '"><span><strong>' + esc(c[0]) + '</strong><small>' + esc(c[1]) + '</small></span><b aria-hidden="true">→</b></a>'; }).join('');
    directorySection(/Personalised Subject Tutoring/i, 'Subjects we support', 'Clear, focused teaching across the subjects that matter most to international curriculum learners.', subjectRows, '/subjects/', 'Explore all subjects', 'ar-subject-editorial');

    var classroom = sectionFor(/One-to-One Virtual Classrooms/i);
    if (classroom && !(classroom.dataset.arClassroomV === '4' && classroom.querySelector('.ar-split-img'))) {
      classroom.dataset.arClassroomV = '4';
      classroom.className = 'ar-home-sec ar-split-editorial';
      classroom.innerHTML = '<div class="ar-split-inner"><div class="ar-split-visual"><img class="ar-split-img" src="/__brand/img/contact-consultation.jpg" alt="An Indian parent and child learning together with a laptop at home" width="900" height="675" loading="lazy" decoding="async"/><span aria-hidden="true">01</span><em>One-to-one learning, thoughtfully paced.</em></div><div class="ar-split-copy"><span class="ar-home-eyebrow">Our format</span><h2>One-to-One Virtual Classrooms</h2><p>Every lesson is a focused conversation between one learner and one experienced educator, with teaching shaped around curriculum, pace and goals.</p><div class="ar-feature-list"><div><strong>Live one-to-one sessions</strong><span>Active discussion, guided practice and clear explanations.</span></div><div><strong>Personalised learning plans</strong><span>Priorities and pace adapt as the learner develops.</span></div><div><strong>Curriculum-aligned support</strong><span>Teaching follows the student\'s board, grade and school timeline.</span></div><div><strong>Progress feedback and flexible scheduling</strong><span>Regular review and thoughtful scheduling keep families informed.</span></div></div></div></div>';
    }

    var preparation = sectionFor(/International Curriculum Preparation/i);
    if (preparation && !(preparation.dataset.arPrepV === '4' && preparation.querySelector('.ar-prep-inner'))) {
      preparation.dataset.arPrepV = '4';
      preparation.className = 'ar-home-sec ar-prep-editorial';
      preparation.innerHTML = '<div class="ar-prep-inner"><div class="ar-prep-intro"><span class="ar-home-eyebrow">Exam preparation</span><h2>International Curriculum Preparation</h2><p>Practical support for Cambridge, IB and IGCSE learners as they build confidence for important assessments.</p><a class="ar-text-cta" href="/curriculum-boards/">Explore curriculum support <span aria-hidden="true">→</span></a></div><div class="ar-prep-list">' + prep.map(function (c, i) { var tone = (i === 0 || i === 3) ? 'blue' : 'green'; return '<article class="ar-prep-card ar-prep-card--' + tone + ' ar-reveal" data-ar-delay="' + (i * 70) + '"><span class="ar-prep-num">0' + (i + 1) + '</span><h3>' + esc(c[0]) + '</h3><p>' + esc(c[1]) + '</p></article>'; }).join('') + '</div></div>';
    }

    var subSec = sectionFor(/Explore by Subject/i);
    if (subSec) {
      var grid = subSec.querySelector('.grid') || subSec.querySelector('[class*="grid-cols"]');
      if (grid && !(grid.dataset.arSubjectsV === '3' && grid.querySelectorAll('.ar-subject-card').length >= 12)) {
        grid.dataset.arSubjectsV = '3';
        grid.classList.add('ar-subject-grid');
        var subjects = [
          ['English Language & Literature', 'Reading, writing, analysis and exam technique from primary literacy to IBDP essays.', '/subjects/#english'],
          ['Mathematics', 'Pure mathematics, statistics and mechanics with structured problem solving.', '/subjects/#mathematics'],
          ['Science', 'Coordinated science foundations with practical reasoning and application.', '/subjects/#science'],
          ['Physics', 'Concept-first physics teaching with worked examples and exam technique.', '/subjects/#physics'],
          ['Chemistry', 'Atomic structure, bonding, organic and physical chemistry with clear practice.', '/subjects/#chemistry'],
          ['Biology', 'Cell biology, genetics, physiology and ecology explained with applied examples.', '/subjects/#biology'],
          ['Spanish', 'CAIE, IB and IGCSE Spanish at Ab Initio, SL and HL with a DELE C1 educator.', '/subjects/#spanish'],
          ['French', 'Grammar, conversation and written accuracy for school and board examinations.', '/subjects/#french'],
          ['Economics', 'Micro and macroeconomic concepts taught with diagram-based exam practice.', '/subjects/#economics'],
          ['Business Studies', 'Business operations, finance and strategy taught through case studies.', '/subjects/#business-studies'],
          ['History & Geography', 'Source analysis, essay technique, map skills and fieldwork preparation.', '/subjects/#history'],
          ['ICT & Computer Science', 'Digital literacy, programming fundamentals and computational thinking.', '/subjects/#ict']
        ];
        grid.innerHTML = subjects.map(function (s, i) {
          return '<a class="ar-subject-card" href="' + esc(s[2]) + '">' +
            '<span class="ar-subj-num">' + (i < 9 ? '0' : '') + (i + 1) + '</span>' +
            '<h3>' + esc(s[0]) + '</h3><p>' + esc(s[1]) + '</p>' +
            '<span class="ar-subj-foot">View subject</span></a>';
        }).join('');
      }
    }

    var gsec = sectionFor(/Global Access, Wherever Your Child Learns/i);
    if (gsec && !(gsec.dataset.arGlobalV === '3' && gsec.querySelector('.ar-global-grid'))) {
      gsec.dataset.arGlobalV = '3';
      gsec.classList.add('ar-home-sec');
      gsec.innerHTML = '<div class="ar-home-wrap ar-global-wrap">' +
        '<div class="ar-home-head"><span class="ar-home-eyebrow">Global access</span>' +
        '<h2>Global Access, Wherever Your Child Learns</h2>' +
        '<p>Personalised one-to-one online tutoring for international curriculum students, wherever your family is based.</p></div>' +
        '<div class="ar-global-grid">' +
        '<article class="ar-region-card"><span class="ar-region-tag">India &amp; Singapore</span>' +
        '<h3>Support close to home</h3>' +
        '<p>Online Cambridge and IB tutoring for families in India and Singapore, scheduled around local school timetables.</p>' +
        '<ul class="ar-region-chips"><li>India</li><li>Singapore</li><li>Cambridge</li><li>IB</li></ul>' +
        '<a class="ar-cta small" href="/contact-us/">Book a consultation</a></article>' +
        '<article class="ar-region-card"><span class="ar-region-tag">International curriculum</span>' +
        '<h3>Learning without borders</h3>' +
        '<p>One-to-one support for families following Cambridge and IB curriculum, with lessons planned around each learner\u2019s school timetable and goals.</p>' +
        '<ul class="ar-region-chips"><li>Japan</li><li>UAE</li><li>USA</li><li>Canada</li><li>South Africa</li></ul>' +
        '<a class="ar-cta small" href="/contact-us/">Talk to our team</a></article>' +
        '</div></div>';
    }

    var statSec = null;
    $$('p').some(function (p) {
      if (/^Every student is paired with educators experienced/i.test(txt(p))) { statSec = p.closest('section'); return true; }
      return false;
    });
    if (!statSec) {
      $$('section').some(function (s) {
        var t = txt(s);
        if (/Every student is paired/i.test(t) && /7 Countries/i.test(t)) { statSec = s; return true; }
        return false;
      });
    }
    if (!statSec) {
      var existingStats = document.querySelector('.ar-stats-band');
      if (existingStats) statSec = existingStats.closest('section');
    }
    if (statSec && !(statSec.dataset.arStatsV === '4' && statSec.querySelector('.ar-stats-band'))) {
      statSec.dataset.arStatsV = '4';
      statSec.classList.add('ar-home-sec');
      statSec.innerHTML = '<div class="ar-stats-band"><div class="ar-home-wrap"><div class="ar-stats-grid">' +
        '<div class="ar-stat"><strong>6+</strong><span>Years\' Experience</span><small>Established learning support</small></div>' +
        '<div class="ar-stat"><strong>50+</strong><span>Experienced tutors</span><small>Subject and curriculum specialists</small></div>' +
        '<div class="ar-stat"><strong>1:1</strong><span>Personalised learning</span><small>Live online one-to-one classes</small></div>' +
        '<div class="ar-stat"><strong>3\u201312</strong><span>Grades</span><small>Cambridge and IB pathways</small></div>' +
        '<div class="ar-stat ar-stat--reach"><strong>OUR REACH</strong>' +
          ((D.reach && D.reach.regions) || ['Pan India', 'The Americas', 'East and Southeast Asia', 'GCC Countries', 'and more']).map(function (r) { return '<small>' + esc(r) + '</small>'; }).join('') +
        '</div>' +
        '</div></div></div>';
    }

    var sec = sectionFor(/Academic Mentorship Programs/i);
    if (sec && !(sec.dataset.arMentorV === '3' && sec.querySelector('.ar-mentor-inner'))) {
      sec.dataset.arMentorV = '3';
      sec.classList.add('ar-home-sec', 'ar-mentor-section');
      sec.innerHTML = '<div class="ar-mentor-inner"><div class="ar-mentor-copy">' +
        '<span class="ar-home-eyebrow">Academic mentorship</span>' +
        '<h2>A Dedicated Learning Partner for Every Student</h2>' +
        '<p>Beyond subject teaching, students benefit from a consistent educator who understands their curriculum, learning style and goals. The relationship builds confidence, independence and stronger study habits over time.</p>' +
        '<a class="ar-cta" href="/contact-us/">Book a complimentary consultation</a></div>' +
        '<div class="ar-mentor-panel"><h3>What mentorship includes</h3><ul>' +
        '<li>Continuity with an educator who knows the student\u2019s curriculum and pace</li>' +
        '<li>Clear learning goals and regular progress conversations</li>' +
        '<li>Study skills, independent thinking and exam-confidence support</li>' +
        '</ul></div></div>';
    }

    var tsec = document.getElementById('ow_ug_home_testimonials_2') || sectionFor(/What Parents Say/i);
    if (tsec && !(tsec.dataset.arTestimonialV === '3' && tsec.querySelector('.ar-testimonial-inner'))) {
      tsec.dataset.arTestimonialV = '3';
      tsec.classList.add('ar-home-sec', 'ar-testimonial-sec');
      var quote = (D.testimonial.paragraphs || []).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
      tsec.innerHTML = '<div class="ar-testimonial-inner">' +
        '<div class="ar-testimonial-quote"><span class="ar-home-eyebrow">Parent testimonial</span>' +
        '<h2>What Parents Say</h2><blockquote>' + quote + '</blockquote>' +
        '<div class="ar-testimonial-who"><strong>' + esc(D.testimonial.author) + '</strong><span>' + esc(D.testimonial.role) + '</span></div></div>' +
        '<aside class="ar-testimonial-side"><h3>Personalised support, in practice</h3><ul>' +
        '<li>Concepts revisited until the student feels secure</li>' +
        '<li>Lesson pace and difficulty adapted to the learner</li>' +
        '<li>One-to-one attention that builds independence</li>' +
        '</ul><a class="ar-cta" href="/contact-us/">Talk to our team</a></aside></div>';
    }

    var fsec = sectionFor(/Exceptional Educators/i);
    if (fsec) {
      $$('p', fsec).forEach(function (p) { if (txt(p) === 'Instructors') p.textContent = 'Specialist Areas'; });
      var faculty = [
        ['Mathematics & Further Mathematics', 'Cambridge A Level Mathematics (9709) and Further Mathematics (9231), IGCSE Mathematics (0580) and Additional Mathematics (0606), taught by senior mathematics educators.', 'Mathematics'],
        ['IB Mathematics', 'IB Diploma Mathematics: Analysis & Approaches and Applications & Interpretation at HL and SL, plus IB MYP Mathematics.', 'IB'],
        ['Spanish Language', 'Spanish for CAIE, IB and IGCSE students at Ab Initio, SL and HL, taught by a DELE C1 qualified educator.', 'Languages'],
        ['English, History & Geography', 'Cambridge English 0500/8021, History 0470/9489 and Geography 0460, with source analysis and essay technique.', 'Humanities'],
        ['Sciences', 'Physics, chemistry and biology taught concept-first, with structured problem solving and practical reasoning.', 'Sciences'],
        ['Business, Economics & Humanities', 'Business operations, economic reasoning and essay-based subjects taught with case studies and exam practice.', 'Humanities'],
        ['Examination Preparation', 'Past-paper walkthroughs, mark-scheme analysis, revision courses and exam-oriented problem-solving strategies.', 'Exam preparation']
      ];
      var slides = $$('.slide', fsec);
      slides.slice(0, faculty.length).forEach(function (slide, i) {
        var root = slide.querySelector('.rounded-16') || (slide.firstElementChild && slide.firstElementChild.firstElementChild);
        if (!root) return;
        var f = faculty[i];
        if (root.dataset.arFacultyV === '3' && root.querySelector('h3') && txt(root.querySelector('h3')) === f[0]) return;
        root.dataset.arFacultyV = '3';
        root.classList.add('ar-faculty-card');
        root.innerHTML = '<span class="ar-fac-tag">' + esc(f[2]) + '</span>' +
          '<h3>' + esc(f[0]) + '</h3><p>' + esc(f[1]) + '</p>' +
          '<span class="ar-fac-foot">Cambridge \u00b7 IB \u00b7 IGCSE</span>';
      });
    }

    var jsec = sectionFor(/Your Learning Journey/i);
    if (jsec) {
      var steps = [
        ['Understand your child\u2019s learning', 'We begin with a conversation about the student\u2019s curriculum, school timeline, strengths and the areas where support is needed.', ['Curriculum and school review', 'Goals and learning preferences']],
        ['Plan your child\u2019s learning', 'A personalised learning plan sets priorities, pace and session focus, with clear checkpoints for progress.', ['Subject and exam priorities', 'Session plan and resources']],
        ['Support your child\u2019s learning', 'Live one-to-one classes focus on conceptual understanding, guided practice and exam technique.', ['Interactive online sessions', 'Curriculum-aligned teaching']],
        ['Review your child\u2019s progress', 'Regular feedback and progress reviews keep parents informed and allow the learning plan to adapt.', ['Progress updates', 'Plan adjustments']]
      ];
      var jHead = jsec.querySelector('h2,h3,h4');
      var jp = headingP(headingBlock(jHead), jHead);
      if (jp) jp.textContent = 'A clear four-step process, from the first conversation to ongoing progress reviews.';
      var rel = jsec.querySelector('.relative.w-full');
      if (rel && !(rel.dataset.arJourneyV === '3' && rel.querySelectorAll('.ar-journey-step-card').length === 4)) {
        rel.dataset.arJourneyV = '3';
        rel.classList.add('ar-journey-list');
        rel.innerHTML = steps.map(function (s, i) {
          return '<article class="ar-journey-step-card">' +
            '<span class="ar-journey-step">Step ' + (i + 1) + ' of 4</span>' +
            '<h3>' + esc(s[0]) + '</h3>' +
            '<p>' + esc(s[1]) + '</p>' +
            '<ul>' + s[2].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
            (i === 3 ? '<a class="ar-cta small" href="/contact-us/">Book a consultation</a>' : '') +
            '</article>';
        }).join('');
      }
    }

    var asec = sectionFor(/Trusted by Families Worldwide/i);
    if (asec && !(asec.dataset.arAwardsV === '3' && asec.querySelector('.ar-award-grid'))) {
      asec.dataset.arAwardsV = '3';
      asec.classList.add('ar-home-sec');
      asec.innerHTML = '<div class="ar-home-wrap ar-awards-wrap"><div class="ar-home-head"><span class="ar-home-eyebrow">Why families choose <span class="ar-brandname">AaRr</span></span>' +
        '<h2>Trusted by Families Worldwide</h2><p>A women-led education initiative built around personalised teaching, experienced educators and genuine global access.</p></div>' +
        '<div class="ar-award-grid">' +
        '<article class="ar-award"><span>Our approach</span><h3>Women-led, founded by parents</h3><p>Built by parents with first-hand experience of international education and its milestones.</p></article>' +
        '<article class="ar-award"><span>Our team</span><h3>50+ experienced tutors</h3><p>Subject and curriculum specialists across Cambridge and IB pathways.</p></article>' +
        '<article class="ar-award"><span>Our format</span><h3>One-to-one online learning</h3><p>Interactive, personalised classes delivered live and scheduled around each family.</p></article>' +
        '<article class="ar-award"><span>Our reach</span><h3>Students across 7 countries</h3><p>India, Singapore, Japan, UAE, USA, Canada and South Africa.</p></article>' +
        '</div></div>';
    }

    var ssec = sectionFor(/Learner Support/i);
    if (ssec && !(ssec.dataset.arSupportV === '3' && ssec.querySelector('.ar-support-grid'))) {
      ssec.dataset.arSupportV = '3';
      ssec.classList.add('ar-home-sec');
      ssec.innerHTML = '<div class="ar-home-wrap ar-support-wrap"><div class="ar-home-head">' +
        '<h2>AaRr Global Educare Learner\'s Support</h2><p>Questions about curriculum, subjects or scheduling? Our team is happy to help.</p></div>' +
        '<div class="ar-support-grid">' +
        '<div class="ar-support-card"><strong><a class="ar-support-detail" href="tel:' + esc(D.contact.phone) + '">Call our team</a></strong><p>Speak with us about your child\u2019s curriculum and learning needs.</p></div>' +
        '<div class="ar-support-card"><strong><a class="ar-support-detail" href="mailto:' + esc(D.contact.email) + '">Send an email</a></strong><p>Share your requirements and we will reply with next steps.</p></div>' +
        '<div class="ar-support-card"><strong><a class="ar-support-detail" href="' + esc(D.contact.whatsapp) + '" target="_blank" rel="noopener">Chat with our team</a></strong><p>Send a message and we will respond as soon as possible.</p></div>' +
        '</div><p class="ar-support-hours">' + esc(D.contact.hours) + '</p></div>';
    }

    var dsec = sectionFor(/^Disclaimer$/i);
    if (dsec && !(dsec.dataset.arDisclaimerV === '3')) {
      dsec.dataset.arDisclaimerV = '3';
      dsec.classList.add('ar-home-sec');
      dsec.innerHTML = '<div class="ar-home-wrap ar-disclaimer-wrap"><h2>Disclaimer</h2>' +
        '<p>Information on this website is provided for general information about AaRr Global Educare\u2019s tutoring services. Academic outcomes depend on individual student engagement, prior learning and curriculum requirements; no specific grade or admission result is guaranteed.</p></div>';
    }

    homeRefinement();
  }

  /* ---------------- October 2026 master homepage refinement ---------------- */
  function homeRefinement() {
    if (location.pathname !== '/' && location.pathname !== '/index.html') return;
    var wrap = document.querySelector('body > div.overflow-x-clip > div.flex');
    if (!wrap) return;
    document.body.classList.add('ar-home-refined');

    function esc(s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
      });
    }
    function directSection(node) {
      var n = node;
      while (n && n.parentElement !== wrap) n = n.parentElement;
      return n && n.tagName === 'SECTION' ? n : null;
    }
    function visibleHeading(re) {
      var hs = $$('h1,h2,h3,h4').filter(function (x) { return re.test(txt(x)); });
      var vis = hs.filter(function (x) {
        var r = x.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      });
      return vis[0] || hs[0] || null;
    }
    function sectionFromHeading(re) {
      var h = visibleHeading(re);
      return h ? directSection(h.closest('section')) : null;
    }
    function drop(node) {
      if (!node) return;
      var parent = node.parentElement;
      node.remove();
      if (parent && parent !== wrap && parent.tagName === 'SECTION' && !txt(parent) && !parent.querySelector('img,video,iframe,a,button')) parent.remove();
    }

    var curricula = sectionFromHeading(/^Explore Our Curriculum$/i);
    var journey = sectionFromHeading(/Your Learning Journey with AaRr Global Educare/i);
    var explore = sectionFromHeading(/^Explore by Subject$/i);
    var learner = sectionFromHeading(/AaRr Global Educare Learner Support/i);
    var tsec = document.getElementById('ow_ug_home_testimonials_2');
    var testimonials = tsec ? directSection(tsec) : sectionFromHeading(/^What Parents Say$/i);
    var subject = sectionFromHeading(/^Personalised Subject Tutoring$/i);
    var classroom = sectionFromHeading(/^One-to-One Virtual Classrooms$/i);
    var preparation = sectionFromHeading(/^International Curriculum Preparation$/i);
    var mentor = sectionFromHeading(/A Dedicated Learning Partner for Every Student/i);
    var statsSection = null;
    $$('section').some(function (s) {
      if (s.querySelector('.ar-stats-band')) { statsSection = directSection(s); return true; }
      return false;
    });

    /* Homepage-only sections retired by the current content brief.  Remove their
       complete source sections rather than suppressing them with presentation CSS. */
    [journey, explore, tsec, subject, classroom, preparation, mentor].forEach(function (section) {
      if (section) drop(directSection(section) || section);
    });

    /* Remove the two sections explicitly retired by the brief. */
    var awards = document.getElementById('Awards-&-Accomplishments') || sectionFromHeading(/Trusted by Families Worldwide/i);
    if (awards) drop(directSection(awards) || awards);
    var faculty = sectionFromHeading(/Exceptional Educators|Specialist Areas/i);
    if (faculty) drop(faculty);
    $$('section').forEach(function (s) {
      if (s.parentElement === wrap && s.querySelector('.ar-faculty-card') && !s.querySelector('.ar-curriculum-grid')) drop(s);
    });

    /* ---------- Homepage subject pocket cards ---------- */
    if (curricula) {
      var sketches = {
        mathematics: '<svg viewBox="0 0 180 132" aria-hidden="true"><path d="M22 105 69 22l48 83M40 74h57M120 30v70M105 47h30M140 81c12 0 21 9 21 21"/><circle cx="69" cy="22" r="8"/><path d="m119 101 28-18"/></svg>',
        science: '<svg viewBox="0 0 180 132" aria-hidden="true"><circle cx="92" cy="64" r="13"/><ellipse cx="92" cy="64" rx="55" ry="22"/><ellipse cx="92" cy="64" rx="55" ry="22" transform="rotate(60 92 64)"/><ellipse cx="92" cy="64" rx="55" ry="22" transform="rotate(-60 92 64)"/><path d="M27 104h43M40 104V83l13-20 13 20v21"/><circle cx="136" cy="32" r="4"/></svg>',
        english: '<svg viewBox="0 0 180 132" aria-hidden="true"><path d="M25 35c23-9 42-7 64 8v58c-22-15-41-17-64-8zM155 35c-23-9-42-7-64 8v58c22-15 41-17 64-8zM89 43h3v58h-3"/><path d="m125 22 15 15-37 37-18 4 5-17z"/></svg>',
        technology: '<svg viewBox="0 0 180 132" aria-hidden="true"><rect x="25" y="28" width="104" height="69" rx="7"/><path d="M14 108h128M65 108l8-11h31l8 11M58 58l-13 9 13 9M96 76l13-9-13-9M80 82l10-30"/><path d="M144 35v38m-9-29h18m-18 19h18"/></svg>',
        economics: '<svg viewBox="0 0 180 132" aria-hidden="true"><path d="M26 108h132M34 96V72h19v24M70 96V48h19v48M106 96V62h19v34M142 96V34h19v62"/><path d="m31 54 31-19 24 13 27-27 37 10"/><path d="m143 23 8 8-11 4"/></svg>',
        business: '<svg viewBox="0 0 180 132" aria-hidden="true"><rect x="31" y="48" width="118" height="62" rx="8"/><path d="M70 48v-9c0-7 6-12 13-12h14c7 0 13 5 13 12v9M31 70h118M81 70v10h18V70M54 95h20M106 95h20"/><path d="m121 25 18 18M139 25v18h-18"/></svg>',
        language: '<svg viewBox="0 0 180 132" aria-hidden="true"><circle cx="88" cy="66" r="40"/><path d="M48 66h80M88 26c13 12 20 25 20 40s-7 28-20 40M88 26c-13 12-20 25-20 40s7 28 20 40M55 42c10 6 22 9 33 9s23-3 33-9M55 90c10-6 22-9 33-9s23 3 33 9"/><path d="M127 30h30v22h-14l-9 9v-9h-7z"/></svg>'
      };
      var subjects = [
        ['Mathematics', 'blue', 'mathematics', 'mathematics'], ['Science', 'green', 'science', 'science-subjects'], ['English', 'blue', 'english', 'english'],
        ['ICT & Computer Science', 'green', 'technology', 'technology-computing'], ['Economics', 'blue', 'economics', 'economics'], ['Business Studies', 'green', 'business', 'business'],
        ['Foreign Languages', 'blue', 'language', 'foreign-language-learning']
      ];
      if (!curricula.querySelector('.ar-subject-pocket-grid') || curricula.dataset.arSubjectPockets !== '1') {
        curricula.className = 'ar-home-sec ar-subject-pockets-section';
        curricula.dataset.arSubjectPockets = '1';
        curricula.innerHTML = '<div class="ar-subject-pocket-grid">' + subjects.map(function (subject, index) {
          var languages = subject[2] === 'language' ? '<div class="ar-language-labels"><span>Spanish</span><span>French</span></div>' : '';
          return '<a class="ar-subject-pocket ar-subject-pocket--' + subject[1] + ' ar-subject-pocket--' + subject[2] + '" href="/subjects/#' + subject[3] + '"><h2>' + esc(subject[0]) + '</h2><span class="ar-subject-pocket-number" aria-hidden="true">0' + (index + 1) + '</span>' + languages + '<div class="ar-subject-sketch">' + sketches[subject[2]] + '</div></a>';
        }).join('') + '</div>';
      }
    }

    /* Testimonials are kept on the dedicated Testimonial page, not the homepage. */
    if (tsec) {
      tsec.classList.add('ar-home-sec', 'ar-testimonial-sec', 'ar-testimonial-v2');
      tsec.dataset.arTestimonialV = '3';
      if (!tsec.querySelector('.ar-testimonial-main') || tsec.dataset.arMasterTestimonial !== '5') {
        tsec.dataset.arMasterTestimonial = '5';
        var quoteParagraphs = (D.testimonial.paragraphs || []).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
        var initials = (D.testimonial.author || '').split(/\s+/).map(function (w) { return w.charAt(0); }).join('').slice(0, 3).toUpperCase();
        tsec.innerHTML = '<div class="ar-testimonial-inner">' +
          '<div class="ar-testimonial-main"><div class="ar-testimonial-head">' +
          '<span class="ar-home-eyebrow">Parent testimonial</span><h2>What Parents Say</h2>' +
          '<p>One parent&rsquo;s experience of learning with AaRr Global Educare.</p></div>' +
          '<blockquote class="ar-parent-quote"><span class="ar-parent-quote-mark" aria-hidden="true">&ldquo;</span>' +
          '<div class="ar-parent-quote-body">' + quoteParagraphs + '</div>' +
          '<div class="ar-parent-attribution"><span class="ar-parent-avatar" aria-hidden="true">' + esc(initials) + '</span>' +
          '<span><strong>' + esc(D.testimonial.author) + '</strong><em>' + esc(D.testimonial.role) + '</em></span></div>' +
          '</blockquote></div>' +
          '<aside class="ar-testimonial-highlights"><span class="ar-testimonial-badge">In this parent&rsquo;s words</span>' +
          '<h3>What the feedback highlights</h3><ul>' +
          '<li>More focused and independent</li>' +
          '<li>Patient, encouraging teaching</li>' +
          '<li>Truly personalised one-to-one classes</li>' +
          '<li>Individual attention and consistent guidance</li>' +
          '</ul><p class="ar-testimonial-note">Approved parent feedback. No ratings or outcome claims have been added.</p></aside>' +
          '</div>';
      }
    }

    /* ---------- Journey: prominent heading and a connected four-step rail ---------- */
    if (journey) {
      journey.classList.add('ar-home-sec', 'ar-journey-section');
      journey.id = 'learning-journey';
      if (!journey.querySelector('.ar-journey-timeline') || journey.dataset.arMasterJourney !== '4') {
        journey.dataset.arMasterJourney = '4';
        var steps = [
          ['Understand your child\u2019s learning', 'We begin with a conversation about the student\u2019s curriculum, school timeline, strengths and the areas where support is needed.', ['Curriculum and school review', 'Goals and learning preferences'], 'blue'],
          ['Plan your child\u2019s learning', 'A personalised learning plan sets priorities, pace and session focus, with clear checkpoints for progress.', ['Subject and exam priorities', 'Session plan and resources'], 'azure'],
          ['Support your child\u2019s learning', 'Live one-to-one classes focus on conceptual understanding, guided practice and exam technique.', ['Interactive online sessions', 'Curriculum-aligned teaching'], 'teal'],
          ['Review your child\u2019s progress', 'Regular feedback and progress reviews keep parents informed and allow the learning plan to adapt.', ['Progress updates', 'Plan adjustments'], 'green']
        ];
        journey.innerHTML = '<div class="ar-journey-wrap"><div class="ar-journey-head">' +
          '<span class="ar-home-eyebrow">How it works</span>' +
          '<h2>Your Learning Journey with AaRr Global Educare</h2>' +
          '<p>A clear four-step process, from the first conversation to ongoing progress reviews.</p></div>' +
          '<div class="ar-journey-timeline">' + steps.map(function (s, i) {
            return '<article class="ar-journey-step-card ar-journey-step-card--' + s[3] + '">' +
              '<div class="ar-journey-step-top"><span class="ar-journey-step-num" aria-hidden="true">0' + (i + 1) + '</span>' +
              '<span class="ar-journey-step">Step ' + (i + 1) + '</span></div>' +
              '<h3>' + esc(s[0]) + '</h3><p>' + esc(s[1]) + '</p>' +
              '<ul>' + s[2].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></article>';
          }).join('') + '</div>' +
          '<div class="ar-journey-foot"><a class="ar-cta" href="/contact-us/">Book a complimentary consultation</a></div></div>';
      }
    }

    /* ---------- Retire the remaining empty/orphan wrappers and tidy the flow ---------- */
    if (subject) subject.classList.add('ar-home-sec', 'ar-subject-editorial');
    if (classroom) classroom.classList.add('ar-home-sec', 'ar-split-editorial');
    if (preparation) preparation.classList.add('ar-home-sec', 'ar-prep-editorial');
    if (mentor) mentor.classList.add('ar-home-sec', 'ar-mentor-section');
    if (explore) explore.classList.add('ar-home-sec', 'ar-subject-section');
    if (statsSection) statsSection.classList.add('ar-home-sec', 'ar-stats-section');
    if (learner) learner.classList.add('ar-home-sec', 'ar-learner-support');
    if (testimonials) testimonials.classList.add('ar-home-sec', 'ar-testimonial-outer');

    Array.prototype.slice.call(wrap.children).forEach(function (n) {
      if (n.tagName !== 'SECTION' || n.querySelector('img,video,iframe,a,button,ul,ol')) return;
      if (txt(n) || n.id) return;
      n.remove();
    });

    var sequence = [curricula, statsSection, learner];
    var cursor = curricula;
    if (cursor) {
      sequence.forEach(function (s) {
        if (!s || s === curricula || !s.parentElement) return;
        if (cursor.nextElementSibling !== s) wrap.insertBefore(s, cursor.nextSibling);
        cursor = s;
      });
    }
  }

  /* ---------------- homepage polish (residual mirror chrome) ---------------- */

  function polishHome() {
    if (location.pathname !== '/' && location.pathname !== '/index.html') return;

    var nodes = [];
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    while (walker.nextNode()) nodes.push(walker.currentNode);

    nodes.forEach(function (n) {
      var p = n.parentElement;
      if (!p) return;
      var tag = p.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA' || tag === 'NOSCRIPT') return;
      if (p.closest('.ar-header') || p.closest('.ar-footer')) return;
      if (customEl(p)) return;
      var t = (n.nodeValue || '').replace(/\s+/g, ' ').trim();
      if (!t) return;

      if (t === 'For Your Every Next') { n.nodeValue = 'Elite Learning.'; return; }
      if (t === 'Ambition') { n.nodeValue = 'Personal Attention.'; return; }
      if (t === 'Shaping Global' || t === 'Global Ambitions') { n.nodeValue = 'Global Access.'; return; }
      if (t === 'View Program' || t === 'View Programme') { n.nodeValue = 'Learn More'; return; }
      if (t === 'Apply Now') { n.nodeValue = 'Learn More'; return; }
      if (t === 'Request Callback') { n.nodeValue = 'Talk to Us'; return; }
      if (t === 'Certification') { n.nodeValue = 'Curriculum'; return; }
      if (t === 'Executive Options') { n.nodeValue = 'Flexible Timings'; return; }

      var fs = parseFloat(getComputedStyle(p).fontSize) || 14;
      var r = p.getBoundingClientRect();
      if (t === 'Elite Learning.' && r.top < 700 && fs > 28 && !p.closest('h1')) {
        var top = p;
        while (top.parentElement && !top.parentElement.querySelector('img,video') && txt(top.parentElement).length < 160) top = top.parentElement;
        top.style.display = 'none';
        return;
      }
      if (fs > 24 && r.top < 800 && /^(?:Skill|Opportunity|Promotion|Brand|Growth|Success|Future|Excellence|Ambition|Careers?|Confidence)$/.test(t) && !p.closest('h1') && !p.closest('.ar-header')) {
        var top2 = p;
        while (top2.parentElement && !top2.parentElement.querySelector('img,video') && txt(top2.parentElement).length < 160) top2 = top2.parentElement;
        top2.style.display = 'none';
        return;
      }

      var sec = p.closest('section') || p;
      var ctx = (sec.textContent || '').slice(0, 800);

      if (fs >= 18 && /^98%$/.test(t)) { n.nodeValue = D.facts.tutors; return; }
      if (fs >= 18 && /^1\+\s*Years?$/i.test(t)) { n.nodeValue = '1:1 Learning'; return; }
      if (fs >= 18 && /^1[–\-—]3\s*Years?$/i.test(t)) { n.nodeValue = '1:1 Learning'; return; }
      if (fs >= 18 && /^₹[\d.,]+\s*(?:L|Cr|K)?\+?$/i.test(t)) { n.nodeValue = D.facts.countries.length + ' Countries'; return; }
      if (t === '3' && /country|countries|placement|salary|hiring|experience|students/i.test(ctx)) {
        n.nodeValue = D.facts.grades; return;
      }
      if (t.length < 44) {
        if (/placement/i.test(t)) { n.nodeValue = 'Tutors'; return; }
        if (/salary|ctc|package|hike/i.test(t)) { n.nodeValue = 'One-to-One Learning'; return; }
        if (/hiring|partners|companies/i.test(t)) { n.nodeValue = D.facts.countries.length + ' Countries'; return; }
        if (/experience|years|duration/i.test(t) && !p.closest('#ow_ug_home_banner_2')) { n.nodeValue = 'Learning Format'; return; }
      }
    });

    var sq = $('input[type="search"]');
    if (sq) {
      var sform = sq.closest('form') || sq.parentElement;
      if (sform && txt(sform).length < 220) sform.style.display = 'none';
    }

    var CHIP_RE = /^(?:Marketing|Data Science & AI|Data Science and AI|Data Analytics|Business|Machine Learning|IIT|IIM|IIT JEE|IIT-JEE|Management|Digital Marketing|Data Science|Generative AI|MBA|Human Resource|Finance|Product Management|Explore|Trending|Popular|Agents in AI|Artificial Intelligence|STEM Courses|Cloud Computing|Cyber Security|DevOps|Full Stack|Web Development|Python|Java|SQL|Excel|Power BI|UI\/UX|Blockchain)$/;
    $$('a,button,li,span,div').forEach(function (n) {
      if (n.children.length) return;
      if (customEl(n)) return;
      var t = txt(n);
      var isChip = CHIP_RE.test(t) || (/agents|stem courses|artificial intelligence|data science/i.test(t) && t.length < 26);
      if (!t || t.length > 26 || !isChip) return;
      var r2 = n.getBoundingClientRect();
      if (r2.top > 1400 || r2.width === 0) return;
      if (n.closest('.ar-header') || n.closest('.ar-footer')) return;
      var target = n.closest('a,button,li') || n.parentElement;
      if (target) target.style.display = 'none';
      var strip = target && target.parentElement;
      for (var k2 = 0; k2 < 4 && strip && strip.parentElement; k2++) {
        var sr = strip.getBoundingClientRect();
        if (sr.height > 140) break;
        var kids = strip.querySelectorAll('a,button');
        if (kids.length > 2) break;
        strip = strip.parentElement;
      }
      if (strip && /chip|marque|scroll|ticker/i.test(String(strip.className))) strip.style.display = 'none';
    });

    $$('a').forEach(function (a) {
      var href = a.getAttribute('href') || '';
      if (!LEGACY_LINK.test(href)) return;
      if (a.closest('.ar-header') || a.closest('.ar-footer') || a.closest('.ar-drawer')) return;
      if (customEl(a)) return;
      var r3 = a.getBoundingClientRect();
      if (r3.width === 0 || r3.height === 0) return;
      if (txt(a).length < 42 || r3.top < 1700) a.style.display = 'none';
    });

    $$('h1,h2,h3,h4,h5,h6,p,span,div,strong,em,b,i').forEach(function (n) {
      if (n.children.length) return;
      if (customEl(n)) return;
      var t6 = txt(n);
      if (t6.length > 2 && t6.length < 160 && /university|MS\s?in\b|MSc\b|MBA\b|PG Program|Post Graduate|Doctorate/i.test(t6) && !n.closest('.ar-header') && !n.closest('.ar-footer')) {
        var tgt = n;
        for (var k = 0; k < 5 && tgt.parentElement; k++) {
          if (tgt.querySelector('img') || tgt.getBoundingClientRect().height > 180) break;
          tgt = tgt.parentElement;
        }
        if (tgt && tgt !== document.body) tgt.style.display = 'none';
      }
    });

    $$('h1,h2,h3,h4,h5,h6,p,span,div,strong,em,b,i').forEach(function (n) {
      if (n.children.length) return;
      if (customEl(n)) return;
      var t4 = txt(n);
      if (/^Study in United States/i.test(t4) && t4.length < 70) {
        var s4 = n.closest('section') || (n.parentElement && n.parentElement.parentElement);
        if (s4 && txt(s4).length < 900) s4.style.display = 'none';
      }
    });

    var heroImgs = $$('img').filter(function (im) {
      var r = im.getBoundingClientRect();
      return r.top < 900 && r.width > 280 && r.height > 120 &&
        !/ar-hero-fallback/.test(im.className) && !customEl(im) && !im.closest('.ar-hero-poster') && !im.closest('.ar-header') && !im.closest('.ar-footer');
    });
    heroImgs.forEach(function (im, i) {
      im.removeAttribute('srcset');
      im.removeAttribute('sizes');
      if (i === 0) {
        im.src = D.img.heroFallback;
        im.alt = 'AaRr Global Educare virtual classroom learning';
      } else {
        im.style.display = 'none';
      }
    });

    var bandHead = null;
    $$('h2,h3,h4').some(function (h) {
      if (txt(h) === 'EXPLORE OUR CURRICULUM' && txt(h).length < 40) { bandHead = h; return true; }
      return false;
    });
    if (bandHead) {
      var band = sectionOf(bandHead);
      if (band && (/Future-Ready|View Program|AI/i.test(txt(band)) || txt(band).length < 700)) band.style.display = 'none';
    }

    var mc = findHeading(/FREE MASTERCLASSES|free masterclass/i);
    if (mc) {
      var mcSec = sectionOf(mc);
      if (mcSec) mcSec.style.display = 'none';
    }

    function isGlobalSec(s) {
      var hh = s.querySelector('h1,h2');
      return hh && /Global Access, Wherever Your Child Learns/i.test(txt(hh));
    }
    var gsecs = $$('section').filter(isGlobalSec).filter(function (s) {
      var up = s.parentElement && s.parentElement.closest('section');
      return !(up && isGlobalSec(up));
    });
    gsecs.slice(1).forEach(function (s) { s.style.display = 'none'; });

    $$('h2,h3,p,div,span').forEach(function (n) {
      if (n.children.length) return;
      if (customEl(n)) return;
      var t = txt(n);
      if (t === 'Get Future-Ready with AI') {
        var s = sectionOf(n);
        if (s) s.style.display = 'none';
      }
    });

    fixTestimonials();
    bandGuard();
  }

  /* ---------------- testimonial + late-band hardening ---------------- */
  var LEGACY_AUTHORS = /^(?:Anish Sharma|Voruganti Aravind|Arun M|Utkarsh Kumra|Kirti Rao|Akash Raj|Abhinav Damle)$/i;
  var LEGACY_ROLE_RE = /consultant\s*@|vice president|performance analyst|mba\s*@|msc in management|masters in data analytics|block chain|@\s*(?:momentum|iu germany|university of birmingham|dundalk)/i;
  var LEGACY_QUOTE_RE = /course gave me|program(?:me)? changed my career|course helped me get a job|was a dream and|sending me to|brought me to germany|advance my career|postgraduation|helped me get a job quickly|major growth|career as an engineer|skills i needed/i;
  var CAREER_CLAIM_RE = /get a job quickly|\bhired\b|\bsalary\b|\bCTC\b|placement|package/i;

  function fixTestimonials() {
    if (location.pathname !== '/' && location.pathname !== '/index.html') return;
    var h = findHeading(/What Parents Say|Hear from our graduates|TESTIMONIAL/i);
    if (!h) return;
    var sec = sectionOf(h);
    if (!sec) return;
    if (sec.querySelector('.ar-testimonial-inner')) return;
    var paragraphs = (D.testimonial && D.testimonial.paragraphs) || [];
    if (!paragraphs.length) return;
    var pi = 0;
    $$('h1,h2,h3,h4,h5,h6,p,span,strong,em,b,i,div,blockquote', sec).forEach(function (n) {
      if (n.children.length || n.closest('.ar-header') || n.closest('.ar-footer') || n.closest('.ar-drawer')) return;
      var t = txt(n);
      if (!t) return;
      if (t.length < 48 && LEGACY_AUTHORS.test(t)) { n.textContent = D.testimonial.author; return; }
      if (t.length < 90 && LEGACY_ROLE_RE.test(t)) { n.textContent = D.testimonial.role; return; }
      if (t.length >= 48 && (LEGACY_QUOTE_RE.test(t) || CAREER_CLAIM_RE.test(t))) {
        n.textContent = paragraphs[pi % paragraphs.length];
        pi++;
      }
    });
    $$('iframe,video,[class*="play" i],[class*="video" i],div[class*="bg-black-zero"],button.absolute,[class*="poster" i],[class*="thumb" i],img[src*="ytimg"],img[src*="youtube"]', sec).forEach(function (n) {
      if (n.closest('.ar-header') || n.closest('.ar-footer')) return;
      var r = n.getBoundingClientRect();
      if (r.width < 120 || r.height < 120) return;
      n.style.setProperty('display', 'none', 'important');
    });
  }

  function bandGuard() {
    if (location.pathname !== '/' && location.pathname !== '/index.html') return;
    $$('h1,h2,h3,h4,h5').forEach(function (h) {
      if (!/upGrad|KnowledgeHut/i.test(txt(h))) return;
      var s = sectionOf(h);
      if (s && s !== document.body) s.style.setProperty('display', 'none', 'important');
    });
  }

  function brandHead() {
    if (location.pathname !== '/' && location.pathname !== '/index.html') return;
    var seo = D.seo['/'];
    if (document.title !== seo.title) document.title = seo.title;
    $$('meta[name="description"], meta[property="og:title"], meta[property="og:description"], meta[property="og:site_name"], meta[name="twitter:title"], meta[name="twitter:description"]').forEach(function (m) {
      var prop = m.getAttribute('property') || m.getAttribute('name');
      if (prop === 'og:title' || prop === 'twitter:title') m.setAttribute('content', seo.title);
      else if (prop === 'og:site_name') m.setAttribute('content', BRAND);
      else m.setAttribute('content', seo.description);
    });
    var canonical = $('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', SITE_ORIGIN + '/');
    var ogUrl = $('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', SITE_ORIGIN + '/');
  }

  function cleanCookies() {
    if (!document.cookie) return;
    document.cookie.split(';').forEach(function (part) {
      var name = part.split('=')[0].trim();
      if (!name) return;
      if (/^(cwr_|hp55v_|_ga|_gid|_gat|_fbp|_fbc|rudder|rl_|ajs_|amplitude|mp_|intercom|__hs|hubspot|clarity|_clck|_clsk|MUID|ANONCHK|CLID|SM|_uet)/i.test(name)) {
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=.' + location.hostname;
      }
    });
  }

  function hideLegacyChrome() {
    $$('body > div, body > aside').forEach(function (n) {
      if (!/ar-/.test(n.className || '')) return;
    });
  }

  function dropLegacyMeta() {
    $$('script[type="application/ld+json"]').forEach(function (s) {
      if (s.id !== 'ar-org-schema') s.parentNode.removeChild(s);
    });
    $$('meta[name="twitter:site"], meta[name="twitter:creator"]').forEach(function (m) {
      var c = m.getAttribute('content') || '';
      if (!c || /upgrad/i.test(c)) m.parentNode.removeChild(m);
    });
    $$('meta[property="og:image"], meta[name="twitter:image"]').forEach(function (m) {
      var c = m.getAttribute('content') || '';
      if (/ug-share-image/.test(c)) m.setAttribute('content', SITE_ORIGIN + '/__brand/aarr-logo.png');
    });
  }

  function injectSchema() {
    if (document.getElementById('ar-org-schema')) return;
    var s = document.createElement('script');
    s.type = 'application/ld+json';
    s.id = 'ar-org-schema';
    var org = {
      '@context': 'https://schema.org',
      '@type': 'EducationalOrganization',
      name: D.brand,
      legalName: D.legal,
      url: SITE_ORIGIN + '/',
      email: D.contact.email,
      telephone: D.contact.phone,
      foundingDate: D.founded,
      slogan: D.tagline,
      address: { '@type': 'PostalAddress', addressLocality: 'Kolkata', addressCountry: 'IN' },
      description: 'AaRr Global Educare is a women-led education initiative delivering personalised online one-to-one tutoring for Cambridge and IB curriculum to students in Grades 3-12.'
    };
    if (D.founders && D.founders.length) org.founder = D.founders.map(function (f) { return { '@type': 'Person', name: f.name }; });
    s.textContent = JSON.stringify(org);
    document.head.appendChild(s);
  }

  function ensureMainLandmark() {
    if (document.querySelector('main,[role="main"]')) return;
    var content = document.querySelector('body > div.overflow-x-clip > div.flex');
    if (content) content.setAttribute('role', 'main');
  }

  var revealIO = null;
  var revealSelectors = [
    '.ar-home-sec .ar-editorial-intro',
    '.ar-curriculum-editorial .ar-editorial-row',
    '.ar-subject-editorial .ar-editorial-row',
    '.ar-home-sec .ar-global-grid > *',
    '.ar-home-sec .ar-split-visual',
    '.ar-home-sec .ar-split-copy',
    '.ar-home-sec .ar-prep-intro',
    '.ar-home-sec .ar-prep-list > *',
    '.ar-home-sec .ar-mentor-copy',
    '.ar-home-sec .ar-mentor-panel',
    '.ar-home-sec .ar-testimonial-quote',
    '.ar-home-sec .ar-testimonial-side',
    '.ar-home-sec .ar-award',
    '.ar-home-sec .ar-support-card',
    '.ar-home-sec .ar-journey-step-card',
    '.ar-home-sec .ar-stats-grid > *',
    '.ar-curriculum-refined .ar-curriculum-card',
    '.ar-curriculum-refined .ar-curriculum-help',
    '.ar-personalised-support .ar-personalised-copy',
    '.ar-personalised-support .ar-personalised-panel',
    '.ar-journey-section .ar-journey-head',
    '.ar-journey-section .ar-journey-timeline > *',
    '.ar-testimonial-v2 .ar-testimonial-main',
    '.ar-testimonial-v2 .ar-testimonial-highlights',
    '.ar-page .ar-founders-head > *',
    '.ar-page .ar-founder-portrait',
    '.ar-page .ar-founder-identity',
    '.ar-page .ar-founder-bio',
    '.ar-page .ar-founder-note',
    '.ar-page .ar-mv-head',
    '.ar-page .ar-mv-block',
    '.ar-page .ar-contact-aside',
    '.ar-page .ar-wide-media',
    '.ar-page .ar-section .ar-card'
  ];

  function initMarquee() {
    if (location.pathname !== '/' && location.pathname !== '/index.html') return;
    var sec = $('[data-ar-marquee]');
    if (!sec || sec.dataset.arMarqueeReady === '1') return;
    var track = $('.ar-marquee-track', sec);
    var group = $('.ar-marquee-group', sec);
    var curricula = [
      ['Cambridge IGCSE', '/subjects/', 'cambridge'],
      ['Cambridge AS & A Level', '/subjects/', 'cambridge'],
      ['IB MYP', '/subjects/', 'ib'],
      ['IBDP', '/subjects/', 'ib'],
      ['Cambridge Primary & Lower Secondary', '/subjects/', 'cambridge']
    ];
    if (track && group) {
      var markup = curricula.map(function (item) {
        return '<a class="ar-marquee-item" href="' + item[1] + '" data-board="' + item[2] + '"><span>' + item[0] + '</span></a>';
      }).join('');
      group.innerHTML = markup;
      var duplicate = group.nextElementSibling;
      if (duplicate && duplicate.classList.contains('ar-marquee-group')) {
        duplicate.innerHTML = curricula.map(function (item) {
          return '<a class="ar-marquee-item" href="' + item[1] + '" data-board="' + item[2] + '"><span>' + item[0] + '</span></a>';
        }).join('');
      }
    }
    sec.dataset.arMarqueeReady = '1';
    var syncSpeed = function () {
      if (!track || !group) return;
      var width = group.offsetWidth;
      if (!width) return;
      var seconds = Math.min(50, Math.max(35, width / 68));
      track.style.animationDuration = seconds.toFixed(2) + 's';
    };
    var resizeTimer = null;
    syncSpeed();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncSpeed);
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(syncSpeed, 150);
    });
    var reveal = function () { sec.classList.add('is-revealed'); };
    if (reducedMotion() || !('IntersectionObserver' in window)) {
      reveal();
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          reveal();
          io.unobserve(entry.target);
        });
      }, { threshold: 0.18 });
      io.observe(sec);
    }
    var pauseTimer = null;
    var touchPause = function () {
      if (reducedMotion()) return;
      sec.classList.add('is-touch-paused');
      clearTimeout(pauseTimer);
      pauseTimer = setTimeout(function () { sec.classList.remove('is-touch-paused'); }, 6000);
    };
    sec.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse') touchPause();
    }, { passive: true });
    sec.addEventListener('touchstart', function () {
      if (!('PointerEvent' in window)) touchPause();
    }, { passive: true });
  }

  function isPopTarget(n) {
    if (n.matches('.ar-curriculum-editorial .ar-editorial-row, .ar-subject-editorial .ar-editorial-row')) return true;
    var page = location.pathname.replace(/index\.html$/, '').replace(/\/?$/, '/');
    if (page === '/curriculum-boards/') return n.matches('.ar-grid > .ar-card, .ar-band-list > .ar-card');
    if (page === '/subjects/') return n.matches('.ar-grid > .ar-card');
    return false;
  }

  function popDelay(n) {
    var group = n.matches('.ar-editorial-row') ? n.closest('.ar-editorial-list') : n.closest('.ar-grid, .ar-band-list');
    if (!group) return 0;
    var items = n.matches('.ar-editorial-row') ? $$('.ar-editorial-row', group) : $$(':scope > .ar-card', group);
    var index = items.indexOf(n);
    return (index < 0 ? 0 : index) * 80;
  }

  function initReveals() {
    if (!('IntersectionObserver' in window) || reducedMotion()) return;
    if (!revealIO) {
      revealIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          revealIO.unobserve(entry.target);
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    }
    var nodes = [];
    var seen = new Set();
    revealSelectors.forEach(function (sel) {
      $$(sel).forEach(function (n) {
        if (n.dataset.arReveal === '1' || seen.has(n)) return;
        seen.add(n);
        nodes.push(n);
      });
    });
    nodes.forEach(function (n, i) {
      var rect = n.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) return;
      var pop = isPopTarget(n);
      n.dataset.arReveal = '1';
      n.classList.add('ar-reveal');
      if (pop) {
        n.classList.add('ar-pop');
        n.classList.add('ar-pop-init');
        requestAnimationFrame(function () {
          requestAnimationFrame(function () { n.classList.remove('ar-pop-init'); });
        });
      }
      var delay = n.dataset.arDelay;
      if (delay == null || delay === '') delay = String(pop ? popDelay(n) : (i % 3) * 80);
      n.style.setProperty('--ar-delay', delay + 'ms');
      revealIO.observe(n);
    });
  }

  /* ---------------- V4 shared page refinement (October 2026) ---------------- */
  var V4_PAGE_KINDS = ['home', 'about', 'faculty', 'success', 'faqs', 'contact', 'curriculum-index', 'curriculum-detail', 'subjects-index', 'subject-detail', 'legal', 'other'];
  var V4_AMBIENT_KINDS = { about: 1, faculty: 1, success: 1, faqs: 1, contact: 1 };
  var V4_HERO_PHOTOS = {
    faculty: {
      src: '/__brand/img/faculty-one-to-one.webp',
      width: 1400,
      height: 970,
      alt: 'Illustrative image of an educator supporting a student one-to-one',
      caption: 'Illustrative image of one-to-one teaching - not a specific AaRr educator.'
    },
    success: {
      src: '/__brand/img/success-student.webp',
      width: 1200,
      height: 1800,
      alt: 'Illustrative image of a student studying with a book',
      caption: 'Illustrative image - not a specific AaRr student or an outcome claim.'
    },
    faqs: {
      src: '/__brand/img/faq-family-learning.webp',
      width: 1200,
      height: 1800,
      alt: 'Illustrative image of a parent and child learning together with a tablet',
      caption: 'Illustrative image of learning at home.'
    },
    'subjects-index': {
      src: '/__brand/img/detail-tutoring.webp',
      width: 1200,
      height: 800,
      alt: 'Illustrative image of a one-to-one tutoring session at home',
      caption: 'Illustrative image of personalised one-to-one support.'
    }
  };
  var V4_DETAIL_PHOTOS = {
    'curriculum-detail': {
      src: '/__brand/img/detail-teacher.webp',
      width: 1400,
      height: 970,
      alt: 'Illustrative image of a teacher explaining a concept in class',
      caption: 'Illustrative image of academic teaching.'
    },
    'subject-detail': {
      src: '/__brand/img/detail-tutoring.webp',
      width: 1200,
      height: 800,
      alt: 'Illustrative image of a one-to-one tutoring session at home',
      caption: 'Illustrative image of personalised support.'
    }
  };

  function v4Kind() {
    var p = location.pathname.replace(/\/index\.html$/, '/');
    if (!p) p = '/';
    if (p === '/') return 'home';
    if (p === '/about-us/') return 'about';
    if (p === '/faculty/') return 'faculty';
    if (p === '/testimonial/') return 'success';
    if (p === '/faqs/') return 'faqs';
    if (p === '/contact-us/') return 'contact';
    if (p === '/curriculum-boards/') return 'curriculum-index';
    if (/^\/curriculum\/[^/]+\/?$/.test(p)) return 'curriculum-detail';
    if (p === '/subjects/') return 'subjects-index';
    if (/^\/subjects\/[^/]+\/?$/.test(p)) return 'subject-detail';
    if (p === '/privacy-policy/' || p === '/terms-and-conditions/' || p === '/cancellation-refund-policy/' || p === '/privacy/' || p === '/terms/') return 'legal';
    return 'other';
  }

  function v4Image(cfg) {
    var img = new Image();
    img.src = cfg.src;
    img.alt = cfg.alt || '';
    img.width = cfg.width || 0;
    img.height = cfg.height || 0;
    img.loading = cfg.eager ? 'eager' : 'lazy';
    img.decoding = 'async';
    if (cfg.eager) img.setAttribute('fetchpriority', 'high');
    return img;
  }

  function v4Figure(cfg) {
    var fig = el('figure', 'ar-hero-media ar-v4-hero-media');
    fig.appendChild(v4Image(cfg));
    if (cfg.caption) fig.appendChild(el('figcaption', null, cfg.caption));
    return fig;
  }

  function v4Ambient() {
    document.body.classList.add('ar-v4-ambient-page');
    if (document.querySelector('.ar-v4-ambient')) return;
    var amb = el('div', 'ar-v4-ambient');
    amb.setAttribute('aria-hidden', 'true');
    ['blue', 'green', 'mint'].forEach(function (tone) {
      var orb = el('span', 'ar-v4-orb ar-v4-orb--' + tone);
      amb.appendChild(orb);
    });
    document.body.insertBefore(amb, document.body.firstChild);
  }

  function v4RemoveAmbient() {
    document.body.classList.remove('ar-v4-ambient-page');
    var amb = document.querySelector('.ar-v4-ambient');
    if (amb) amb.remove();
  }

  function v4HeroSplit(kind) {
    var cfg = V4_HERO_PHOTOS[kind];
    if (!cfg) return;
    var hero = document.querySelector('main > .ar-hero') || document.querySelector('main .ar-hero');
    if (!hero) return;
    var wrap = hero.querySelector('.ar-wrap');
    if (!wrap) return;
    var split = wrap.querySelector('.ar-hero-split');
    if (!split) {
      split = el('div', 'ar-hero-split ar-v4-hero-split');
      var copy = el('div', 'ar-hero-copy');
      while (wrap.firstChild) copy.appendChild(wrap.firstChild);
      split.appendChild(copy);
      wrap.appendChild(split);
    }
    if (!split.querySelector('.ar-hero-media')) split.appendChild(v4Figure(cfg));
  }

  function v4About() {
    var heroImg = document.querySelector('.ar-v4-about .ar-hero-media img');
    if (heroImg) {
      var picture = heroImg.closest('picture');
      if (picture) $$('source', picture).forEach(function (s) { s.remove(); });
      heroImg.src = '/__brand/img/about-parent-reading.webp';
      heroImg.alt = 'A parent and child reading together at home';
      heroImg.width = 1200;
      heroImg.height = 1800;
      heroImg.loading = 'eager';
      heroImg.decoding = 'async';
      heroImg.setAttribute('fetchpriority', 'high');
      var cap = heroImg.parentElement.querySelector('figcaption');
      if (cap) cap.textContent = 'An illustrative parent-child reading moment at home.';
    }

    var panel = document.querySelector('.ar-v4-about .ar-about-panel');
    if (panel && !panel.querySelector('.ar-v4-wheel')) {
      var fig = el('figure', 'ar-v4-wheel');
      fig.appendChild(v4Image({
        src: '/__brand/img/aarr-logo-card.jpg',
        width: 640,
        height: 851,
        alt: 'AaRr Global Educare Wheel of Relationships brand mark'
      }));
      var h2 = panel.querySelector('h2');
      if (h2 && h2.nextSibling) panel.insertBefore(fig, h2.nextSibling);
      else panel.insertBefore(fig, panel.firstChild);
    }

    $$('.ar-founder-row').forEach(function (row, index) {
      var bio = row.querySelector('.ar-founder-bio');
      if (!bio || row.querySelector('.ar-founder-toggle')) return;
      var id = 'ar-founder-bio-' + (index + 1);
      bio.id = id;
      var toggle = el('button', 'ar-founder-toggle', 'Read more...');
      toggle.type = 'button';
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-controls', id);
      toggle.addEventListener('click', function () {
        var expanded = row.classList.toggle('is-bio-expanded');
        toggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
        toggle.textContent = expanded ? 'Read less' : 'Read more...';
        v4FounderPreviewHeights();
      });
      bio.insertAdjacentElement('afterend', toggle);
    });
    v4FounderPreviewHeights();
    if (!window.__arFounderPreviewBound) {
      window.__arFounderPreviewBound = true;
      var refreshPreview = function () {
        clearTimeout(window.__arFounderPreviewTimer);
        window.__arFounderPreviewTimer = setTimeout(v4FounderPreviewHeights, 120);
      };
      window.addEventListener('resize', refreshPreview);
      window.addEventListener('load', refreshPreview);
    }
  }

  function v4FounderPreviewHeights() {
    $$('.ar-founder-row').forEach(function (row) {
      var bio = row.querySelector('.ar-founder-bio');
      if (!bio) return;
      if (row.classList.contains('is-bio-expanded')) {
        bio.style.maxHeight = 'none';
        return;
      }
      var first = bio.querySelector('p');
      if (!first) {
        bio.style.maxHeight = '';
        return;
      }
      var style = window.getComputedStyle(first);
      var line = parseFloat(style.lineHeight);
      var margin = parseFloat(style.marginBottom) || 0;
      var firstHeight = first.getBoundingClientRect().height;
      if (!isFinite(line) || line <= 0) {
        bio.style.maxHeight = '';
        return;
      }
      var fiveLines = line * 5;
      /* Add the paragraph gap only when the fifth line sits in the next paragraph. */
      bio.style.maxHeight = (firstHeight >= fiveLines - 1 ? fiveLines : fiveLines + margin) + 'px';
    });
  }

  function v4DetailPhoto(kind) {
    var cfg = V4_DETAIL_PHOTOS[kind];
    if (!cfg) return;
    var aside = document.querySelector('.ar-detail-aside');
    if (!aside || aside.querySelector('.ar-v4-aside-photo')) return;
    var fig = v4Figure(cfg);
    fig.className = 'ar-v4-aside-photo';
    var glance = aside.querySelector('.ar-detail-glance');
    if (glance) glance.parentNode.insertBefore(fig, glance.nextSibling);
    else aside.appendChild(fig);
  }

  function v4BrandLogo() {
    var logo = el('a', 'ar-logo');
    logo.href = '/';
    logo.setAttribute('aria-label', BRAND + ' - Home');
    logo.setAttribute('title', BRAND + ' - Wheel of Relationships');
    var img = new Image();
    img.src = D.img.logo;
    img.alt = BRAND + ' - Wheel of Relationships logo';
    img.width = 320;
    img.height = 340;
    logo.appendChild(img);
    return logo;
  }

  function v4BuildFooter() {
    var FO = D.footer || {};
    var f = el('footer', 'ar-footer ar-footer-v4');
    f.setAttribute('data-canonical', '1');
    f.setAttribute('data-ar-v4', '1');
    var wrap = el('div', 'ar-wrap ar-footer-v4-inner');
    var grid = el('div', 'ar-footer-v4-grid');

    var brand = el('div', 'ar-footer-v4-brand');
    brand.appendChild(v4BrandLogo());
    brand.appendChild(el('p', 'ar-footer-v4-name', BRAND));
    var footerTagline = el('div', 'ar-footer-v4-brand-tagline');
    footerTagline.innerHTML = '<p>Wheel of Relationships</p>' +
      '<span>Connecting Expert Certified Educators</span>' +
      '<span>Personalised 1:1 Online Tuitions</span>' +
      '<span>Unlocking Every Possibility</span>' +
      '<span>For Every IGCSE &amp; IB Learner</span>';
    brand.appendChild(footerTagline);

    var nav = el('nav', 'ar-footer-v4-nav');
    nav.setAttribute('aria-label', 'Footer navigation');
    nav.appendChild(el('h3', 'ar-footer-v4-head', 'Explore'));
    var ul = el('ul', 'ar-footer-v4-links');
    var quick = (FO.quick && FO.quick.length ? FO.quick : [
      ['Home', '/'], ['About Us', '/about-us/'], ['Curriculum & Boards', '/curriculum-boards/'],
      ['Subjects', '/subjects/'], ['Our Faculty', '/faculty/'], ['Testimonial', '/testimonial/'],
      ['FAQs', '/faqs/'], ['Contact Us', '/contact-us/']
    ]);
    quick.forEach(function (l) {
      var li = el('li');
      var a = el('a', null, l[0]);
      a.href = l[1];
      li.appendChild(a);
      ul.appendChild(li);
    });
    nav.appendChild(ul);

    var contact = el('div', 'ar-footer-v4-contact');
    contact.appendChild(el('h3', 'ar-footer-v4-head', 'Contact'));
    contact.appendChild(el('span', 'ar-footer-v4-label', 'Call Us'));
    var phone = el('a', 'ar-footer-v4-phone', D.contact.phoneDisplay);
    phone.href = 'tel:' + D.contact.phone;
    contact.appendChild(phone);
    var wa = el('a', 'ar-footer-v4-wa', 'WhatsApp Us');
    wa.href = D.contact.whatsapp;
    wa.target = '_blank';
    wa.rel = 'noopener';
    contact.appendChild(wa);
    if (D.contact.email) {
      var email = el('a', 'ar-footer-v4-email', D.contact.email);
      email.href = 'mailto:' + D.contact.email;
      contact.appendChild(email);
    }
    contact.appendChild(el('p', 'ar-footer-v4-city', D.city || ''));

    grid.appendChild(brand);
    grid.appendChild(nav);
    grid.appendChild(contact);
    wrap.appendChild(grid);

    var bottom = el('div', 'ar-footer-v4-bottom');
    var copy = el('p', 'ar-footer-v4-copy');
    copy.appendChild(document.createTextNode('© '));
    copy.appendChild(el('span', 'ar-footer-year', String(new Date().getFullYear())));
    copy.appendChild(document.createTextNode(' ' + (D.legal || BRAND) + '. All rights reserved.'));
    bottom.appendChild(copy);
    /* Legal links sit in the bottom row, to the right of the copyright. */
    var legal = el('p', 'ar-footer-v4-legal');
    var legalLinks = FO.legal && FO.legal.length ? FO.legal : [
      ['Privacy Policy', '/privacy-policy/'],
      ['Terms & Conditions', '/terms-and-conditions/'],
      ['Cancellation & Refund Policy', '/cancellation-refund-policy/']
    ];
    legalLinks.forEach(function (l, i) {
      if (i) legal.appendChild(document.createTextNode(' · '));
      // Real internal links to the dedicated legal pages.
      var a = el('a', null, l[0]);
      a.href = l[1];
      legal.appendChild(a);
    });
    bottom.appendChild(legal);
    wrap.appendChild(bottom);
    f.appendChild(wrap);
    return f;
  }

  function v4EnsureFooter() {
    var current = document.querySelector('footer.ar-footer');
    if (current && current.getAttribute('data-ar-v4') === '1') {
      updateFooterYear();
      return current;
    }
    var next = v4BuildFooter();
    if (current && current.parentNode) current.parentNode.replaceChild(next, current);
    else document.body.appendChild(next);
    updateFooterYear();
    return next;
  }

  function v4LogoMeta() {
    var alt = BRAND + ' - Wheel of Relationships logo';
    $$('.ar-header .ar-logo img, .ar-footer .ar-logo img, .ar-drawer .ar-drawer-head img').forEach(function (img) {
      img.alt = alt;
    });
    $$('.ar-header .ar-logo, .ar-footer .ar-logo').forEach(function (a) {
      a.setAttribute('title', BRAND + ' - Wheel of Relationships');
    });
  }

  /* ---------------- testimonial Read more modal ---------------- */
  function v4StoryModal() {
    var modal = document.getElementById('ar-story-modal');
    if (!modal) return;
    var body = document.getElementById('ar-story-modal-body');
    var title = document.getElementById('ar-story-modal-title');
    var panel = $('.ar-story-modal-panel', modal);
    var lastFocus = null;
    var scrollLock = 0;

    function focusables() {
      return $$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', panel)
        .filter(function (n) { return n.offsetParent !== null || n === document.activeElement; });
    }

    function open(id, trigger) {
      var source = document.getElementById(id);
      if (!source || !body) return;
      body.innerHTML = source.innerHTML;
      var card = trigger && trigger.closest('.ar-story-card');
      var heading = card ? $('h3', card) : null;
      if (title && heading) title.textContent = heading.textContent.trim();
      lastFocus = trigger || document.activeElement;
      modal.hidden = false;
      modal.classList.add('is-open');
      // Lock background scroll without shifting the page.
      scrollLock = window.scrollY;
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.top = '-' + scrollLock + 'px';
      document.body.style.width = '100%';
      var f = focusables();
      if (f.length) f[0].focus();
      else if (panel) panel.focus();
    }

    function close() {
      if (modal.hidden) return;
      modal.hidden = true;
      modal.classList.remove('is-open');
      body.innerHTML = '';
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      window.scrollTo(0, scrollLock);
      if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
    }

    $$('[data-ar-story-modal]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        open(btn.getAttribute('data-ar-story-modal'), btn);
      });
    });

    $$('[data-ar-story-close]', modal).forEach(function (n) {
      n.addEventListener('click', close);
    });

    document.addEventListener('keydown', function (e) {
      if (modal.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key !== 'Tab') return;
      var f = focusables();
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    });
  }

  function v4HeaderScroll() {
    if (v4HeaderScroll.bound) return;
    v4HeaderScroll.bound = true;
    function update() {
      document.documentElement.classList.toggle('ar-v4-scrolled', window.scrollY > 14);
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  function v4ConsultationCtas() {
    $$('a.ar-cta, button.ar-cta').forEach(function (cta) {
      if (/^Book a Complimentary Consultation$/i.test(txt(cta))) cta.classList.add('ar-consultation-cta');
      if (/^Explore Our Programs?$/i.test(txt(cta))) cta.classList.add('ar-program-cta');
    });
  }

  function v4PruneRetiredCurriculumNavigation() {
    $$('.ar-header .ar-nav-link[href^="/curriculum-boards/"]').forEach(function (link) {
      var item = link.closest('li');
      if (item) item.remove();
    });
  }

  function v4SubjectsIndex() {
    var grid = document.querySelector('.ar-v4-subjects-index [data-ar-subject-pockets]');
    if (!grid) return;
    document.body.classList.add('ar-subjects-catalog');
    if (grid.dataset.arSubjectPockets !== '1') {
      grid.innerHTML = subjectPocketMarkup();
      grid.dataset.arSubjectPockets = '1';
    }
  }

  function aarrApproachParagraphMarkup() {
    return '<p class="ar-about-paragraph">We leverage purposeful digital technology to connect learners with <strong>certified and experienced educators</strong> for personalised <strong>1:1 online tutoring</strong>. We offer academic support across <strong>Cambridge IGCSE, AS and A Levels and, IBDP</strong>. Every <strong>learning experience is thoughtfully structured</strong> around the student’s curriculum, <strong>academic requirements</strong> and <strong>individual learning pace</strong>, ensuring focused, high-quality and curriculum-aligned instruction.</p>';
  }

  function aarrIntroductionParagraphsMarkup() {
    return '<h3 class="ar-about-subhead">OUR STORY</h3>' +
      '<p class="ar-about-paragraph">AaRr Global Educare is a premier, women-led online education platform founded by parents who understand first-hand the milestones, aspirations and thoughtful decisions involved in securing quality education opportunities for their children. What began as a passion project during the pandemic, with the simple aim of keeping children engaged and on track with their academic curriculum, gradually evolved into a fulfilling endeavour to make quality education more accessible through meaningful learning experiences.</p>' +
      '<h3 class="ar-about-subhead">APPROACH</h3>' +
      aarrApproachParagraphMarkup();
  }

  function aarrIntroductionMarkup(headingTag) {
    var introHeading = headingTag === 'h1' ? 'h1' : 'h2';
    return '<div class="ar-home-about-wrap"><div class="ar-home-about-copy">' +
      '<' + introHeading + '><span class="ar-home-about-blue">AaRr</span> <span class="ar-home-about-green">Global</span> <span class="ar-home-about-blue">Educare</span></' + introHeading + '>' +
      aarrIntroductionParagraphsMarkup() +
      '</div></div>';
  }

  function aarrHomeIntroductionMarkup() {
    return '<div class="ar-home-about-wrap"><div class="ar-home-about-copy">' +
      '<h2><span class="ar-home-about-blue">AaRr</span> <span class="ar-home-about-green">Global</span> <span class="ar-home-about-blue">Educare</span></h2>' +
      aarrIntroductionParagraphsMarkup() +
      '</div></div>';
  }

  function v4HomeAboutIntroduction() {
    var hero = document.getElementById('ow_ug_home_banner_2');
    if (!hero || document.querySelector('.ar-home-about-introduction')) return;
    var section = el('section', 'ar-introduction ar-home-about-introduction');
    section.setAttribute('aria-label', 'About AaRr Global Educare');
    section.innerHTML = aarrHomeIntroductionMarkup();
    hero.insertAdjacentElement('afterend', section);
  }

  function v4AboutIntroduction() {
    var story = document.querySelector('.ar-about-story');
    // The legacy story strip has been removed from the About page, so anchor the
    // introduction to the Founders section when it is not present.
    var anchor = story || document.querySelector('.ar-founders-section');
    if (!anchor || document.querySelector('.ar-about-introduction')) return;
    var section = el('section', 'ar-introduction ar-about-introduction');
    section.setAttribute('aria-label', 'About AaRr Global Educare');
    section.innerHTML = aarrIntroductionMarkup('h1');
    anchor.insertAdjacentElement('beforebegin', section);
    if (story) {
      // Kept for pages that still carry the legacy strip outside About Us.
      story.classList.add('ar-about-story--body');
      story.removeAttribute('aria-labelledby');
    }
  }

  function v4PageHeading() {
    var kind = v4Kind();
    var heading = null;
    if (kind === 'about') heading = document.querySelector('.ar-about-introduction h1');
    else if (kind === 'subjects-index') heading = document.querySelector('.ar-subjects-heading-wrap > h1');
    else if (kind === 'faculty') heading = document.querySelector('.ar-faculty-showcase > .ar-wrap > h1');
    else if (kind === 'success') heading = document.querySelector('.ar-story-head h2');
    else if (kind === 'faqs') heading = document.querySelector('.ar-faq-page-title');
    else if (kind === 'contact' || kind === 'legal') heading = document.querySelector('main .ar-hero h1');
    else if (kind === 'curriculum-detail' || kind === 'subject-detail') heading = document.querySelector('.ar-detail-hero h1');
    else if (kind !== 'home') heading = document.querySelector('main h1');
    if (heading) heading.classList.add('ar-page-heading');
  }

  function v4FacultyNumbers() {
    $$('.ar-v4-faculty .ar-faculty-card').forEach(function (card, index) {
      if (card.querySelector('.ar-faculty-number')) return;
      var number = el('span', 'ar-faculty-number', '0' + (index + 1));
      number.setAttribute('aria-hidden', 'true');
      card.insertBefore(number, card.firstChild);
    });
  }

  /* Geographical reach: the homepage Our Reach block is the single source of
     truth. Shared via D.reach so the FAQ and any other statement stay aligned. */
  function reachRegions() {
    return (D.reach && D.reach.regions) || ['Pan India', 'The Americas', 'East and Southeast Asia', 'GCC Countries', 'and more'];
  }
  function syncReachInfo() {
    var answer = 'We support students across ' + reachRegions().join(', ') + '.';
    $$('details').forEach(function (d) {
      var summary = d.querySelector('summary');
      if (!summary || !/^Which regions do (you|we) teach\??$/i.test(txt(summary).trim())) return;
      var a = d.querySelector('.ar-a');
      if (a) a.textContent = answer;
    });
    $$('.ar-stat--reach').forEach(function (stat) {
      var heading = stat.querySelector('strong');
      if (!heading || !/^OUR REACH$/i.test(txt(heading).trim())) return;
      var items = stat.querySelectorAll('small');
      reachRegions().forEach(function (region, i) {
        if (items[i]) items[i].textContent = region;
        else stat.appendChild(el('small', null, region));
      });
    });
  }

  function v4Run() {
    var kind = v4Kind();
    var route = location.pathname.replace(/\/index\.html$/, '/');
    V4_PAGE_KINDS.forEach(function (k) { document.body.classList.remove('ar-v4-' + k); });
    document.body.classList.add('ar-v4-' + kind);
    document.body.classList.toggle('ar-bg-primary-curriculum', route === '/curriculum/cambridge-primary/');
    document.body.classList.toggle('ar-bg-advanced-curriculum', /^\/curriculum\/(?:cambridge-igcse|cambridge-as-a-levels|ib-myp|ibdp|ibdp-sl-hl)\/$/.test(route));
    document.body.classList.toggle('ar-bg-mathematics', route === '/subjects/mathematics/');

    if (V4_AMBIENT_KINDS[kind]) v4Ambient();
    else v4RemoveAmbient();

    if (kind === 'about') { v4About(); v4AboutIntroduction(); }
    if (kind === 'home') v4HomeAboutIntroduction();
    if (kind === 'subjects-index') v4SubjectsIndex();
    if (kind === 'faculty') v4FacultyNumbers();
    if (V4_HERO_PHOTOS[kind] && kind !== 'about') v4HeroSplit(kind);
    if (V4_DETAIL_PHOTOS[kind]) v4DetailPhoto(kind);
    v4PageHeading();

    v4EnsureFooter();
    v4LogoMeta();
    v4StoryModal();
    v4PruneRetiredCurriculumNavigation();
    v4HeaderScroll();
    v4ConsultationCtas();
  }

  /* ---------------- boot ---------------- */
  function apply() {
    window.__arBrandRan = true;
    try {
      var canonical = $('.ar-header[data-canonical]');
      if (!canonical) {
        document.body.classList.add('ar-mirror');
        var header = buildHeader();
        document.body.insertBefore(header, document.body.firstChild);
      }
      normalizeSubjectNavigation();
      wireDropdowns(document);
      wireBurger();
      ensureMainLandmark();
      updateFooterYear();
      cleanLinks();
      fixAlts();
      scrubText(document.body);
      fixSearch();
      heroTweaks();
      migrateSections();
      polishHome();
      homeRepair();
      v4Run();
      syncReachInfo();
      initMarquee();
      initReveals();
      brandHead();
      injectSchema();
      dropLegacyMeta();
      cleanCookies();
      hideBrokenImages();
      document.body.classList.add('ar-branded');
    } catch (e) { /* keep quiet */ }
  }

  function isReactApp() {
    return !!document.querySelector('script[src*="/_next/"], script[src*="/_nuxt/"], script[src*="/_ww3-next/"]');
  }

  var applyTimer = null, applyBudget = 0;
  function scheduleApply(delay) {
    if (applyBudget++ > 60) return;
    clearTimeout(applyTimer);
    applyTimer = setTimeout(apply, delay || 300);
  }

  function start() {
    if (!isReactApp()) { apply(); return; }
    apply();
    setTimeout(apply, 1500);
    setTimeout(apply, 4000);
    window.addEventListener('load', function () { setTimeout(apply, 1200); });
    setTimeout(apply, 9000);
    setTimeout(apply, 14000);
    setTimeout(apply, 20000);
    setTimeout(apply, 30000);
    setTimeout(apply, 45000);
    setTimeout(apply, 60000);
    setTimeout(apply, 90000);
    if ('MutationObserver' in window && document.body) {
      var mo = new MutationObserver(function () { scheduleApply(400); });
      mo.observe(document.body, { childList: true, subtree: true, characterData: true });
      setTimeout(function () { mo.disconnect(); }, 120000);
    }
    var lateFix = setInterval(function () {
      try { heroCopy(); } catch (e) {}
      try { fixTestimonials(); } catch (e) {}
      try { bandGuard(); } catch (e) {}
      try { homeRepair(); } catch (e) {}
      try { v4Run(); } catch (e) {}
      try { initReveals(); } catch (e) {}
      try { brandHead(); } catch (e) {}
      try { dropLegacyMeta(); } catch (e) {}
      try { cleanCookies(); } catch (e) {}
    }, 3000);
    setTimeout(function () { clearInterval(lateFix); }, 180000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();

