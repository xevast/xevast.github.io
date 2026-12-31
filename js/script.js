/* XEVAST - site interactions (vanilla JavaScript, no dependencies) */
;(function () {
  'use strict'

  /* ---------------------------------------------------------------
   * CONFIG
   * Optional: paste a Formspree / Web3Forms endpoint URL here to receive
   * contact form submissions by email. When empty, the form opens the
   * visitor's email app with the message pre-filled (mailto fallback).
   * ------------------------------------------------------------- */
  var FORM_ENDPOINT = ''

  var SITE = {
    email: 'contactxevast@gmail.com',
    whatsapp: 'https://wa.me/918340161172',
    book: 'https://wa.me/918340161172?text=Hi%20Xevast%2C%20I%20want%20to%20book%20a%20free%20consultation.',
  }

  var PILLARS = [
    { n: '01', title: 'XEVAST Service', short: 'Service', tags: ['Web Development', 'Mobile Apps', 'Cybersecurity', 'Cloud', 'AI', 'IT Support', 'System Design'], text: 'IT and digital services for clients: websites, apps, cloud, security and support from one partner.', href: 'https://xevast.github.io/services.html' },
    { n: '02', title: 'XEVAST Product Development', short: 'Products', tags: ['HRMS', 'Business OS', 'Cyber Defence', 'Education OS', 'Identity'], text: 'Our own independent software products for businesses, institutions and individuals.', href: '#products' },
    { n: '03', title: 'XEVAST Technology Development', short: 'Technology', tags: ['Indian Cloud', 'Indian AI', 'Enterprise', 'Cyber Infra', 'Productivity', 'Dev Tools'], text: 'Development of core technology: the cloud, AI and security layers of an Indian stack.', href: '#roadmap' },
    { n: '04', title: 'XEVAST R&D', short: 'R&D', tags: ['Explore', 'Prototype', 'Apply'], text: 'Research on new solutions, from early exploration to working prototypes.', href: '#contact' },
    { n: '05', title: 'Client R&D', short: 'Client R&D', tags: ['Understand', 'Research', 'Customize'], text: "Research and custom solutions shaped around each client's specific needs.", href: '#contact' },
    { n: '06', title: 'XEVAST Innovation Lab', short: 'Innovation Lab', tags: ['Identify', 'Build', 'Launch', 'Grow'], text: 'Turning new ideas into new software solutions, fast.', href: '#contact' },
    { n: '07', title: 'XEVAST Academy', short: 'Academy', tags: ['Courses', 'Internship', 'Skills', 'Training', 'Verify Certificate'], text: 'Practical, project-based learning in security, web, cloud, AI, design and marketing.', href: 'https://xevast.github.io/academy/index.html' },
  ]

  var PRODUCTS = [
    ['XEVAST HRMS', 'Manage employees, attendance, leave and payroll in one place.'],
    ['XEVAST Business OS', 'Run day-to-day operations: sales, billing, inventory and reporting.'],
    ['XEVAST Cyber Defence', 'Protect organizations against digital threats.'],
    ['XEVAST Education OS', 'Manage students, courses, attendance and learning for schools and institutions.'],
    ['XEVAST Identity', 'Secure identity and access: verify users and control access to systems.'],
  ]

  var ROADMAP = [
    ['Indian Cloud Infrastructure', 'Cloud built in India to host the applications and data of Indian businesses and institutions.'],
    ['Indian AI Infrastructure', 'The foundation to build and run AI in India, reducing dependence on foreign AI platforms.'],
    ['Cybersecurity Infrastructure', 'A security foundation that protects networks, data and digital identities at scale.'],
    ['Enterprise Software', 'Software designed for the complex, large-scale operations of organizations.'],
    ['Productivity Software', 'Tools that help individuals and teams work faster and more efficiently.'],
    ['Developer Ecosystem', 'Tools and resources that let developers build on XEVAST technology.'],
  ]

  var BLOG = [
    ['5 website security basics for small businesses', 'Simple habits that block most common attacks.', 'https://xevast.github.io/blog-website-security-basics.html'],
    ['How to plan a website budget', 'What drives the price, and how to avoid surprises.', 'https://xevast.github.io/blog-plan-website-budget.html'],
    ['What is VAPT and when do you need it?', 'A plain-language guide to security testing.', 'https://xevast.github.io/blog-what-is-vapt.html'],
  ]

  var NAV = [
    ['Pillars', '#pillars'], ['Products', '#products'], ['About', '#about'], ['Process', '#process'],
    ['Pricing', '#pricing'], ['Founder', '#founder'], ['FAQ', '#faq'], ['Contact', '#contact'],
  ]

  var PLANS = { landing: { name: 'Landing Page', price: 5000 }, business: { name: 'Business Website', price: 15000 }, custom: { name: 'E-Commerce / Custom', price: 30000 } }

  var ADDONS = [
    { id: 'pages', label: 'Extra page', price: 1500, unit: true },
    { id: 'logo', label: 'Logo & brand kit', price: 3000 },
    { id: 'seo', label: 'Advanced SEO setup', price: 4000 },
    { id: 'copy', label: 'Content writing', price: 2500 },
    { id: 'vapt', label: 'Security audit (VAPT lite)', price: 8000 },
    { id: 'care', label: '3 months maintenance', price: 4500 },
  ]

  var ICON = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    moon: '<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>',
    play: '<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/>',
    pause: '<rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/>',
    enter: '<path d="M20 4v7a4 4 0 0 1-4 4H4"/><path d="m9 10-5 5 5 5"/>',
    hash: '<line x1="4" x2="20" y1="9" y2="9"/><line x1="4" x2="20" y1="15" y2="15"/><line x1="10" x2="8" y1="3" y2="21"/><line x1="16" x2="14" y1="3" y2="21"/>',
    external: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    search: '<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',
    cookie: '<path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"/><path d="M8.5 8.5v.01"/><path d="M16 15.5v.01"/><path d="M12 12v.01"/><path d="M11 17v.01"/><path d="M7 14v.01"/>',
    loader: '<path d="M21 12a9 9 0 1 1-6.219-8.56"/>',
    send: '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
    check: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  }

  /* ---------------- helpers ---------------- */
  var $ = function (sel, root) { return (root || document).querySelector(sel) }
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)) }
  var html = document.documentElement

  function svg(name, cls) {
    return '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="' + (cls || 'size-4') + '" aria-hidden="true">' + ICON[name] + '</svg>'
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] })
  }
  function swap(el, on, onCls, offCls) {
    if (!el) return
    var add = (on ? onCls : offCls).split(' ')
    var remove = (on ? offCls : onCls).split(' ')
    remove.forEach(function (c) { c && el.classList.remove(c) })
    add.forEach(function (c) { c && el.classList.add(c) })
  }
  function formatINR(n) { return '\u20B9' + Number(n).toLocaleString('en-IN') }
  function isExternal(href) { return href.indexOf('http') === 0 }
  function store(key, value) {
    try { if (value === undefined) return localStorage.getItem(key); localStorage.setItem(key, value) } catch (e) { return null }
  }
  var lockCount = 0
  function lockScroll(lock) {
    lockCount = Math.max(0, lockCount + (lock ? 1 : -1))
    document.body.style.overflow = lockCount ? 'hidden' : ''
  }

  /* ---------------- theme ---------------- */
  function initTheme() {
    var headerBtn = $('header button[aria-label$="theme"]')
    var drawerBtn = $('#mobile-menu button.btn-ghost')

    function render() {
      var dark = html.classList.contains('dark')
      if (headerBtn) {
        headerBtn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme')
        headerBtn.innerHTML = svg(dark ? 'sun' : 'moon', 'size-[18px]')
      }
      if (drawerBtn) drawerBtn.innerHTML = svg(dark ? 'sun' : 'moon', 'size-4') + (dark ? 'Light theme' : 'Dark theme')
    }
    function toggle() {
      var next = !html.classList.contains('dark')
      html.classList.toggle('dark', next)
      store('xevast-theme', next ? 'dark' : 'light')
      render()
    }
    headerBtn && headerBtn.addEventListener('click', toggle)
    drawerBtn && drawerBtn.addEventListener('click', toggle)
    render()
  }

  /* ---------------- header: scroll progress, active section, menus ---------------- */
  function initHeader() {
    var header = $('header')
    if (!header) return
    var bar = $('div.absolute.inset-y-0.left-0.bg-primary', header)
    var nav = $('nav', header)
    var openMenu = null
    var closeTimer
    var canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches

    function onScroll() {
      var h = html.scrollHeight - window.innerHeight
      if (bar) bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%'
      updateHeaderBg()
    }
    function updateHeaderBg() {
      swap(header, window.scrollY > 8 || !!openMenu, 'border-border bg-background/90 backdrop-blur-xl', 'border-transparent bg-background/60 backdrop-blur-md')
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    var menus = {}
    ;['pillars', 'more'].forEach(function (key) {
      var trigger = $('button[aria-controls="menu-' + key + '"]', header)
      var panel = document.getElementById('menu-' + key)
      if (!trigger || !panel) return
      menus[key] = { trigger: trigger, panel: panel, li: trigger.closest('li') }
    })

    var activeSection = ''
    var groups = { pillars: ['pillars', 'products', 'roadmap'], more: ['faq', 'blog'] }

    function underline(el, on) {
      var line = el && el.lastElementChild
      if (line && line.tagName === 'SPAN') swap(line, on, 'scale-x-100', 'scale-x-0')
    }

    function renderMenus() {
      Object.keys(menus).forEach(function (key) {
        var m = menus[key]
        var open = openMenu === key
        m.trigger.setAttribute('aria-expanded', String(open))
        swap(m.panel, open, 'visible translate-y-0 opacity-100', 'invisible -translate-y-1 opacity-0')
        var chev = $('svg', m.trigger)
        if (chev) { chev.classList.toggle('rotate-180', open); chev.classList.toggle('text-primary', open) }
        var active = open || groups[key].indexOf(activeSection) !== -1
        swap(m.trigger, active, 'text-foreground', 'text-muted-foreground hover:text-foreground')
        underline(m.trigger, active)
      })
      updateHeaderBg()
    }
    function setMenu(key) { openMenu = key; renderMenus() }

    function focusItem(panel, dir) {
      var items = $$('a[href]', panel)
      if (!items.length) return
      if (dir === 'first') return items[0].focus()
      if (dir === 'last') return items[items.length - 1].focus()
      var i = items.indexOf(document.activeElement)
      items[(i + dir + items.length) % items.length].focus()
    }

    Object.keys(menus).forEach(function (key) {
      var m = menus[key]
      m.trigger.addEventListener('click', function () { setMenu(openMenu === key ? null : key) })
      m.trigger.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault()
          setMenu(key)
          requestAnimationFrame(function () { focusItem(m.panel, e.key === 'ArrowDown' ? 'first' : 'last') })
        }
      })
      m.panel.addEventListener('keydown', function (e) {
        var map = { ArrowDown: 1, ArrowUp: -1, Home: 'first', End: 'last' }
        if (e.key in map) { e.preventDefault(); focusItem(m.panel, map[e.key]) }
      })
      m.panel.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(null) })
      m.li.addEventListener('mouseenter', function () { if (!canHover) return; clearTimeout(closeTimer); setMenu(key) })
      m.li.addEventListener('mouseleave', function () { if (!canHover) return; closeTimer = setTimeout(function () { setMenu(null) }, 160) })
      m.li.addEventListener('focusout', function (e) { if (!m.li.contains(e.relatedTarget)) { if (openMenu === key) setMenu(null) } })
    })

    document.addEventListener('pointerdown', function (e) { if (openMenu && nav && !nav.contains(e.target)) setMenu(null) })
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && openMenu) { var t = menus[openMenu].trigger; setMenu(null); t.focus() }
    })

    // Active section highlighting
    var primaryLinks = $$('ul a[href^="#"]', nav).filter(function (a) { return !a.closest('[id^="menu-"]') })
    var ids = NAV.map(function (n) { return n[1].slice(1) }).concat(['roadmap', 'profile', 'blog'])
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return
        activeSection = e.target.id
        primaryLinks.forEach(function (a) {
          var on = a.getAttribute('href').slice(1) === activeSection
          swap(a, on, 'text-foreground', 'text-muted-foreground hover:text-foreground')
          on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')
          underline(a, on)
        })
        renderMenus()
      })
    }, { rootMargin: '-45% 0px -50% 0px' })
    ids.forEach(function (id) { var el = document.getElementById(id); el && io.observe(el) })
  }

  /* ---------------- mobile drawer ---------------- */
  function initDrawer() {
    var drawer = document.getElementById('mobile-menu')
    var openBtn = $('button[aria-controls="mobile-menu"]')
    if (!drawer || !openBtn) return
    var closeBtn = $('button[aria-label="Close menu"]', drawer)
    var searchBtn = $('button[aria-label="Search the site"]', drawer)
    var items = $$('nav > ul > li', drawer)
    var isOpen = false
    var opener = null

    function render() {
      swap(drawer, isOpen, 'visible opacity-100', 'invisible opacity-0')
      openBtn.setAttribute('aria-expanded', String(isOpen))
      items.forEach(function (li, i) {
        swap(li, isOpen, 'translate-x-0 opacity-100', '-translate-x-4 opacity-0')
        li.style.transitionDelay = isOpen ? 60 + i * 40 + 'ms' : '0ms'
      })
    }
    function open() {
      if (isOpen) return
      opener = document.activeElement
      isOpen = true
      lockScroll(true)
      render()
      closeBtn && closeBtn.focus()
    }
    function close(restoreFocus) {
      if (!isOpen) return
      isOpen = false
      lockScroll(false)
      render()
      if (restoreFocus !== false && opener && opener.focus) opener.focus()
    }

    openBtn.addEventListener('click', open)
    closeBtn && closeBtn.addEventListener('click', function () { close() })
    searchBtn && searchBtn.addEventListener('click', function () { close(false); openSearch() })
    drawer.addEventListener('click', function (e) { if (e.target.closest('a[href]')) close(false) })
    window.addEventListener('resize', function () { if (window.innerWidth >= 900) close(false) })
    window.addEventListener('keydown', function (e) {
      if (!isOpen) return
      if (e.key === 'Escape') close()
      if (e.key === 'Tab') {
        var f = $$('a[href], button:not([disabled])', drawer).filter(function (el) { return el.offsetParent !== null })
        var first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    })

    // Accordions (Pillars / More) - only one open at a time
    var accs = $$('button[aria-controls^="drawer-"]', drawer)
    accs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var willOpen = btn.getAttribute('aria-expanded') !== 'true'
        accs.forEach(function (b) {
          var on = b === btn && willOpen
          var region = document.getElementById(b.getAttribute('aria-controls'))
          b.setAttribute('aria-expanded', String(on))
          var chev = $('svg', b)
          if (chev) { chev.classList.toggle('rotate-180', on); chev.classList.toggle('text-primary', on) }
          swap(region, on, 'grid-rows-[1fr]', 'grid-rows-[0fr]')
          var inner = region && region.firstElementChild
          if (inner) on ? inner.removeAttribute('inert') : inner.setAttribute('inert', '')
        })
      })
    })
  }

  /* ---------------- search palette (Ctrl/Cmd + K) ---------------- */
  var searchIndex = []
  function buildSearchIndex() {
    NAV.forEach(function (n) { searchIndex.push({ group: 'Sections', title: n[0], href: n[1] }) })
    searchIndex.push(
      { group: 'Sections', title: 'Roadmap / Indian tech stack', href: '#roadmap' },
      { group: 'Sections', title: 'Tech stack', href: '#tools' },
      { group: 'Sections', title: 'Project cost estimator', href: '#estimator' },
      { group: 'Sections', title: 'Blog', href: '#blog' }
    )
    PILLARS.forEach(function (p) { searchIndex.push({ group: 'Pillars', title: p.title, hint: p.tags.join(' '), href: p.href }) })
    PRODUCTS.forEach(function (p) { searchIndex.push({ group: 'Products', title: p[0], hint: p[1], href: '#products' }) })
    ROADMAP.forEach(function (p) { searchIndex.push({ group: 'Technology', title: p[0], hint: p[1], href: '#roadmap' }) })
    $$('li[id^="faq-"]').forEach(function (li) {
      var q = $('h3 .text-pretty', li)
      var a = $('[role="region"] p', li)
      if (q) searchIndex.push({ group: 'FAQ', title: q.textContent.trim(), hint: a ? a.textContent.trim() : '', href: '#' + li.id })
    })
    BLOG.forEach(function (b) { searchIndex.push({ group: 'Blog', title: b[0], hint: b[1], href: b[2] }) })
  }

  var openSearch = function () {}
  function initSearch() {
    buildSearchIndex()
    var overlay = document.createElement('div')
    overlay.className = 'fixed inset-0 z-[80] flex items-start justify-center bg-background/70 px-3 pt-[10vh] backdrop-blur-sm animate-in fade-in duration-200'
    overlay.hidden = true
    overlay.innerHTML =
      '<div role="dialog" aria-modal="true" aria-label="Search XEVAST" class="frame frame-red w-full max-w-2xl shadow-2xl animate-in zoom-in-95 duration-200" style="--c:16px">' +
      '<div class="flex items-center gap-3 border-b border-border px-4 py-1">' + svg('search', 'size-5 shrink-0 text-primary') +
      '<label for="site-search" class="sr-only">Search</label>' +
      '<input id="site-search" placeholder="Search pillars, products, FAQ..." autocomplete="off" role="combobox" aria-expanded="true" aria-controls="search-results" class="h-14 w-full min-w-0 bg-transparent text-base outline-none placeholder:text-muted-foreground" />' +
      '<button type="button" data-close class="grid size-9 shrink-0 place-items-center text-muted-foreground hover:text-foreground" aria-label="Close search">' + svg('x', 'size-5') + '</button></div>' +
      '<ul id="search-results" role="listbox" class="max-h-[60vh] overflow-y-auto p-2"></ul>' +
      '<div class="hidden items-center gap-4 border-t border-border px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground sm:flex"><span>\u2191\u2193 Navigate</span><span>\u21B5 Open</span><span>Esc Close</span></div>' +
      '</div>'
    document.body.appendChild(overlay)

    var input = $('#site-search', overlay)
    var list = $('#search-results', overlay)
    var results = []
    var sel = 0
    var lastFocus = null

    function compute() {
      var term = input.value.trim().toLowerCase()
      results = !term
        ? searchIndex.filter(function (i) { return i.group === 'Sections' || i.group === 'Pillars' }).slice(0, 12)
        : searchIndex.filter(function (i) { return (i.title + ' ' + (i.hint || '') + ' ' + i.group).toLowerCase().indexOf(term) !== -1 }).slice(0, 20)
    }
    function render() {
      if (!results.length) {
        list.innerHTML = '<li class="px-3 py-10 text-center text-sm text-muted-foreground">No results for "' + esc(input.value) + '". Try "cloud" or "security".</li>'
        input.removeAttribute('aria-activedescendant')
        return
      }
      var last = ''
      list.innerHTML = results.map(function (r, i) {
        var header = r.group !== last ? '<p class="px-3 pb-1 pt-3 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">' + esc(r.group) + '</p>' : ''
        last = r.group
        var on = i === sel
        var tail = isExternal(r.href) ? svg('external', 'size-4 shrink-0') : on ? svg('enter', 'size-4 shrink-0') : ''
        return '<li role="presentation">' + header +
          '<button id="sr-' + i + '" data-i="' + i + '" type="button" role="option" aria-selected="' + on + '" class="flex min-h-11 w-full items-center gap-3 px-3 py-2.5 text-left text-sm transition-colors ' + (on ? 'bg-accent text-foreground' : 'text-muted-foreground') + '">' +
          svg('hash', 'size-4 shrink-0 text-primary') + '<span class="min-w-0 flex-1 truncate">' + esc(r.title) + '</span>' + tail + '</button></li>'
      }).join('')
      input.setAttribute('aria-activedescendant', 'sr-' + sel)
      var active = document.getElementById('sr-' + sel)
      active && active.scrollIntoView({ block: 'nearest' })
    }
    function show() {
      if (!overlay.hidden) return
      lastFocus = document.activeElement
      overlay.hidden = false
      lockScroll(true)
      input.value = ''
      sel = 0
      compute(); render()
      requestAnimationFrame(function () { input.focus() })
    }
    function hide() {
      if (overlay.hidden) return
      overlay.hidden = true
      lockScroll(false)
      lastFocus && lastFocus.focus && lastFocus.focus()
    }
    function go(item) {
      hide()
      if (isExternal(item.href)) { window.open(item.href, '_blank', 'noopener,noreferrer'); return }
      if (item.href.indexOf('#faq-') === 0) openFaq(Number(item.href.replace('#faq-', '')))
      setTimeout(function () {
        var target = document.querySelector(item.href)
        target && target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 60)
    }
    openSearch = show

    input.addEventListener('input', function () { sel = 0; compute(); render() })
    overlay.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') hide()
      else if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(sel + 1, results.length - 1); render() }
      else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(sel - 1, 0); render() }
      else if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229 && results[sel]) { e.preventDefault(); go(results[sel]) }
    })
    overlay.addEventListener('mousedown', function (e) { if (e.target === overlay) hide() })
    $('[data-close]', overlay).addEventListener('click', hide)
    list.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-i]')
      if (b) go(results[Number(b.dataset.i)])
    })
    list.addEventListener('mousemove', function (e) {
      var b = e.target.closest('button[data-i]')
      if (b && Number(b.dataset.i) !== sel) { sel = Number(b.dataset.i); render() }
    })
    window.addEventListener('keydown', function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); show() }
    })
    var headerSearch = $('header button[aria-label^="Search the site"]')
    headerSearch && headerSearch.addEventListener('click', show)
  }

  /* ---------------- pillar slider ---------------- */
  function initSlider() {
    var root = $('[aria-roledescription="carousel"]')
    if (!root) return
    var DURATION = 5000
    var n = PILLARS.length
    var i = 0
    var paused = false
    var hover = false
    var timer
    var touchX = null

    var counter = $('span.font-mono', root)
    var stage = $('[aria-live="polite"]', root)
    var tabs = $$('[role="tab"]', root)
    var pauseBtn = $('button[aria-label$="slideshow"]', root)
    var prevBtn = $('button[aria-label="Previous pillar"]', root)
    var nextBtn = $('button[aria-label="Next pillar"]', root)

    // Reuse each pillar's icon from the Pillars mega menu so icons stay identical.
    var menuIcons = $$('#menu-pillars ul.grid > li svg').map(function (s) {
      var c = s.cloneNode(true)
      c.setAttribute('class', c.getAttribute('class').replace(/size-\[18px\]/, 'size-7'))
      return c.outerHTML
    })

    function slideHTML(p, k) {
      var ext = isExternal(p.href) ? ' target="_blank" rel="noopener noreferrer"' : ''
      return '<div class="flex flex-col animate-in fade-in slide-in-from-right-4 duration-500">' +
        '<div class="flex items-start justify-between gap-4"><span class="chamfer-tr grid size-16 place-items-center border border-line bg-accent text-primary">' + (menuIcons[k] || '') + '</span>' +
        '<span aria-hidden="true" class="font-mono text-6xl font-bold leading-none text-foreground/[0.06] sm:text-7xl">' + p.n + '</span></div>' +
        '<h3 class="mt-6 text-balance text-2xl font-bold leading-tight sm:text-3xl">' + esc(p.title) + '</h3>' +
        '<p class="mt-3 text-pretty leading-relaxed text-muted-foreground">' + esc(p.text) + '</p>' +
        '<ul class="mt-5 flex flex-wrap gap-2" aria-label="Focus areas">' + p.tags.map(function (t) {
          return '<li class="border border-border bg-muted px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">' + esc(t) + '</li>'
        }).join('') + '</ul>' +
        '<a href="' + p.href + '"' + ext + ' class="mt-6 inline-flex items-center gap-2 self-start font-mono text-xs font-bold uppercase tracking-[0.14em] text-primary hover:underline">Explore ' + esc(p.short) + ' ' + svg('external', 'size-4') + '</a></div>'
    }

    function renderProgress() {
      var still = paused || hover
      tabs.forEach(function (t, k) {
        t.setAttribute('aria-selected', String(k === i))
        var fill = $('span > span', t)
        if (!fill) return
        var fresh = fill.cloneNode(false)
        fresh.className = 'block h-full bg-primary' + (k < i ? ' w-full' : k > i ? ' w-0' : '')
        fresh.removeAttribute('style')
        if (k === i) {
          if (still) { fresh.style.width = '100%'; fresh.style.opacity = '0.6' }
          else fresh.style.animation = 'fill ' + DURATION + 'ms linear forwards'
        }
        fill.replaceWith(fresh)
      })
      if (pauseBtn) {
        pauseBtn.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow')
        pauseBtn.innerHTML = svg(paused ? 'play' : 'pause', 'size-4')
      }
    }
    function schedule() {
      clearTimeout(timer)
      if (!paused && !hover) timer = setTimeout(function () { go(i + 1) }, DURATION)
    }
    function go(to) {
      i = ((to % n) + n) % n
      var p = PILLARS[i]
      if (counter) counter.textContent = 'Pillar ' + p.n + ' / 0' + n
      if (stage) stage.innerHTML = slideHTML(p, i)
      renderProgress()
      schedule()
    }

    tabs.forEach(function (t, k) { t.addEventListener('click', function () { go(k) }) })
    pauseBtn && pauseBtn.addEventListener('click', function () { paused = !paused; renderProgress(); schedule() })
    prevBtn && prevBtn.addEventListener('click', function () { go(i - 1) })
    nextBtn && nextBtn.addEventListener('click', function () { go(i + 1) })
    root.addEventListener('mouseenter', function () { hover = true; renderProgress(); schedule() })
    root.addEventListener('mouseleave', function () { hover = false; renderProgress(); schedule() })
    root.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') go(i + 1)
      if (e.key === 'ArrowLeft') go(i - 1)
    })
    root.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX }, { passive: true })
    root.addEventListener('touchend', function (e) {
      if (touchX === null) return
      var dx = e.changedTouches[0].clientX - touchX
      if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1))
      touchX = null
    })
    renderProgress()
    schedule()
  }

  /* ---------------- stack tabs ---------------- */
  function initStack() {
    var tabs = $$('[id^="stack-tab-"]')
    if (!tabs.length) return
    var current = 0
    function select(k, focus) {
      current = k
      tabs.forEach(function (t, j) {
        var on = j === k
        t.setAttribute('aria-selected', String(on))
        swap(t, on, 'border-primary bg-accent text-foreground', 'border-border text-muted-foreground hover:border-line hover:text-foreground')
        var icon = $('svg', t)
        icon && icon.classList.toggle('text-primary', on)
        var panel = document.getElementById('stack-panel-' + j)
        if (panel) {
          panel.hidden = !on
          if (on) {
            // Restart the staggered item animation
            var ul = $('ul', panel)
            if (ul) { var clone = ul.cloneNode(true); ul.replaceWith(clone) }
          }
        }
      })
      if (focus) tabs[k].focus()
    }
    tabs.forEach(function (t, k) {
      t.addEventListener('click', function () { select(k) })
      t.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); select((current + 1) % tabs.length, true) }
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); select((current - 1 + tabs.length) % tabs.length, true) }
      })
    })
  }

  /* ---------------- pricing estimator ---------------- */
  function initPricing() {
    var estimator = document.getElementById('estimator')
    if (!estimator) return
    var plan = 'business'
    var picked = {}

    var radios = $$('input[name="plan"]', estimator)
    var addonItems = $$('fieldset:nth-of-type(2) li', estimator)
    var total = $('p[aria-live="polite"]', estimator)
    var summary = $('ul.flex.flex-col.gap-2.text-sm', estimator)
    var whatsapp = $('a[href^="https://wa.me/"]', estimator)
    var reset = $$('button', estimator).filter(function (b) { return /Reset extras/.test(b.textContent) })[0]

    function render() {
      var base = PLANS[plan]
      var sum = base.price
      ADDONS.forEach(function (a) { sum += (picked[a.id] || 0) * a.price })

      radios.forEach(function (r) {
        r.checked = r.value === plan
        swap(r.closest('label'), r.checked, 'border-primary bg-accent', 'border-border hover:border-line')
      })

      ADDONS.forEach(function (a, k) {
        var li = addonItems[k]
        if (!li) return
        var qty = picked[a.id] || 0
        if (a.unit) {
          var minus = $('button[aria-label^="Remove one"]', li)
          var count = $('span[aria-live="polite"]', li)
          if (minus) minus.disabled = qty === 0
          if (count) count.textContent = qty
        } else {
          var cb = $('input[type="checkbox"]', li)
          if (cb) cb.checked = qty > 0
        }
      })

      if (total) total.innerHTML = formatINR(sum) + '<span class="text-2xl text-muted-foreground">+</span>'
      if (summary) {
        summary.innerHTML = '<li class="flex justify-between gap-3"><span>' + esc(base.name) + '</span><span class="font-mono">' + formatINR(base.price) + '</span></li>' +
          ADDONS.filter(function (a) { return picked[a.id] }).map(function (a) {
            return '<li class="flex justify-between gap-3 text-muted-foreground"><span>' + esc(a.label) + (a.unit ? ' x' + picked[a.id] : '') + '</span><span class="font-mono">' + formatINR(a.price * picked[a.id]) + '</span></li>'
          }).join('')
      }
      if (whatsapp) {
        var lines = ["Hi Xevast, I'd like a quote.", 'Plan: ' + base.name + ' (' + formatINR(base.price) + '+)']
        ADDONS.forEach(function (a) { if (picked[a.id]) lines.push('+ ' + a.label + (a.unit ? ' x' + picked[a.id] : '')) })
        lines.push('Estimate: ' + formatINR(sum) + '+')
        whatsapp.href = SITE.whatsapp + '?text=' + encodeURIComponent(lines.join('\n'))
      }
    }
    function setQty(id, qty) { picked[id] = Math.max(0, Math.min(20, qty)); render() }

    radios.forEach(function (r) { r.addEventListener('change', function () { plan = r.value; render() }) })
    ADDONS.forEach(function (a, k) {
      var li = addonItems[k]
      if (!li) return
      if (a.unit) {
        var minus = $('button[aria-label^="Remove one"]', li)
        var plus = $('button[aria-label^="Add one"]', li)
        minus && minus.addEventListener('click', function () { setQty(a.id, (picked[a.id] || 0) - 1) })
        plus && plus.addEventListener('click', function () { setQty(a.id, (picked[a.id] || 0) + 1) })
      } else {
        var cb = $('input[type="checkbox"]', li)
        cb && cb.addEventListener('change', function () { setQty(a.id, cb.checked ? 1 : 0) })
      }
    })
    reset && reset.addEventListener('click', function () { picked = {}; render() })

    // "Estimate this plan" buttons on the three pricing cards
    var planIds = ['landing', 'business', 'custom']
    $$('#pricing article button').forEach(function (b, k) {
      b.addEventListener('click', function () {
        plan = planIds[k]
        render()
        estimator.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    })
    render()
  }

  /* ---------------- FAQ ---------------- */
  var openFaq = function () {}
  function initFaq() {
    var items = $$('li[id^="faq-"]')
    if (!items.length) return
    var list = items[0].parentElement
    var search = document.getElementById('faq-search')
    var open = 0
    var empty = document.createElement('li')
    empty.className = 'py-10 text-muted-foreground'
    empty.hidden = true
    list.insertBefore(empty, list.firstChild)

    function render() {
      items.forEach(function (li, k) {
        var on = open === k
        var btn = $('button', li)
        var badge = btn && btn.lastElementChild
        var region = document.getElementById('faq-a-' + k)
        btn && btn.setAttribute('aria-expanded', String(on))
        swap(badge, on, 'rotate-45 border-primary bg-primary text-primary-foreground', 'border-border')
        swap(region, on, 'grid-rows-[1fr]', 'grid-rows-[0fr]')
      })
    }
    function filter() {
      var term = (search ? search.value : '').trim().toLowerCase()
      var shown = 0
      items.forEach(function (li) {
        var match = !term || li.textContent.toLowerCase().indexOf(term) !== -1
        li.hidden = !match
        if (match) shown++
      })
      empty.hidden = shown > 0
      empty.textContent = 'No questions match "' + (search ? search.value : '') + '".'
    }

    items.forEach(function (li, k) {
      var btn = $('button', li)
      btn && btn.addEventListener('click', function () { open = open === k ? null : k; render() })
    })
    search && search.addEventListener('input', filter)
    openFaq = function (k) {
      if (search) search.value = ''
      filter()
      open = k
      render()
    }
    render()
  }

  /* ---------------- contact form ---------------- */
  function initContact() {
    var form = $('#contact form')
    if (!form) return
    var container = form.parentElement
    var service = 'Website'
    var serviceBtns = $$('button[aria-pressed]', form)
    var submit = $('button[type="submit"]', form)
    var submitHTML = submit ? submit.innerHTML : ''
    var errorFields = { name: 'e-name', email: 'e-email', phone: 'e-phone', message: 'e-msg' }

    serviceBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        service = b.textContent.trim()
        serviceBtns.forEach(function (x) {
          var on = x === b
          x.setAttribute('aria-pressed', String(on))
          swap(x, on, 'border-primary bg-primary text-primary-foreground', 'border-border hover:border-line')
        })
      })
    })

    function validate(d) {
      var e = {}
      if (d.name.trim().length < 2) e.name = 'Please enter your name.'
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim())) e.email = 'Please enter a valid email.'
      if (d.phone && !/^[+\d][\d\s-]{7,16}$/.test(d.phone.trim())) e.phone = 'Please enter a valid phone number.'
      if (d.message.trim().length < 10) e.message = 'Please write at least 10 characters.'
      return e
    }
    function showErrors(errs) {
      Object.keys(errorFields).forEach(function (k) {
        var field = form.elements[k]
        var msg = document.getElementById(errorFields[k])
        if (field) field.setAttribute('aria-invalid', String(!!errs[k]))
        if (msg) msg.textContent = errs[k] || ''
      })
    }
    function setAlert(text) {
      var alert = $('[role="alert"]', form)
      if (!text) { alert && alert.remove(); return }
      if (!alert) {
        alert = document.createElement('p')
        alert.setAttribute('role', 'alert')
        alert.className = 'border border-destructive bg-accent px-4 py-3 text-sm'
        submit.parentElement.insertBefore(alert, submit)
      }
      alert.textContent = text
    }
    function setSending(on) {
      if (!submit) return
      submit.disabled = on
      submit.innerHTML = on ? svg('loader', 'size-4 animate-spin') + ' Sending' : submitHTML
    }
    function showSuccess() {
      var done = document.createElement('div')
      done.className = 'flex min-h-[420px] flex-col items-center justify-center gap-4 text-center'
      done.setAttribute('role', 'status')
      done.innerHTML = svg('check', 'size-14 text-primary') +
        '<h3 class="text-2xl font-bold">Message received</h3>' +
        '<p class="max-w-sm text-pretty text-muted-foreground">Thank you. We will get back to you within 24 to 48 hours. For a faster reply, message us on WhatsApp.</p>' +
        '<div class="mt-4 flex flex-col gap-3 sm:flex-row"><a href="' + SITE.book + '" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Open WhatsApp</a>' +
        '<button type="button" class="btn btn-dark btn-sm">Send another</button></div>'
      form.hidden = true
      container.appendChild(done)
      $('button', done).addEventListener('click', function () { done.remove(); form.hidden = false })
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault()
      var fd = new FormData(form)
      var data = {}
      ;['name', 'email', 'phone', 'budget', 'message', 'company'].forEach(function (k) { data[k] = String(fd.get(k) || '') })
      data.service = service
      if (data.company) { form.reset(); showSuccess(); return } // honeypot: silently accept bots

      var errs = validate(data)
      showErrors(errs)
      setAlert('')
      var keys = Object.keys(errs)
      if (keys.length) { form.elements[keys[0]] && form.elements[keys[0]].focus(); return }

      if (!FORM_ENDPOINT) {
        var body = encodeURIComponent('Name: ' + data.name + '\nEmail: ' + data.email + '\nPhone: ' + data.phone + '\nService: ' + data.service + '\nBudget: ' + data.budget + '\n\n' + data.message)
        window.location.href = 'mailto:' + SITE.email + '?subject=' + encodeURIComponent('Enquiry: ' + data.service + ' - ' + data.name) + '&body=' + body
        form.reset()
        showSuccess()
        return
      }

      setSending(true)
      fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: data.name, email: data.email, phone: data.phone, service: data.service, budget: data.budget, message: data.message, _subject: 'XEVAST enquiry: ' + data.service + ' - ' + data.name }),
      })
        .then(function (res) {
          setSending(false)
          if (!res.ok) throw new Error(String(res.status))
          form.reset()
          showSuccess()
        })
        .catch(function () {
          setSending(false)
          setAlert('Could not send right now. Please try WhatsApp or email instead.')
        })
    })
  }

  /* ---------------- floating: back to top + cookie notice ---------------- */
  function initFloating() {
    var top = $('button[aria-label="Back to top"]')
    if (top) {
      var onScroll = function () {
        var show = window.scrollY > 700
        swap(top, show, 'translate-y-0 opacity-100', 'pointer-events-none translate-y-4 opacity-0')
        top.tabIndex = show ? 0 : -1
      }
      window.addEventListener('scroll', onScroll, { passive: true })
      onScroll()
      top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }) })
    }

    if (store('xevast-cookie')) return
    setTimeout(function () {
      var aside = document.createElement('aside')
      aside.setAttribute('role', 'dialog')
      aside.setAttribute('aria-labelledby', 'cookie-title')
      aside.className = 'frame frame-red fixed bottom-3 left-3 right-20 z-[60] p-5 shadow-2xl animate-in fade-in slide-in-from-bottom-6 duration-500 sm:bottom-6 sm:left-6 sm:right-auto sm:w-[420px] sm:p-6'
      aside.style.setProperty('--c', '16px')
      aside.innerHTML =
        '<div class="flex items-center justify-between gap-3"><h2 id="cookie-title" class="flex items-center gap-2 font-bold">' + svg('cookie', 'size-5 text-primary') + ' Cookie notice</h2>' +
        '<button type="button" data-choice="essential" class="grid size-9 place-items-center text-muted-foreground hover:text-foreground" aria-label="Close cookie notice">' + svg('x', 'size-4') + '</button></div>' +
        '<p class="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">We use cookies to remember your theme preference and to understand how the site is used.</p>' +
        '<div class="mt-4 grid grid-cols-2 gap-3"><button type="button" data-choice="all" class="btn btn-primary btn-sm">Accept all</button>' +
        '<button type="button" data-choice="essential" class="btn btn-ghost btn-sm">Essential</button></div>'
      document.body.appendChild(aside)
      aside.addEventListener('click', function (e) {
        var b = e.target.closest('[data-choice]')
        if (!b) return
        store('xevast-cookie', b.dataset.choice)
        aside.remove()
      })
    }, 1200)
  }

  /* ---------------- scroll reveal ---------------- */
  function initReveal() {
    var els = $$('.reveal:not(.in)')
    if (!('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('in') }); return }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
      })
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 })
    els.forEach(function (el) { io.observe(el) })
  }

  /* ---------------- boot ---------------- */
  function boot() {
    initReveal()
    initTheme()
    initHeader()
    initFaq()
    initSearch()
    initDrawer()
    initSlider()
    initStack()
    initPricing()
    initContact()
    initFloating()
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot)
  else boot()
})()
