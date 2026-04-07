/* ═══════════════════════════════════════════════════════════════
   MALAK MOBILE — Full Website Script
   Covers: index.html · products.html · product-detail.html
   ═══════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ─────────────────────────────────────────────
     0.  GLOBAL UTILITIES
  ───────────────────────────────────────────── */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  /* ─────────────────────────────────────────────
     1.  TOAST NOTIFICATION SYSTEM
  ───────────────────────────────────────────── */
  function createToastContainer() {
    let container = $('#toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      Object.assign(container.style, {
        position: 'fixed',
        bottom: '30px',
        right: '30px',
        zIndex: '10000',
        display: 'flex',
        flexDirection: 'column-reverse',
        gap: '10px',
        pointerEvents: 'none',
      });
      document.body.appendChild(container);
    }
    return container;
  }

  function showToast(title, message, type = 'info') {
    const container = createToastContainer();
    const toast = document.createElement('div');
    toast.className = 'toast-notification';

    const icons = {
      success: 'fa-circle-check',
      error: 'fa-circle-xmark',
      warning: 'fa-triangle-exclamation',
      info: 'fa-circle-info',
    };
    const colors = {
      success: '#22c55e',
      error: '#ef4444',
      warning: '#f59e0b',
      info: '#3b7eff',
    };

    Object.assign(toast.style, {
      pointerEvents: 'auto',
      background: 'rgba(11, 22, 40, 0.95)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      border: `1px solid ${colors[type]}33`,
      borderLeft: `4px solid ${colors[type]}`,
      borderRadius: '12px',
      padding: '16px 20px',
      minWidth: '300px',
      maxWidth: '420px',
      boxShadow: `0 20px 40px rgba(0,0,0,0.5), 0 0 20px ${colors[type]}22`,
      display: 'flex',
      alignItems: 'flex-start',
      gap: '14px',
      transform: 'translateX(120%)',
      opacity: '0',
      transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
      fontFamily: "'Inter', sans-serif",
    });

    toast.innerHTML = `
      <div style="width:36px;height:36px;border-radius:10px;background:${colors[type]}18;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
        <i class="fa-solid ${icons[type]}" style="color:${colors[type]};font-size:16px;"></i>
      </div>
      <div style="flex:1;">
        <div style="font-weight:600;font-size:14px;color:#fff;margin-bottom:3px;">${title}</div>
        <div style="font-size:12px;color:#8a9ab8;line-height:1.5;">${message}</div>
      </div>
      <button onclick="this.parentElement.remove()" style="background:none;border:none;color:#4a5a72;cursor:pointer;font-size:14px;padding:2px;flex-shrink:0;transition:color .2s;">
        <i class="fa-solid fa-xmark"></i>
      </button>
    `;

    container.appendChild(toast);

    // Slide in
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        toast.style.transform = 'translateX(0)';
        toast.style.opacity = '1';
      });
    });

    // Auto remove
    setTimeout(() => {
      toast.style.transform = 'translateX(120%)';
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 400);
    }, 4000);
  }

  // Make globally accessible
  window.showToast = showToast;


  /* ─────────────────────────────────────────────
     2.  NAVBAR — Sticky shrink on scroll
  ───────────────────────────────────────────── */
  function initNavbar() {
    const navbar = $('.navbar');
    if (!navbar) return;

    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y > 60) {
        navbar.style.boxShadow = '0 8px 32px rgba(0,0,0,0.6)';
        navbar.style.background = 'rgba(6, 13, 26, 0.92)';
      } else {
        navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
        navbar.style.background = 'rgba(11, 22, 40, 0.65)';
      }
      lastScroll = y;
    }, { passive: true });
  }


  /* ─────────────────────────────────────────────
     3.  MOBILE HAMBURGER MENU
  ───────────────────────────────────────────── */
  function initMobileMenu() {
    const navbar = $('.navbar');
    if (!navbar) return;

    // Create hamburger button (only for mobile)
    const hamburger = document.createElement('button');
    hamburger.className = 'hamburger-btn';
    hamburger.setAttribute('aria-label', 'Toggle menu');
    hamburger.innerHTML = '<i class="fa-solid fa-bars"></i>';
    Object.assign(hamburger.style, {
      display: 'none',
      background: 'none',
      border: '1px solid rgba(255,255,255,0.1)',
      color: '#fff',
      fontSize: '20px',
      padding: '8px 12px',
      borderRadius: '8px',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
    });

    const navbarTop = $('.navbar-top');
    if (navbarTop) navbarTop.appendChild(hamburger);

    const navbarItems = $('.navbar-items');
    if (!navbarItems) return;

    hamburger.addEventListener('click', () => {
      const isOpen = navbarItems.classList.toggle('mobile-open');
      hamburger.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
    });

    // Inject responsive styles
    const mobileCSS = document.createElement('style');
    mobileCSS.textContent = `
      @media (max-width: 768px) {
        .hamburger-btn { display: flex !important; align-items: center; justify-content: center; }
        .search-container { display: none !important; }
        .navbar-items {
          display: none;
          flex-direction: column;
          padding: 0 !important;
        }
        .navbar-items.mobile-open {
          display: flex !important;
        }
        .nav-links {
          flex-direction: column;
          width: 100%;
          gap: 0 !important;
        }
        .nav-item {
          width: 100%;
          padding: 14px 24px !important;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        .nav-categories { width: 100%; }
        .categories-btn { width: 100%; }
        .categories-dropdown {
          position: relative !important;
          top: 0 !important;
          opacity: 1 !important;
          visibility: visible !important;
          transform: none !important;
          display: none;
          border-radius: 0 !important;
        }
        .nav-categories.dropdown-open .categories-dropdown {
          display: block !important;
        }
      }
    `;
    document.head.appendChild(mobileCSS);

    // Make categories work on mobile tap
    const categoriesBtn = $('.categories-btn');
    if (categoriesBtn) {
      categoriesBtn.addEventListener('click', () => {
        const navCat = categoriesBtn.closest('.nav-categories');
        if (navCat) navCat.classList.toggle('dropdown-open');
      });
    }
  }


  /* ─────────────────────────────────────────────
     4.  SEARCH FUNCTIONALITY — Live Suggestions
  ───────────────────────────────────────────── */

  // ── Product Database (all products across site) ──
  const PRODUCTS_DB = [
    { name: 'iPhone 15 Pro OLED Screen', category: 'LCD / Display', price: 45000, badge: 'OLED', url: 'product-detail.html', icon: 'fa-mobile-screen' },
    { name: 'Samsung S23 Ultra Battery', category: 'Battery', price: 8500, badge: 'LIFE+', url: 'products.html?search=Samsung+S23+Ultra+Battery', icon: 'fa-battery-full' },
    { name: '65W GaN Fast Charger', category: 'Charger', price: 6500, badge: 'FAST', url: 'products.html?search=65W+GaN+Fast+Charger', icon: 'fa-plug' },
    { name: 'iPhone 14 Back Glass Panel', category: 'Back Cover', price: 3200, badge: 'OEM', url: 'products.html?search=iPhone+14+Back+Glass', icon: 'fa-layer-group' },
    { name: 'Samsung Galaxy S22 Screen', category: 'LCD / Display', price: 18500, badge: 'AMOLED', url: 'products.html?search=Samsung+Galaxy+S22+Screen', icon: 'fa-tablet-screen-button' },
    { name: '15W Wireless Charging Pad', category: 'Charger', price: 4200, badge: '15W', url: 'products.html?search=15W+Wireless+Charging+Pad', icon: 'fa-bolt' },
    { name: 'iPhone 13 Pro Camera Module', category: 'Camera', price: 12000, badge: 'PRO', url: 'products.html?search=iPhone+13+Pro+Camera', icon: 'fa-camera' },
    { name: 'Redmi Note 12 Battery Pack', category: 'Battery', price: 2800, badge: '5000mAh', url: 'products.html?search=Redmi+Note+12+Battery', icon: 'fa-battery-full' },
    { name: 'USB-C Charging Port Flex', category: 'Accessories', price: 1500, badge: 'NEW', url: 'products.html?search=USB-C+Charging+Port', icon: 'fa-plug' },
    { name: 'iPhone 15 Pro Max Screen', category: 'LCD / Display', price: 52000, badge: 'OLED', url: 'products.html?search=iPhone+15+Pro+Max+Screen', icon: 'fa-mobile-screen' },
    { name: 'Samsung Galaxy A54 Battery', category: 'Battery', price: 3500, badge: 'OEM', url: 'products.html?search=Samsung+Galaxy+A54+Battery', icon: 'fa-battery-full' },
    { name: 'iPhone 14 Pro Camera Module', category: 'Camera', price: 15000, badge: 'PRO', url: 'products.html?search=iPhone+14+Pro+Camera', icon: 'fa-camera' },
    { name: 'Huawei P30 Pro Screen', category: 'LCD / Display', price: 12000, badge: 'OLED', url: 'products.html?search=Huawei+P30+Pro+Screen', icon: 'fa-mobile-screen' },
    { name: 'Xiaomi 13 Pro Battery', category: 'Battery', price: 4000, badge: 'OEM', url: 'products.html?search=Xiaomi+13+Pro+Battery', icon: 'fa-battery-full' },
    { name: 'Samsung S24 Ultra Screen', category: 'LCD / Display', price: 55000, badge: 'AMOLED', url: 'products.html?search=Samsung+S24+Ultra+Screen', icon: 'fa-tablet-screen-button' },
    { name: 'OnePlus 12 Battery', category: 'Battery', price: 4500, badge: '5000mAh', url: 'products.html?search=OnePlus+12+Battery', icon: 'fa-battery-full' },
    { name: 'Google Pixel 9 Pro Screen', category: 'LCD / Display', price: 35000, badge: 'OLED', url: 'products.html?search=Google+Pixel+9+Pro+Screen', icon: 'fa-mobile-screen' },
    { name: '100W USB-C Fast Charger', category: 'Charger', price: 8500, badge: 'FAST', url: 'products.html?search=100W+USB-C+Fast+Charger', icon: 'fa-bolt' },
    { name: 'iPhone 12 Battery Replacement', category: 'Battery', price: 3800, badge: 'OEM', url: 'products.html?search=iPhone+12+Battery', icon: 'fa-battery-full' },
    { name: 'Samsung Galaxy S23 FE Screen', category: 'LCD / Display', price: 14000, badge: 'AMOLED', url: 'products.html?search=Samsung+Galaxy+S23+FE+Screen', icon: 'fa-mobile-screen' },
  ];

  // ── Inject Search Dropdown CSS ──
  const searchDropdownCSS = document.createElement('style');
  searchDropdownCSS.textContent = `
    .search-container, .search-bar { position: relative; }

    .search-suggestions {
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      margin-top: 6px;
      background: rgba(11, 22, 40, 0.97);
      backdrop-filter: blur(24px);
      -webkit-backdrop-filter: blur(24px);
      border: 1px solid rgba(59, 126, 255, 0.15);
      border-radius: 14px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6), 0 0 40px rgba(59, 126, 255, 0.08);
      z-index: 9999;
      max-height: 420px;
      overflow-y: auto;
      overflow-x: hidden;
      opacity: 0;
      transform: translateY(-8px) scale(0.98);
      visibility: hidden;
      transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
      scrollbar-width: thin;
      scrollbar-color: rgba(59,126,255,0.3) transparent;
    }
    .search-suggestions::-webkit-scrollbar { width: 5px; }
    .search-suggestions::-webkit-scrollbar-track { background: transparent; }
    .search-suggestions::-webkit-scrollbar-thumb { background: rgba(59,126,255,0.3); border-radius: 10px; }

    .search-suggestions.visible {
      opacity: 1;
      transform: translateY(0) scale(1);
      visibility: visible;
    }

    .search-suggestions-header {
      padding: 12px 18px 8px;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: rgba(138, 154, 184, 0.7);
      font-family: 'Outfit', sans-serif;
      border-bottom: 1px solid rgba(255,255,255,0.04);
    }

    .search-suggestion-item {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 12px 18px;
      cursor: pointer;
      transition: all 0.2s ease;
      border-bottom: 1px solid rgba(255,255,255,0.03);
      text-decoration: none;
    }
    .search-suggestion-item:last-child { border-bottom: none; }

    .search-suggestion-item:hover,
    .search-suggestion-item.active {
      background: rgba(59, 126, 255, 0.08);
    }

    .search-suggestion-icon {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      background: rgba(59, 126, 255, 0.1);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      color: #3b7eff;
      font-size: 15px;
      transition: all 0.2s ease;
    }
    .search-suggestion-item:hover .search-suggestion-icon,
    .search-suggestion-item.active .search-suggestion-icon {
      background: rgba(59, 126, 255, 0.18);
      transform: scale(1.05);
    }

    .search-suggestion-info {
      flex: 1;
      min-width: 0;
    }

    .search-suggestion-name {
      font-family: 'Inter', sans-serif;
      font-size: 13.5px;
      font-weight: 500;
      color: #e2e8f0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      line-height: 1.3;
    }
    .search-suggestion-name .search-highlight {
      color: #3b7eff;
      font-weight: 700;
      background: rgba(59, 126, 255, 0.1);
      padding: 0 2px;
      border-radius: 3px;
    }

    .search-suggestion-meta {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 3px;
    }

    .search-suggestion-category {
      font-size: 11px;
      color: #6b7a92;
      font-family: 'Inter', sans-serif;
    }

    .search-suggestion-badge {
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 0.05em;
      padding: 2px 6px;
      border-radius: 4px;
      background: rgba(59, 126, 255, 0.12);
      color: #5b9bff;
    }

    .search-suggestion-price {
      font-family: 'Outfit', sans-serif;
      font-size: 13px;
      font-weight: 600;
      color: #22c55e;
      flex-shrink: 0;
      white-space: nowrap;
    }

    .search-view-all {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 13px 18px;
      font-size: 12.5px;
      font-weight: 600;
      color: #3b7eff;
      font-family: 'Inter', sans-serif;
      cursor: pointer;
      transition: all 0.2s ease;
      border-top: 1px solid rgba(59, 126, 255, 0.1);
      text-decoration: none;
      background: rgba(59, 126, 255, 0.03);
    }
    .search-view-all:hover {
      background: rgba(59, 126, 255, 0.08);
      color: #5b9bff;
    }

    .search-no-results {
      padding: 30px 18px;
      text-align: center;
    }
    .search-no-results i {
      font-size: 28px;
      color: rgba(138, 154, 184, 0.3);
      margin-bottom: 10px;
      display: block;
    }
    .search-no-results p {
      font-size: 13px;
      color: #6b7a92;
      font-family: 'Inter', sans-serif;
      margin: 0;
    }
    .search-no-results p strong {
      color: #8a9ab8;
    }

    /* Trending tags in empty state */
    .search-trending {
      padding: 6px 18px 14px;
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .search-trending-tag {
      font-size: 11px;
      font-family: 'Inter', sans-serif;
      padding: 5px 12px;
      border-radius: 20px;
      background: rgba(59, 126, 255, 0.07);
      color: #8a9ab8;
      cursor: pointer;
      transition: all 0.2s ease;
      border: 1px solid rgba(59, 126, 255, 0.08);
    }
    .search-trending-tag:hover {
      background: rgba(59, 126, 255, 0.15);
      color: #e2e8f0;
      border-color: rgba(59, 126, 255, 0.2);
    }
  `;
  document.head.appendChild(searchDropdownCSS);

  // ── Search Engine ──
  // TO CONNECT WITH BACKEND:
  // Instead of synchronous `searchProducts`, you can create an async function:
  // async function fetchProductsFromAPI(query) {
  //   const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
  //   return await res.json();
  // }
  function searchProducts(query) {
    const q = query.toLowerCase().trim();
    if (!q) return [];

    // Score-based fuzzy matching
    return PRODUCTS_DB
      .map(product => {
        const name = product.name.toLowerCase();
        const cat = product.category.toLowerCase();
        let score = 0;

        // Exact match in name
        if (name === q) score += 100;
        // Starts with query
        else if (name.startsWith(q)) score += 80;
        // Contains query as whole word
        else if (name.includes(q)) score += 60;
        // Category match
        if (cat.includes(q)) score += 30;
        // Individual word matching
        const words = q.split(/\s+/);
        const matchedWords = words.filter(w => name.includes(w) || cat.includes(w));
        score += matchedWords.length * 15;

        return { ...product, score };
      })
      .filter(p => p.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8);
  }

  function highlightMatch(text, query) {
    if (!query) return text;
    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return text.replace(regex, '<span class="search-highlight">$1</span>');
  }

  function formatPrice(price) {
    return 'PKR ' + price.toLocaleString();
  }

  // ── Create Suggestion Dropdown for a search input ──
  function createSearchDropdown(input, container) {
    // Create the dropdown element
    const dropdown = document.createElement('div');
    dropdown.className = 'search-suggestions';
    dropdown.id = 'search-dropdown-' + Math.random().toString(36).substr(2, 6);
    container.appendChild(dropdown);

    let activeIndex = -1;
    let currentResults = [];
    let debounceTimer = null;

    function showDropdown() {
      dropdown.classList.add('visible');
    }
    function hideDropdown() {
      dropdown.classList.remove('visible');
      activeIndex = -1;
    }

    function renderSuggestions(query) {
      const q = query.trim();
      dropdown.innerHTML = '';
      activeIndex = -1;

      if (!q) {
        // Show trending / popular searches when input is focused but empty
        dropdown.innerHTML = `
          <div class="search-suggestions-header">
            <i class="fa-solid fa-fire" style="margin-right:5px;color:#f59e0b;"></i> Trending Searches
          </div>
          <div class="search-trending">
            <span class="search-trending-tag" data-query="iPhone Screen">iPhone Screen</span>
            <span class="search-trending-tag" data-query="Samsung Battery">Samsung Battery</span>
            <span class="search-trending-tag" data-query="Charger">Charger</span>
            <span class="search-trending-tag" data-query="Camera Module">Camera Module</span>
            <span class="search-trending-tag" data-query="OLED">OLED</span>
            <span class="search-trending-tag" data-query="Wireless Charging">Wireless Charging</span>
            <span class="search-trending-tag" data-query="Back Glass">Back Glass</span>
          </div>
        `;

        // Tag click handlers
        dropdown.querySelectorAll('.search-trending-tag').forEach(tag => {
          tag.addEventListener('click', () => {
            input.value = tag.dataset.query;
            renderSuggestions(tag.dataset.query);
          });
        });

        showDropdown();
        return;
      }

      currentResults = searchProducts(q);

      if (currentResults.length === 0) {
        dropdown.innerHTML = `
          <div class="search-no-results">
            <i class="fa-solid fa-magnifying-glass"></i>
            <p>No results for "<strong>${q}</strong>"</p>
            <p style="margin-top:6px;font-size:11px;">Try different keywords or browse categories</p>
          </div>
        `;
        showDropdown();
        return;
      }

      // Header
      const header = document.createElement('div');
      header.className = 'search-suggestions-header';
      header.innerHTML = `<i class="fa-solid fa-sparkles" style="margin-right:5px;color:#3b7eff;"></i> ${currentResults.length} result${currentResults.length > 1 ? 's' : ''} found`;
      dropdown.appendChild(header);

      // Result items
      currentResults.forEach((product, idx) => {
        const item = document.createElement('a');
        item.className = 'search-suggestion-item';
        item.href = product.url;
        item.dataset.index = idx;

        item.innerHTML = `
          <div class="search-suggestion-icon">
            <i class="fa-solid ${product.icon}"></i>
          </div>
          <div class="search-suggestion-info">
            <div class="search-suggestion-name">${highlightMatch(product.name, q)}</div>
            <div class="search-suggestion-meta">
              <span class="search-suggestion-category">${product.category}</span>
              <span class="search-suggestion-badge">${product.badge}</span>
            </div>
          </div>
          <div class="search-suggestion-price">${formatPrice(product.price)}</div>
        `;

        item.addEventListener('mouseenter', () => {
          setActiveItem(idx);
        });

        item.addEventListener('click', (e) => {
          e.preventDefault();
          navigateToProduct(product);
        });

        dropdown.appendChild(item);
      });

      // "View All Results" link
      const viewAll = document.createElement('a');
      viewAll.className = 'search-view-all';
      viewAll.href = `products.html?search=${encodeURIComponent(q)}`;
      viewAll.innerHTML = `
        View all results for "${q}" <i class="fa-solid fa-arrow-right" style="font-size:11px;"></i>
      `;
      viewAll.addEventListener('click', (e) => {
        e.preventDefault();
        showToast('Searching', `Showing all results for "${q}"…`, 'info');
        window.location.href = `products.html?search=${encodeURIComponent(q)}`;
      });
      dropdown.appendChild(viewAll);

      showDropdown();
    }

    function setActiveItem(index) {
      const items = dropdown.querySelectorAll('.search-suggestion-item');
      items.forEach(item => item.classList.remove('active'));
      activeIndex = index;
      if (index >= 0 && index < items.length) {
        items[index].classList.add('active');
        items[index].scrollIntoView({ block: 'nearest' });
      }
    }

    function navigateToProduct(product) {
      hideDropdown();
      showToast('Opening', `Loading "${product.name}"…`, 'info');
      window.location.href = product.url;
    }

    // ── Event Listeners ──

    // Debounced input
    input.addEventListener('input', () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        renderSuggestions(input.value);
      }, 150);
    });

    // Focus — show trending or results
    input.addEventListener('focus', () => {
      renderSuggestions(input.value);
    });

    // Keyboard navigation
    input.addEventListener('keydown', (e) => {
      const items = dropdown.querySelectorAll('.search-suggestion-item');
      const isVisible = dropdown.classList.contains('visible');

      if (!isVisible) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const next = activeIndex + 1;
        if (next < items.length) setActiveItem(next);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prev = activeIndex - 1;
        if (prev >= 0) setActiveItem(prev);
        else { activeIndex = -1; items.forEach(i => i.classList.remove('active')); }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (activeIndex >= 0 && currentResults[activeIndex]) {
          navigateToProduct(currentResults[activeIndex]);
        } else {
          // Perform full search
          const query = input.value.trim();
          if (query) {
            hideDropdown();
            showToast('Searching', `Looking for "${query}"…`, 'info');
            window.location.href = `products.html?search=${encodeURIComponent(query)}`;
          }
        }
      } else if (e.key === 'Escape') {
        hideDropdown();
        input.blur();
      }
    });

    // Close on click outside
    document.addEventListener('click', (e) => {
      if (!container.contains(e.target)) {
        hideDropdown();
      }
    });

    return { hideDropdown, renderSuggestions };
  }

  function initSearch() {
    // ── Navbar search ──
    const navSearchInput = $('.navbar .search-input');
    const navSearchContainer = $('.navbar .search-container');

    if (navSearchInput && navSearchContainer) {
      createSearchDropdown(navSearchInput, navSearchContainer);
    }

    // ── Hero search bar ──
    const heroSearchInput = $('.hero .search-bar input');
    const heroSearchContainer = $('.hero .search-bar');

    if (heroSearchInput && heroSearchContainer) {
      createSearchDropdown(heroSearchInput, heroSearchContainer);
    }

    // ── On products page — pre-fill search from URL & filter ──
    const params = new URLSearchParams(window.location.search);
    const searchTerm = params.get('search');
    if (searchTerm) {
      const input = navSearchInput || heroSearchInput;
      if (input) input.value = searchTerm;
      filterProductsBySearch(searchTerm);
    }
  }

  function filterProductsBySearch(query) {
    const q = query.toLowerCase();
    let visibleCount = 0;
    $$('.product-card').forEach(card => {
      const name = ($(`.card-name`, card)?.textContent || '').toLowerCase();
      const cat = ($(`.card-category`, card)?.textContent || '').toLowerCase();
      const match = name.includes(q) || cat.includes(q);
      const wrapper = card.closest('a') || card;
      wrapper.style.display = match ? '' : 'none';
      if (match) visibleCount++;
    });

    // Update page title if on products page
    const pageTitle = $('.page-title');
    if (pageTitle && query) {
      pageTitle.innerHTML = `Search: "<span style="color:#3b7eff;">${query}</span>" <span style="font-size:16px;color:#6b7a92;font-weight:400;">(${visibleCount} results)</span>`;
    }
  }


  /* ─────────────────────────────────────────────
     5.  SHOPPING CART SYSTEM (localStorage)
  ───────────────────────────────────────────── */
  function getCart() {
    try { return JSON.parse(localStorage.getItem('malak_cart') || '[]'); }
    catch { return []; }
  }
  function saveCart(cart) { localStorage.setItem('malak_cart', JSON.stringify(cart)); }

  function updateCartBadge() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    $$('.icon-link').forEach(link => {
      const icon = $('i', link);
      if (icon && icon.classList.contains('fa-cart-shopping')) {
        let badge = $('.cart-badge', link);
        if (totalItems > 0) {
          if (!badge) {
            badge = document.createElement('span');
            badge.className = 'cart-badge';
            Object.assign(badge.style, {
              position: 'absolute',
              top: '-4px',
              right: '-4px',
              background: 'linear-gradient(135deg, #ef4444, #dc2626)',
              color: '#fff',
              fontSize: '10px',
              fontWeight: '700',
              borderRadius: '50%',
              minWidth: '18px',
              height: '18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0 4px',
              boxShadow: '0 2px 8px rgba(239,68,68,0.4)',
            });
            link.style.position = 'relative';
            link.appendChild(badge);
          }
          badge.textContent = totalItems;
          // Bounce animation
          badge.style.animation = 'none';
          requestAnimationFrame(() => badge.style.animation = 'cartBounce 0.4s ease');
        } else if (badge) {
          badge.remove();
        }
      }
    });
  }

  function addToCart(name, price) {
    const cart = getCart();
    const existing = cart.find(item => item.name === name);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ name, price, qty: 1 });
    }
    saveCart(cart);
    updateCartBadge();
  }

  // Inject cart bounce animation
  const cartStyle = document.createElement('style');
  cartStyle.textContent = `
    @keyframes cartBounce {
      0% { transform: scale(1); }
      30% { transform: scale(1.5); }
      50% { transform: scale(0.9); }
      100% { transform: scale(1); }
    }
  `;
  document.head.appendChild(cartStyle);


  /* ─────────────────────────────────────────────
     6.  WISHLIST SYSTEM
  ───────────────────────────────────────────── */
  function getWishlist() {
    try { return JSON.parse(localStorage.getItem('malak_wishlist') || '[]'); }
    catch { return []; }
  }
  function saveWishlist(list) { localStorage.setItem('malak_wishlist', JSON.stringify(list)); }

  function initWishlist() {
    $$('.wishlist-btn').forEach(btn => {
      const card = btn.closest('.product-card');
      const name = card ? ($('.card-name', card)?.textContent || '') : '';

      // Restore state from localStorage
      const wishlist = getWishlist();
      const icon = $('i', btn);
      if (wishlist.includes(name) && icon) {
        icon.classList.replace('fa-regular', 'fa-solid');
        btn.style.color = '#ef4444';
        btn.style.borderColor = 'rgba(239,68,68,0.3)';
        btn.style.background = 'rgba(239,68,68,0.1)';
      }

      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const icon = $('i', btn);
        if (!icon) return;

        const isWished = icon.classList.contains('fa-solid');
        icon.classList.toggle('fa-solid', !isWished);
        icon.classList.toggle('fa-regular', isWished);
        btn.style.color = isWished ? '' : '#ef4444';
        btn.style.borderColor = isWished ? '' : 'rgba(239,68,68,0.3)';
        btn.style.background = isWished ? '' : 'rgba(239,68,68,0.1)';

        // Persist
        let wishlist = getWishlist();
        if (!isWished) {
          if (!wishlist.includes(name)) wishlist.push(name);
          showToast('Added to Wishlist', `"${name}" saved to your wishlist.`, 'success');
        } else {
          wishlist = wishlist.filter(n => n !== name);
          showToast('Removed', `"${name}" removed from wishlist.`, 'info');
        }
        saveWishlist(wishlist);

        // Pulse animation
        btn.style.transform = 'scale(1.3)';
        setTimeout(() => btn.style.transform = 'scale(1)', 300);
      });
    });
  }


  /* ─────────────────────────────────────────────
     7.  ADD TO CART BUTTONS
  ───────────────────────────────────────────── */
  function initAddToCart() {
    $$('.add-btn, #main-add-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (btn.classList.contains('just-added')) return;

        // Try to find product name and price from the card
        const card = btn.closest('.product-card') || btn.closest('.product-info-section');
        let name = 'Product';
        let price = 0;

        if (card) {
          const nameEl = $('.card-name', card) || $('.pd-title', card);
          const priceEl = $('.card-price', card) || $('.pd-price', card);
          if (nameEl) name = nameEl.textContent.trim();
          if (priceEl) {
            const priceText = priceEl.textContent.replace(/[^0-9]/g, '');
            price = parseInt(priceText) || 0;
          }
        }

        // Get quantity if on product detail page
        const qtyInput = $('#qty-val');
        const qty = qtyInput ? parseInt(qtyInput.value) || 1 : 1;

        // Add to cart
        for (let i = 0; i < qty; i++) addToCart(name, price);

        const originalHTML = btn.innerHTML;
        const originalBg = btn.style.background || '';

        btn.innerHTML = '<i class="fa-solid fa-check"></i> Added!';
        btn.style.background = '#16a34a';
        btn.classList.add('just-added');

        showToast('Added to Cart', `${qty > 1 ? qty + 'x ' : ''}"${name}" added to your cart.`, 'success');

        setTimeout(() => {
          btn.innerHTML = originalHTML;
          btn.style.background = originalBg;
          btn.classList.remove('just-added');
        }, 2000);
      });
    });
  }


  /* ─────────────────────────────────────────────
     8.  FEATURED COLLECTION TABS (index.html)
  ───────────────────────────────────────────── */
  function initFCTabs() {
    const tabs = $$('.fc-tab');
    const cards = $$('.fc-grid .product-card');
    if (!tabs.length || !cards.length) return;

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const filter = tab.textContent.trim().toLowerCase();

        cards.forEach((card, i) => {
          const category = ($('.card-category', card)?.textContent || '').toLowerCase();
          let visible = false;

          if (filter === 'all') {
            visible = true;
          } else if (filter === 'screens') {
            visible = category.includes('lcd') || category.includes('display');
          } else if (filter === 'batteries') {
            visible = category.includes('battery');
          } else if (filter === 'chargers') {
            visible = category.includes('charger');
          } else if (filter === 'cameras') {
            visible = category.includes('camera');
          } else if (filter === 'accessories') {
            visible = category.includes('accessor') || category.includes('back cover');
          } else {
            visible = category.includes(filter);
          }

          card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
          if (visible) {
            card.style.display = '';
            // Staggered animation
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, i * 50);
          } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(10px)';
            setTimeout(() => { card.style.display = 'none'; }, 300);
          }
        });
      });
    });
  }


  /* ─────────────────────────────────────────────
     9.  PRODUCTS PAGE — Sidebar Filters
  ───────────────────────────────────────────── */
  function initProductFilters() {
    const sidebar = $('.products-sidebar');
    if (!sidebar) return;

    const categoryChecks = $$('.filter-section:nth-child(2) input[type="checkbox"]', sidebar);
    const brandChecks = $$('.filter-section:nth-child(3) input[type="checkbox"]', sidebar);

    function applyFilters() {
      const selectedCategories = [];
      const selectedBrands = [];

      categoryChecks.forEach(cb => {
        if (cb.checked) {
          const label = cb.closest('label')?.textContent.replace(/\(\d+\)/g, '').trim().toLowerCase();
          if (label) selectedCategories.push(label);
        }
      });

      brandChecks.forEach(cb => {
        if (cb.checked) {
          const label = cb.closest('label')?.textContent.replace(/\(\d+\)/g, '').trim().toLowerCase();
          if (label) selectedBrands.push(label);
        }
      });

      $$('.products-grid .product-card').forEach(card => {
        const name = ($('.card-name', card)?.textContent || '').toLowerCase();
        const cat = ($('.card-category', card)?.textContent || '').toLowerCase();

        let catMatch = selectedCategories.length === 0 ||
          selectedCategories.some(sc => cat.includes(sc) || sc.includes(cat.split('/')[0].trim()));
        let brandMatch = selectedBrands.length === 0 ||
          selectedBrands.some(sb => name.includes(sb));

        const wrapper = card.closest('a') || card;
        wrapper.style.display = (catMatch && brandMatch) ? '' : 'none';
      });

      updateActiveFilters();
    }

    [...categoryChecks, ...brandChecks].forEach(cb => {
      cb.addEventListener('change', applyFilters);
    });

    // Active filters display
    function updateActiveFilters() {
      const container = $('.active-filters');
      if (!container) return;
      container.innerHTML = '';

      [...categoryChecks, ...brandChecks].forEach(cb => {
        if (cb.checked) {
          const label = cb.closest('label')?.textContent.replace(/\(\d+\)/g, '').trim();
          if (!label) return;
          const tag = document.createElement('div');
          tag.className = 'filter-tag';
          tag.innerHTML = `${label} <i class="fa-solid fa-xmark"></i>`;
          tag.querySelector('i').addEventListener('click', () => {
            cb.checked = false;
            applyFilters();
          });
          container.appendChild(tag);
        }
      });

      if (container.children.length > 0) {
        const clearBtn = document.createElement('button');
        clearBtn.className = 'clear-filters-btn';
        clearBtn.textContent = 'Clear All';
        clearBtn.addEventListener('click', () => {
          [...categoryChecks, ...brandChecks].forEach(cb => cb.checked = false);
          applyFilters();
        });
        container.appendChild(clearBtn);
      }
    }

    // Clear filters button
    const clearBtn = $('.clear-filters-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        [...categoryChecks, ...brandChecks].forEach(cb => cb.checked = false);
        applyFilters();
      });
    }
  }


  /* ─────────────────────────────────────────────
     10.  PRICE FILTER
  ───────────────────────────────────────────── */
  function applyPriceFilter() {
    const minInput = $('#price-min');
    const maxInput = $('#price-max');
    if (!minInput || !maxInput) return;

    const min = +minInput.value || 0;
    const max = +maxInput.value || Infinity;

    let visibleCount = 0;
    $$('.product-card').forEach(card => {
      const priceText = ($('.card-price', card)?.textContent || '').replace(/[^0-9]/g, '');
      const p = parseInt(priceText) || 0;
      const visible = (p >= min && p <= max);
      const wrapper = card.closest('a') || card;
      wrapper.style.display = visible ? '' : 'none';
      if (visible) visibleCount++;
    });

    showToast(
      'Filter Applied',
      `Showing ${visibleCount} items between PKR ${min.toLocaleString()} – PKR ${max === Infinity ? '∞' : max.toLocaleString()}`,
      'info'
    );
  }
  window.applyPriceFilter = applyPriceFilter;


  /* ─────────────────────────────────────────────
     11.  PRODUCTS PAGE — Sorting
  ───────────────────────────────────────────── */
  function initSorting() {
    const sortSelect = $('.sort-select');
    if (!sortSelect) return;

    sortSelect.addEventListener('change', () => {
      const grid = $('.products-grid');
      if (!grid) return;

      const items = $$('.products-grid > a, .products-grid > .product-card');
      const sorted = [...items];

      const getPrice = (el) => {
        const card = el.classList.contains('product-card') ? el : $('.product-card', el);
        const priceText = ($('.card-price', card)?.textContent || '').replace(/[^0-9]/g, '');
        return parseInt(priceText) || 0;
      };

      const getName = (el) => {
        const card = el.classList.contains('product-card') ? el : $('.product-card', el);
        return ($('.card-name', card)?.textContent || '').trim();
      };

      switch (sortSelect.value) {
        case 'Price: Low to High':
          sorted.sort((a, b) => getPrice(a) - getPrice(b));
          break;
        case 'Price: High to Low':
          sorted.sort((a, b) => getPrice(b) - getPrice(a));
          break;
        case 'Newest Arrivals':
          sorted.reverse();
          break;
        case 'Best Selling':
          // Sort by review count (higher first)
          sorted.sort((a, b) => {
            const getReviews = (el) => {
              const card = el.classList.contains('product-card') ? el : $('.product-card', el);
              const text = ($('.rating-count', card)?.textContent || '0');
              return parseInt(text.replace(/[^0-9]/g, '')) || 0;
            };
            return getReviews(b) - getReviews(a);
          });
          break;
        default: break; // "Featured" — keep original order
      }

      // Re-append in new order with animation
      sorted.forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(15px)';
        grid.appendChild(el);
        setTimeout(() => {
          el.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        }, i * 60);
      });

      showToast('Sorted', `Products sorted by "${sortSelect.value}"`, 'info');
    });
  }


  /* ─────────────────────────────────────────────
     12.  PRODUCTS PAGE — Grid / List View Toggle
  ───────────────────────────────────────────── */
  function initViewToggle() {
    const gridBtn = $('#grid-view-btn');
    const listBtn = $('#list-view-btn');
    const grid = $('.products-grid');
    if (!gridBtn || !listBtn || !grid) return;

    // Inject list view styles
    const listCSS = document.createElement('style');
    listCSS.textContent = `
      .products-grid.list-view {
        grid-template-columns: 1fr !important;
      }
      .products-grid.list-view .product-card {
        flex-direction: row !important;
        max-width: 100% !important;
      }
      .products-grid.list-view .card-image {
        width: 200px !important;
        min-height: 180px !important;
        max-height: 180px !important;
        border-radius: 12px 0 0 12px !important;
      }
      .products-grid.list-view .card-body {
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: center;
      }
      .products-grid.list-view a {
        width: 100%;
      }
    `;
    document.head.appendChild(listCSS);

    function setView(view) {
      if (view === 'list') {
        grid.classList.add('list-view');
        listBtn.classList.add('active');
        gridBtn.classList.remove('active');
      } else {
        grid.classList.remove('list-view');
        gridBtn.classList.add('active');
        listBtn.classList.remove('active');
      }
    }

    gridBtn.addEventListener('click', () => setView('grid'));
    listBtn.addEventListener('click', () => setView('list'));

    // Make global
    window.setGridView = () => setView('grid');
    window.setListView = () => setView('list');
  }


  /* ─────────────────────────────────────────────
     13.  PAGINATION
  ───────────────────────────────────────────── */
  function initPagination() {
    const pageBtns = $$('.pagination .page-btn');
    if (!pageBtns.length) return;

    pageBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        pageBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Scroll to top of products
        const content = $('.products-content');
        if (content) {
          content.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }


  /* ─────────────────────────────────────────────
     14.  PRODUCT DETAIL — Gallery
  ───────────────────────────────────────────── */
  function initGallery() {
    const mainImg = $('#main-product-img');
    if (!mainImg) return;

    // Initialize zoom on hover
    const container = mainImg.closest('.main-image-container');
    if (container) {
      container.style.overflow = 'hidden';
      container.style.cursor = 'zoom-in';

      container.addEventListener('mousemove', (e) => {
        const rect = container.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        mainImg.style.transformOrigin = `${x}% ${y}%`;
        mainImg.style.transform = 'scale(1.8)';
        mainImg.style.transition = 'transform 0.1s ease';
      });

      container.addEventListener('mouseleave', () => {
        mainImg.style.transform = 'scale(1)';
        mainImg.style.transition = 'transform 0.4s ease';
      });
    }

    // Thumbnail click
    $$('.thumb-item').forEach(thumb => {
      thumb.addEventListener('click', () => {
        const img = $('img', thumb);
        if (!img) return;
        mainImg.src = img.src;
        mainImg.style.opacity = '0';
        setTimeout(() => { mainImg.style.opacity = '1'; }, 50);
        $$('.thumb-item').forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
      });
    });
  }

  // Make globally accessible for inline onclick
  window.changeImage = function(src, element) {
    const mainImg = $('#main-product-img');
    if (mainImg) {
      mainImg.src = src;
      mainImg.style.opacity = '0';
      setTimeout(() => { mainImg.style.opacity = '1'; }, 50);
    }
    $$('.thumb-item').forEach(t => t.classList.remove('active'));
    if (element) element.classList.add('active');
  };


  /* ─────────────────────────────────────────────
     15.  PRODUCT DETAIL — Quantity
  ───────────────────────────────────────────── */
  function initQuantity() {
    const qtyVal = $('#qty-val');
    if (!qtyVal) return;

    window.updateQty = function(change) {
      let val = parseInt(qtyVal.value || '1') + change;
      if (val < 1) val = 1;
      if (val > 99) val = 99;
      qtyVal.value = val;

      // Pulse animation  
      qtyVal.style.transform = 'scale(1.2)';
      setTimeout(() => { qtyVal.style.transform = 'scale(1)'; }, 200);
    };
  }


  /* ─────────────────────────────────────────────
     16.  PRODUCT DETAIL — Tabs
  ───────────────────────────────────────────── */
  function initProductTabs() {
    const tabs = $$('.pd-tab');
    if (!tabs.length) return;

    window.openTab = function(evt, tabName) {
      $$('.pd-tab-panel').forEach(el => {
        el.classList.remove('active');
        el.style.opacity = '0';
      });
      tabs.forEach(el => el.classList.remove('active'));

      const panel = document.getElementById(tabName);
      if (panel) {
        panel.classList.add('active');
        setTimeout(() => { panel.style.opacity = '1'; }, 50);
      }
      if (evt && evt.currentTarget) evt.currentTarget.classList.add('active');
    };
  }


  /* ─────────────────────────────────────────────
     17.  PRODUCT DETAIL — Wishlist
  ───────────────────────────────────────────── */
  function initPDWishlist() {
    const btn = $('.pd-wishlist');
    if (!btn) return;

    const productTitle = $('.pd-title')?.textContent || 'Product';

    btn.addEventListener('click', () => {
      const icon = $('i', btn);
      if (!icon) return;

      const isWished = icon.classList.contains('fa-solid');
      icon.classList.toggle('fa-solid', !isWished);
      icon.classList.toggle('fa-regular', isWished);
      btn.style.color = isWished ? '' : '#ef4444';
      btn.style.borderColor = isWished ? '' : 'rgba(239,68,68,0.3)';
      btn.style.background = isWished ? '' : 'rgba(239,68,68,0.1)';

      let wishlist = getWishlist();
      if (!isWished) {
        if (!wishlist.includes(productTitle)) wishlist.push(productTitle);
        showToast('Added to Wishlist', `"${productTitle}" saved!`, 'success');
      } else {
        wishlist = wishlist.filter(n => n !== productTitle);
        showToast('Removed', `"${productTitle}" removed from wishlist.`, 'info');
      }
      saveWishlist(wishlist);

      btn.style.transform = 'scale(1.2)';
      setTimeout(() => { btn.style.transform = 'scale(1)'; }, 300);
    });
  }


  /* ─────────────────────────────────────────────
     18.  SCROLL ANIMATIONS (Intersection Observer)
  ───────────────────────────────────────────── */
  function initScrollAnimations() {
    const animationCSS = document.createElement('style');
    animationCSS.textContent = `
      .scroll-reveal {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1);
      }
      .scroll-reveal.revealed {
        opacity: 1;
        transform: translateY(0);
      }
    `;
    document.head.appendChild(animationCSS);

    // Add scroll-reveal class to sections
    const sections = [
      '.spotlight', '.promo', '.services', '.categories',
      '.parts-finder-section', '.featured-collection-section',
      '.products-layout', '.product-detail-layout'
    ];

    sections.forEach(sel => {
      const el = $(sel);
      if (el) el.classList.add('scroll-reveal');
    });

    // Also animate individual cards with stagger
    $$('.product-card, .service-card, .category-card, .promo-card').forEach((card, i) => {
      card.classList.add('scroll-reveal');
      card.style.transitionDelay = `${(i % 6) * 0.08}s`;
    });

    // Observe
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    $$('.scroll-reveal').forEach(el => observer.observe(el));
  }


  /* ─────────────────────────────────────────────
     19.  LAZY LOADING IMAGES
  ───────────────────────────────────────────── */
  function initLazyLoading() {
    // Skip loading="lazy" for hero image (above fold)
    $$('img').forEach(img => {
      if (!img.closest('.hero') && !img.hasAttribute('loading')) {
        img.setAttribute('loading', 'lazy');
      }
    });

    // Smooth fade on load
    $$('.card-image img, .product-gallery img').forEach(img => {
      if (img.complete) return;
      img.style.opacity = '0';
      img.style.transition = 'opacity 0.4s ease';
      img.addEventListener('load', () => { img.style.opacity = '1'; }, { once: true });
    });
  }


  /* ─────────────────────────────────────────────
     20.  BACK TO TOP BUTTON
  ───────────────────────────────────────────── */
  function initBackToTop() {
    const btn = document.createElement('button');
    btn.id = 'back-to-top';
    btn.setAttribute('aria-label', 'Back to top');
    btn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
    Object.assign(btn.style, {
      position: 'fixed',
      bottom: '30px',
      left: '30px',
      width: '48px',
      height: '48px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, #2a66de, #3b7eff)',
      color: '#fff',
      border: 'none',
      fontSize: '18px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 8px 24px rgba(42,102,222,0.4)',
      zIndex: '9999',
      opacity: '0',
      transform: 'translateY(20px) scale(0.8)',
      transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
      pointerEvents: 'none',
    });

    document.body.appendChild(btn);

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Hover effect
    btn.addEventListener('mouseenter', () => {
      btn.style.transform = 'translateY(-3px) scale(1.1)';
      btn.style.boxShadow = '0 12px 30px rgba(42,102,222,0.6)';
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translateY(0) scale(1)';
      btn.style.boxShadow = '0 8px 24px rgba(42,102,222,0.4)';
    });

    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        btn.style.opacity = '1';
        btn.style.transform = 'translateY(0) scale(1)';
        btn.style.pointerEvents = 'auto';
      } else {
        btn.style.opacity = '0';
        btn.style.transform = 'translateY(20px) scale(0.8)';
        btn.style.pointerEvents = 'none';
      }
    }, { passive: true });
  }


  /* ─────────────────────────────────────────────
     21.  PROMO CODE COPY (index.html)
  ───────────────────────────────────────────── */
  function initPromoCodes() {
    $$('.promo-code').forEach(code => {
      code.style.cursor = 'pointer';
      code.title = 'Click to copy code';

      code.addEventListener('click', () => {
        const text = code.textContent.replace('CODE:', '').trim();
        navigator.clipboard.writeText(text).then(() => {
          showToast('Copied!', `Promo code "${text}" copied to clipboard.`, 'success');
          code.style.transform = 'scale(1.05)';
          setTimeout(() => { code.style.transform = 'scale(1)'; }, 300);
        }).catch(() => {
          showToast('Copy Failed', 'Could not copy code. Please copy it manually.', 'error');
        });
      });
    });
  }


  /* ─────────────────────────────────────────────
     22.  CATEGORY CARDS NAVIGATION (index.html)
  ───────────────────────────────────────────── */
  function initCategoryCards() {
    $$('.category-card').forEach(card => {
      card.style.cursor = 'pointer';
      card.addEventListener('click', () => {
        window.location.href = 'products.html';
      });
    });
  }


  /* ─────────────────────────────────────────────
     23.  SPOTLIGHT BUTTONS (index.html)
  ───────────────────────────────────────────── */
  function initSpotlight() {
    const buyBtn = $('.btn-buy');
    const learnBtn = $('.btn-learn');

    if (buyBtn) {
      buyBtn.addEventListener('click', () => {
        addToCart('iPhone 15 PRO OLED SCREEN', 45000);
        showToast('Added to Cart', 'iPhone 15 PRO OLED Screen added!', 'success');
        buyBtn.innerHTML = '<i class="fa-solid fa-check"></i> Added!';
        buyBtn.style.background = '#16a34a';
        setTimeout(() => {
          buyBtn.innerHTML = 'Buy Now - PKR 45,000';
          buyBtn.style.background = '';
        }, 2000);
      });
    }

    if (learnBtn) {
      learnBtn.addEventListener('click', () => {
        window.location.href = 'product-detail.html';
      });
    }
  }


  /* ─────────────────────────────────────────────
     24.  PARTS FINDER (index.html)
  ───────────────────────────────────────────── */
  function initPartsFinder() {
    const searchBtn = $('.pf-search-btn');
    if (!searchBtn) return;

    // Dynamic model options based on brand selection
    const brandSelect = $$('.parts-finder-section .filter-select')[0];
    const seriesSelect = $$('.parts-finder-section .filter-select')[1];
    const modelSelect = $$('.parts-finder-section .filter-select')[2];

    const seriesData = {
      'Apple': ['iPhone 15 Series', 'iPhone 14 Series', 'iPhone 13 Series', 'iPhone 12 Series', 'iPhone SE Series'],
      'Samsung': ['Galaxy S Series', 'Galaxy A Series', 'Galaxy Z Series', 'Galaxy Note Series'],
      'Huawei': ['P Series', 'Mate Series', 'Nova Series'],
      'Xiaomi': ['Redmi Note Series', 'Poco Series', 'Mi Series'],
      'OnePlus': ['OnePlus 12 Series', 'OnePlus 11 Series', 'OnePlus Nord Series'],
      'Google': ['Pixel 9 Series', 'Pixel 8 Series', 'Pixel 7 Series'],
      'Sony': ['Xperia 1 Series', 'Xperia 5 Series', 'Xperia 10 Series'],
    };

    if (brandSelect && seriesSelect) {
      brandSelect.addEventListener('change', () => {
        const brand = brandSelect.value;
        seriesSelect.innerHTML = '<option value="">Choose Series</option>';
        if (seriesData[brand]) {
          seriesData[brand].forEach(s => {
            const opt = document.createElement('option');
            opt.textContent = s;
            seriesSelect.appendChild(opt);
          });
        }
      });
    }

    searchBtn.addEventListener('click', () => {
      showToast('Searching', 'Finding matching parts…', 'info');
      setTimeout(() => {
        window.location.href = 'products.html';
      }, 800);
    });
  }


  /* ─────────────────────────────────────────────
     25.  PRODUCT CARD HOVER EFFECTS
  ───────────────────────────────────────────── */
  function initCardHoverEffects() {
    $$('.product-card').forEach(card => {
      card.addEventListener('mouseenter', () => {
        card.style.transition = 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
        card.style.transform = 'translateY(-6px)';
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
      });
    });
  }


  /* ─────────────────────────────────────────────
     26.  COUNTER ANIMATION (Services section stats)
  ───────────────────────────────────────────── */
  function initCounterAnimation() {
    // If there are any numeric stats on the page
    $$('.stat-number').forEach(el => {
      const target = parseInt(el.textContent.replace(/[^0-9]/g, ''));
      if (!target) return;

      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            let current = 0;
            const step = target / 50;
            const timer = setInterval(() => {
              current += step;
              if (current >= target) {
                el.textContent = target.toLocaleString();
                clearInterval(timer);
              } else {
                el.textContent = Math.floor(current).toLocaleString();
              }
            }, 30);
            observer.unobserve(el);
          }
        });
      }, { threshold: 0.5 });

      observer.observe(el);
    });
  }


  /* ─────────────────────────────────────────────
     27.  SMOOTH ANCHOR SCROLLING
  ───────────────────────────────────────────── */
  function initSmoothScroll() {
    $$('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (href === '#') return; // skip placeholder links
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }


  /* ─────────────────────────────────────────────
     28.  KEYBOARD ACCESSIBILITY
  ───────────────────────────────────────────── */
  function initAccessibility() {
    // Allow Enter/Space to trigger buttons styled as divs
    $$('.category-card, .promo-card, .service-card').forEach(card => {
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          card.click();
        }
      });
    });

    // Escape to close dropdowns
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        $$('.categories-dropdown').forEach(dd => {
          dd.style.opacity = '0';
          dd.style.visibility = 'hidden';
        });
        const navItems = $('.navbar-items');
        if (navItems) navItems.classList.remove('mobile-open');
      }
    });
  }


  /* ─────────────────────────────────────────────
     29.  PRELOADER
  ───────────────────────────────────────────── */
  function initPreloader() {
    const preloader = document.createElement('div');
    preloader.id = 'preloader';
    Object.assign(preloader.style, {
      position: 'fixed',
      inset: '0',
      background: '#060d1a',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: '99999',
      transition: 'opacity 0.5s ease',
    });

    preloader.innerHTML = `
      <div style="text-align:center;">
        <div style="
          width:50px;height:50px;border:3px solid rgba(59,126,255,0.2);
          border-top-color:#3b7eff;border-radius:50%;
          animation: preloaderSpin 0.8s linear infinite;
          margin:0 auto 16px;
        "></div>
        <div style="font-family:'Montserrat',sans-serif;font-weight:900;font-size:22px;letter-spacing:0.1em;color:#fff;">
          MALAK <span style="font-weight:400;opacity:0.7;letter-spacing:0.2em;">MOBILE</span>
        </div>
      </div>
    `;

    const spinCSS = document.createElement('style');
    spinCSS.textContent = `@keyframes preloaderSpin { to { transform: rotate(360deg); } }`;
    document.head.appendChild(spinCSS);

    document.body.prepend(preloader);

    window.addEventListener('load', () => {
      setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => preloader.remove(), 500);
      }, 400);
    });
  }


  /* ─────────────────────────────────────────────
     30.  INITIALIZE EVERYTHING
  ───────────────────────────────────────────── */
  function init() {
    initPreloader();
    initNavbar();
    initMobileMenu();
    initSearch();
    updateCartBadge();
    initWishlist();
    initAddToCart();
    initFCTabs();
    initProductFilters();
    initSorting();
    initViewToggle();
    initPagination();
    initGallery();
    initQuantity();
    initProductTabs();
    initPDWishlist();
    initScrollAnimations();
    initLazyLoading();
    initBackToTop();
    initPromoCodes();
    initCategoryCards();
    initSpotlight();
    initPartsFinder();
    initCardHoverEffects();
    initCounterAnimation();
    initSmoothScroll();
    initAccessibility();
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
