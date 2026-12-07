(() => {
  'use strict';

  const DATA = window.BAITONG_DATA;
  const STORAGE_KEYS = {
    lang: 'baitong_redmond_lang_v1',
    picks: 'baitong_redmond_picks_v1',
    notesEnabled: 'baitong_redmond_notes_enabled_v1'
  };

  function loadNotesEnabled() {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get('notes') || '').toLowerCase();
      if (q === 'on' || q === '1' || q === 'true') {
        localStorage.setItem(STORAGE_KEYS.notesEnabled, 'true');
        return true;
      }
      if (q === 'off' || q === '0' || q === 'false') {
        localStorage.setItem(STORAGE_KEYS.notesEnabled, 'false');
        return false;
      }
      const saved = localStorage.getItem(STORAGE_KEYS.notesEnabled);
      if (saved === 'true') return true;
      if (saved === 'false') return false;
    } catch {
      // Ignore storage/URL errors
    }
    return Boolean(DATA.features && DATA.features.tableNotesDefault);
  }

  function saveNotesEnabled(val) {
    try {
      localStorage.setItem(STORAGE_KEYS.notesEnabled, String(Boolean(val)));
    } catch {
      // Ignore quota errors
    }
  }

  const state = {
    lang: localStorage.getItem(STORAGE_KEYS.lang) || 'en',
    activeCategoryId: null,
    activeFilter: 'all',
    notesEnabled: loadNotesEnabled(),
    picks: loadPicks(),
    serverMode: false,
    modalDish: null,
    modalSelection: {
      sizeIndex: 0,
      proteinIndex: 0,
      addonIds: [],
      spice: 2
    },
    lightbox: {
      items: [],
      index: 0,
      zoomed: false,
      touchStartX: null
    },
    deferredInstallPrompt: null,
    toastTimer: null
  };

  function loadPicks() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.picks);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function savePicks() {
    try {
      localStorage.setItem(STORAGE_KEYS.picks, JSON.stringify(state.picks));
    } catch {
      // Ignore quota errors
    }
  }

  function t(key) {
    return (DATA.i18n[state.lang] && DATA.i18n[state.lang][key]) || DATA.i18n.en[key] || key;
  }

  function money(val) {
    if (typeof val !== 'number' || Number.isNaN(val)) return '';
    return `$${val.toFixed(2)}`;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getCategoryItems(cat) {
    if (cat.sections) {
      return cat.sections.flatMap((s) => s.items);
    }
    return cat.items || [];
  }

  function getAllItemsWithCategory() {
    const out = [];
    DATA.categories.forEach((cat) => {
      if (cat.combos) {
        cat.combos.forEach((combo) => {
          out.push({
            cat,
            item: {
              id: combo.id,
              image: combo.image,
              name: combo.name.en,
              thName: combo.name.th,
              desc: combo.desc[state.lang] || combo.desc.en,
              price: combo.price,
              sizes: combo.sizes,
              allowSpice: combo.allowSpice,
              badge: 'COMBO'
            }
          });
        });
      }
      getCategoryItems(cat).forEach((item) => out.push({ cat, item }));
    });
    return out;
  }

  function getDishPriceSummary(item) {
    if (item.priceLabel) return item.priceLabel;
    if (item.sizes && item.sizes.length) {
      if (item.sizes.length === 2 && item.sizes[0].label.includes('(S)') && item.sizes[1].label.includes('(L)')) {
        return `<span class="dish-price-multi">S ${money(item.sizes[0].price)} · L ${money(item.sizes[1].price)}</span>`;
      }
      const prices = item.sizes.map((s) => s.price);
      const min = Math.min(...prices);
      const max = Math.max(...prices);
      return min === max ? money(min) : `${money(min)} – ${money(max)}`;
    }
    return money(item.price);
  }

  function getDishProteins(item) {
    if (item.proteins) return item.proteins;
    if (item.standardProteins) return DATA.restaurant.proteinAddons;
    return null;
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => el.classList.add('hidden'), 2000);
  }

  /* ========================================================================
     Internationalization
     ======================================================================== */
  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });
    const searchInput = document.getElementById('global-search-input');
    if (searchInput) searchInput.placeholder = t('searchPlaceholder');
    const langSelect = document.getElementById('lang-select');
    if (langSelect) langSelect.value = state.lang;
  }

  /* ========================================================================
     Render Home Categories
     ======================================================================== */
  function renderHome() {
    const grid = document.getElementById('category-grid');
    grid.innerHTML = DATA.categories.map((cat) => {
      const count = getCategoryItems(cat).length + (cat.combos ? cat.combos.length : 0);
      const title = cat.name[state.lang] || cat.name.en;
      const sub = cat.subtitle[state.lang] || cat.subtitle.en;
      const timeBadge = cat.timeBadge ? `<span class="meta-pill meta-pill-time">${escapeHtml(cat.timeBadge[state.lang] || cat.timeBadge.en)}</span>` : '';

      return `
        <button class="category-card" type="button" role="listitem" data-cat-id="${cat.id}">
          <img class="category-card-bg" src="${cat.image}" alt="" loading="lazy" />
          <span class="category-card-scrim" aria-hidden="true"></span>
          <div class="category-card-content">
            <h2 class="category-card-title">${escapeHtml(title)}</h2>
            <p class="category-card-sub">${escapeHtml(sub)}</p>
            <div class="category-card-meta">
              <span class="meta-pill">${count} ${escapeHtml(t('itemsUnit'))}</span>
              ${timeBadge}
            </div>
          </div>
        </button>
      `;
    }).join('');

    grid.querySelectorAll('.category-card').forEach((btn) => {
      btn.addEventListener('click', () => openCategory(btn.dataset.catId, true));
    });
  }

  /* ========================================================================
     Category Detail View
     ======================================================================== */
  function openCategory(catId, pushHash = true) {
    const cat = DATA.categories.find((c) => c.id === catId);
    if (!cat) return;

    state.activeCategoryId = catId;
    state.activeFilter = 'all';

    document.getElementById('home-view').classList.add('hidden');
    document.getElementById('home-view').setAttribute('aria-hidden', 'true');
    document.getElementById('category-view').classList.remove('hidden');
    document.getElementById('category-view').setAttribute('aria-hidden', 'false');

    if (pushHash) {
      try {
        history.pushState({ catId }, '', `#category/${catId}`);
      } catch {
        // Ignore SecurityError in sandboxed contexts
      }
    }

    renderCategoryView(cat);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function goHome(pushHash = true) {
    state.activeCategoryId = null;
    document.getElementById('category-view').classList.add('hidden');
    document.getElementById('category-view').setAttribute('aria-hidden', 'true');
    document.getElementById('home-view').classList.remove('hidden');
    document.getElementById('home-view').setAttribute('aria-hidden', 'false');

    if (pushHash && window.location.hash) {
      try {
        history.pushState({}, '', window.location.pathname + window.location.search);
      } catch {
        // Ignore SecurityError in sandboxed contexts
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function renderCategoryView(cat) {
    const allItems = getCategoryItems(cat);
    const totalCount = allItems.length + (cat.combos ? cat.combos.length : 0);

    document.getElementById('cat-view-title').textContent = cat.name[state.lang] || cat.name.en;
    document.getElementById('cat-view-count').textContent = `${totalCount} ${t('itemsUnit')}`;

    // Horizontal category tabs
    const tabsEl = document.getElementById('category-tabs');
    tabsEl.innerHTML = DATA.categories.map((c) => `
      <button class="cat-tab ${c.id === cat.id ? 'active' : ''}" type="button" data-cat-id="${c.id}">
        ${escapeHtml(c.name[state.lang] || c.name.en)}
      </button>
    `).join('');

    tabsEl.querySelectorAll('.cat-tab').forEach((tab) => {
      tab.addEventListener('click', () => openCategory(tab.dataset.catId, true));
    });

    const activeTab = tabsEl.querySelector('.cat-tab.active');
    if (activeTab) {
      activeTab.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }

    // Category Hero + Context Notes
    const heroEl = document.getElementById('category-hero');
    const contextLines = [];
    if (cat.contextNote) {
      contextLines.push(`<span>${escapeHtml(cat.contextNote[state.lang] || cat.contextNote.en)}</span>`);
    }
    if (cat.showStandardProteinBar) {
      contextLines.push(`<span><strong>${escapeHtml(t('proteinBarLabel'))}</strong> ${escapeHtml(t('proteinBarText'))}</span>`);
    }

    heroEl.innerHTML = `
      <div class="category-hero-banner">
        <div class="category-hero-top">
          <img class="category-hero-img" src="${cat.image}" alt="" />
          <div class="category-hero-scrim"></div>
          <div class="category-hero-text">
            <h3 class="category-hero-title">${escapeHtml(cat.name[state.lang] || cat.name.en)}</h3>
            <p class="category-hero-sub">${escapeHtml(cat.subtitle[state.lang] || cat.subtitle.en)}</p>
          </div>
        </div>
        ${contextLines.length ? `<div class="context-strip">${contextLines.join('')}</div>` : ''}
      </div>
    `;

    // Dietary filters (only show chips that apply to this category)
    const hasFeatured = allItems.some((i) => i.badge);
    const hasGF = allItems.some((i) => i.gf);
    const hasVEG = allItems.some((i) => i.veg);
    const hasSpicy = allItems.some((i) => i.spicy);

    const filterDefs = [{ id: 'all', label: t('filterAll') }];
    if (hasFeatured) filterDefs.push({ id: 'featured', label: t('filterPopular') });
    if (hasGF) filterDefs.push({ id: 'gf', label: t('filterGF') });
    if (hasVEG) filterDefs.push({ id: 'veg', label: t('filterVEG') });
    if (hasSpicy) filterDefs.push({ id: 'spicy', label: `🌶 ${t('filterSpicy')}` });

    const filtersEl = document.getElementById('dietary-filters');
    if (filterDefs.length > 1) {
      filtersEl.classList.remove('hidden');
      filtersEl.innerHTML = filterDefs.map((f) => `
        <button class="filter-chip ${state.activeFilter === f.id ? 'active' : ''}" type="button" data-filter="${f.id}">
          ${escapeHtml(f.label)}
        </button>
      `).join('');

      filtersEl.querySelectorAll('.filter-chip').forEach((chip) => {
        chip.addEventListener('click', () => {
          state.activeFilter = chip.dataset.filter;
          renderCategoryView(cat);
        });
      });
    } else {
      filtersEl.classList.add('hidden');
      filtersEl.innerHTML = '';
    }

    // Combos (Lunch / Happy Hour)
    const combosEl = document.getElementById('category-combos');
    if (cat.combos && cat.combos.length && state.activeFilter === 'all') {
      const comboDishes = cat.combos.map((combo) => ({
        id: combo.id,
        image: combo.image,
        name: combo.name.en,
        thName: combo.name.th,
        desc: combo.desc[state.lang] || combo.desc.en,
        price: combo.price,
        sizes: combo.sizes,
        allowSpice: combo.allowSpice,
        note: t('dineInOnly')
      }));

      combosEl.innerHTML = cat.combos.map((combo) => `
        <article class="combo-card">
          <span class="combo-badge">${escapeHtml(combo.badge[state.lang] || combo.badge.en)}</span>
          <div class="combo-body-row">
            <div class="combo-text-col">
              <div class="combo-header">
                <h4 class="combo-title">${escapeHtml(combo.name[state.lang] || combo.name.en)}</h4>
                <span class="combo-price">${money(combo.price)}</span>
              </div>
              <p class="combo-desc">${escapeHtml(combo.desc[state.lang] || combo.desc.en)}</p>
              ${state.notesEnabled ? `<button class="combo-cta" type="button" data-combo-id="${combo.id}">+ ${escapeHtml(t('addToTablePicks'))}</button>` : ''}
            </div>
            ${combo.image ? `
              <button class="combo-thumb-btn" type="button" data-combo-zoom="${combo.id}" aria-label="${escapeHtml(t('viewPhoto'))}: ${escapeHtml(combo.name[state.lang] || combo.name.en)}">
                <img class="combo-thumb-img" src="${combo.image}" alt="${escapeHtml(combo.name.en)}" loading="lazy" />
                <span class="dish-zoom-pill" aria-hidden="true">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.4" y2="16.4"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
                </span>
              </button>
            ` : ''}
          </div>
        </article>
      `).join('');

      combosEl.querySelectorAll('.combo-cta').forEach((btn) => {
        btn.addEventListener('click', () => {
          const dish = comboDishes.find((c) => c.id === btn.dataset.comboId);
          if (dish) openDishModal(dish);
        });
      });

      combosEl.querySelectorAll('[data-combo-zoom]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const idx = comboDishes.findIndex((c) => c.id === btn.dataset.comboZoom);
          if (idx >= 0) openLightbox(comboDishes, idx);
        });
      });
    } else {
      combosEl.innerHTML = '';
    }

    // Dish sections
    const sectionsEl = document.getElementById('dish-sections');
    const sections = cat.sections || [{ id: cat.id, title: null, items: cat.items || [] }];

    const filterFn = (item) => {
      if (state.activeFilter === 'featured') return Boolean(item.badge);
      if (state.activeFilter === 'gf') return Boolean(item.gf);
      if (state.activeFilter === 'veg') return Boolean(item.veg);
      if (state.activeFilter === 'spicy') return Boolean(item.spicy);
      return true;
    };

    const htmlParts = [];
    const visibleItems = [];
    sections.forEach((sec) => {
      const filtered = sec.items.filter(filterFn);
      if (!filtered.length) return;
      visibleItems.push(...filtered);
      if (sec.title) {
        htmlParts.push(`<h4 class="section-heading">${escapeHtml(sec.title[state.lang] || sec.title.en)}</h4>`);
      }
      htmlParts.push(`<div class="dish-grid">${filtered.map((item) => renderDishCard(item)).join('')}</div>`);
    });

    if (!htmlParts.length) {
      sectionsEl.innerHTML = `<div class="empty-state"><p>${escapeHtml(t('noResults'))}</p></div>`;
    } else {
      sectionsEl.innerHTML = htmlParts.join('');
      bindDishCards(sectionsEl, visibleItems);
    }
  }

  function renderBadges(item) {
    const badges = [];
    if (item.badge) {
      const cls = item.badge.includes('NEW') ? 'badge-new' : 'badge-best';
      badges.push(`<span class="badge ${cls}">★ ${escapeHtml(item.badge)}</span>`);
    }
    if (item.gf) badges.push('<span class="badge badge-gf">GF</span>');
    if (item.veg) badges.push('<span class="badge badge-veg">VEG</span>');
    if (item.spicy) badges.push('<span class="badge badge-spicy">🌶 Spicy</span>');
    if (item.advisory) badges.push('<span class="badge badge-advisory">** Advisory</span>');
    return badges.length ? `<div class="dish-badges">${badges.join('')}</div>` : '';
  }

  function renderDishCard(item, catLabel = '') {
    const isPicked = state.notesEnabled && state.picks.some((p) => p.dishId === item.id);
    const primaryTitle = state.lang === 'th' && item.thName ? item.thName : item.name;
    const secondaryTitle = state.lang === 'th' ? item.name : (item.thName || '');
    const noteText = item.note || (item.allowSpice ? 'Spice 0–5 ★' : '');
    const showFooter = Boolean(noteText || state.notesEnabled);

    return `
      <article class="dish-card" data-dish-id="${item.id}" tabindex="0" role="button">
        ${catLabel ? `<div class="search-result-cat">${escapeHtml(catLabel)}</div>` : ''}
        <div class="dish-main-row">
          <div class="dish-info-col">
            <div class="dish-top">
              <div class="dish-names">
                <h5 class="dish-name">${escapeHtml(primaryTitle)}</h5>
                ${secondaryTitle ? `<span class="dish-th-name">${escapeHtml(secondaryTitle)}</span>` : ''}
              </div>
              <div class="dish-price">${getDishPriceSummary(item)}</div>
            </div>
            ${renderBadges(item)}
            <p class="dish-desc">${escapeHtml(item.desc)}</p>
          </div>
          ${item.image ? `
            <button class="dish-thumb-btn" type="button" data-zoom-dish="${item.id}" aria-label="${escapeHtml(t('viewPhoto'))}: ${escapeHtml(primaryTitle)}">
              <img class="dish-thumb-img" src="${item.image}" alt="${escapeHtml(item.name)}" loading="lazy" />
              <span class="dish-zoom-pill" aria-hidden="true">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.4" y2="16.4"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
              </span>
            </button>
          ` : ''}
        </div>
        ${showFooter ? `
          <div class="dish-footer">
            <span class="dish-note">${escapeHtml(noteText)}</span>
            ${state.notesEnabled ? `
              <button class="pick-mini-btn ${isPicked ? 'picked' : ''}" type="button" data-quick-pick="${item.id}">
                ${isPicked ? '✓ ' + escapeHtml(t('pickedBtn')) : '+ ' + escapeHtml(t('pickBtn'))}
              </button>
            ` : ''}
          </div>
        ` : ''}
      </article>
    `;
  }

  function bindDishCards(container, itemsPool) {
    const byId = new Map(itemsPool.map((it) => [it.id, it]));
    const galleryItems = itemsPool.filter((it) => Boolean(it.image));

    container.querySelectorAll('.dish-card').forEach((card) => {
      const dish = byId.get(card.dataset.dishId);
      if (!dish) return;
      const open = () => openDishModal(dish);
      card.addEventListener('click', (e) => {
        const zoomBtn = e.target.closest('[data-zoom-dish]');
        if (zoomBtn) {
          e.stopPropagation();
          const idx = galleryItems.findIndex((it) => it.id === dish.id);
          if (idx >= 0) openLightbox(galleryItems, idx);
          return;
        }
        if (e.target.closest('[data-quick-pick]')) {
          e.stopPropagation();
          open();
          return;
        }
        open();
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  /* ========================================================================
     Dish Detail Sheet
     ======================================================================== */
  function openDishModal(dish) {
    state.modalDish = dish;
    state.modalSelection = {
      sizeIndex: 0,
      proteinIndex: 0,
      addonIds: [],
      spice: dish.spicy ? 2 : 0
    };

    renderDishModal();
    document.getElementById('dish-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeDishModal() {
    document.getElementById('dish-modal').classList.add('hidden');
    document.body.style.overflow = '';
  }

  function computeModalPrice() {
    const dish = state.modalDish;
    if (!dish) return 0;
    if (dish.priceLabel && !dish.price && !dish.sizes) return 0;

    let total = dish.price || 0;
    if (dish.sizes && dish.sizes[state.modalSelection.sizeIndex]) {
      total = dish.sizes[state.modalSelection.sizeIndex].price;
    }
    const proteins = getDishProteins(dish);
    if (proteins && proteins[state.modalSelection.proteinIndex]) {
      total += proteins[state.modalSelection.proteinIndex].delta;
    }
    if (dish.addons) {
      dish.addons.forEach((a) => {
        if (state.modalSelection.addonIds.includes(a.id)) total += a.delta;
      });
    }
    return total;
  }

  function renderDishModal() {
    const dish = state.modalDish;
    if (!dish) return;

    const primaryTitle = state.lang === 'th' && dish.thName ? dish.thName : dish.name;
    const secondaryTitle = state.lang === 'th' ? dish.name : (dish.thName || '');
    const proteins = getDishProteins(dish);
    const spiceLabels = t('spiceLevels');

    let html = `
      ${dish.image ? `
        <button id="btn-sheet-hero-zoom" class="sheet-dish-hero" type="button" aria-label="${escapeHtml(t('tapPhotoZoom'))}">
          <img class="sheet-dish-hero-img" src="${dish.image}" alt="${escapeHtml(dish.name)}" />
          <span class="sheet-dish-hero-badge">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.4" y2="16.4"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
            <span>${escapeHtml(t('tapPhotoZoom'))}</span>
          </span>
        </button>
      ` : ''}
      <h3 id="dish-modal-title" class="drawer-title" style="padding-right: 36px;">${escapeHtml(primaryTitle)}</h3>
      ${secondaryTitle ? `<p class="dish-th-name" style="margin: 2px 0 8px; font-size: 13.5px;">${escapeHtml(secondaryTitle)}</p>` : ''}
      ${renderBadges(dish)}
      <p class="dish-desc" style="margin-top: 10px; font-size: 14px;">${escapeHtml(dish.desc)}</p>
      ${dish.note ? `<p class="dish-note" style="margin-top: 8px; color: var(--brand-emerald); font-weight: 600;">${escapeHtml(dish.note)}</p>` : ''}
    `;

    if (dish.sizes && dish.sizes.length) {
      html += `
        <div class="option-group">
          <h4 class="option-group-title">${escapeHtml(t('chooseSize'))}</h4>
          <div class="option-pills">
            ${dish.sizes.map((s, idx) => `
              <button type="button" class="option-pill ${state.modalSelection.sizeIndex === idx ? 'selected' : ''}" data-size-idx="${idx}">
                ${escapeHtml(s.label)} · ${money(s.price)}
              </button>
            `).join('')}
          </div>
        </div>
      `;
    }

    if (proteins && proteins.length) {
      html += `
        <div class="option-group">
          <h4 class="option-group-title">${escapeHtml(t('chooseProtein'))}</h4>
          <div class="option-pills">
            ${proteins.map((p, idx) => `
              <button type="button" class="option-pill ${state.modalSelection.proteinIndex === idx ? 'selected' : ''}" data-protein-idx="${idx}">
                ${escapeHtml(p[state.lang] || p.en)}${p.delta > 0 ? ` +${money(p.delta)}` : ''}
              </button>
            `).join('')}
          </div>
        </div>
      `;
    }

    if (dish.addons && dish.addons.length) {
      html += `
        <div class="option-group">
          <h4 class="option-group-title">${escapeHtml(t('chooseAddon'))}</h4>
          <div class="option-pills">
            ${dish.addons.map((a) => `
              <button type="button" class="option-pill ${state.modalSelection.addonIds.includes(a.id) ? 'selected' : ''}" data-addon-id="${a.id}">
                + ${escapeHtml(a[state.lang] || a.en)} (${money(a.delta)})
              </button>
            `).join('')}
          </div>
        </div>
      `;
    }

    if (dish.allowSpice) {
      html += `
        <div class="option-group">
          <h4 class="option-group-title">${escapeHtml(t('chooseSpice'))}</h4>
          <div class="spice-scale">
            ${spiceLabels.map((lbl, idx) => `
              <button type="button" class="spice-btn ${state.modalSelection.spice === idx ? 'selected' : ''}" data-spice-lvl="${idx}">
                ${escapeHtml(lbl)}
              </button>
            `).join('')}
          </div>
        </div>
      `;
    }

    const bodyEl = document.getElementById('dish-modal-body');
    bodyEl.innerHTML = html;

    const heroZoomBtn = document.getElementById('btn-sheet-hero-zoom');
    if (heroZoomBtn) {
      heroZoomBtn.addEventListener('click', () => {
        let gallery = [dish];
        let idx = 0;
        if (state.activeCategoryId) {
          const cat = DATA.categories.find((c) => c.id === state.activeCategoryId);
          if (cat) {
            const catItems = getCategoryItems(cat).filter((it) => Boolean(it.image));
            const found = catItems.findIndex((it) => it.id === dish.id);
            if (found >= 0) {
              gallery = catItems;
              idx = found;
            }
          }
        }
        openLightbox(gallery, idx);
      });
    }

    bodyEl.querySelectorAll('[data-size-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.modalSelection.sizeIndex = Number(btn.dataset.sizeIdx);
        renderDishModal();
      });
    });

    bodyEl.querySelectorAll('[data-protein-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.modalSelection.proteinIndex = Number(btn.dataset.proteinIdx);
        renderDishModal();
      });
    });

    bodyEl.querySelectorAll('[data-addon-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.addonId;
        const idx = state.modalSelection.addonIds.indexOf(id);
        if (idx >= 0) state.modalSelection.addonIds.splice(idx, 1);
        else state.modalSelection.addonIds.push(id);
        renderDishModal();
      });
    });

    bodyEl.querySelectorAll('[data-spice-lvl]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.modalSelection.spice = Number(btn.dataset.spiceLvl);
        renderDishModal();
      });
    });

    const priceVal = computeModalPrice();
    document.getElementById('dish-modal-price').textContent = dish.priceLabel && !priceVal ? dish.priceLabel : money(priceVal);
    document.getElementById('btn-add-pick').classList.toggle('hidden', !state.notesEnabled);
  }

  function addCurrentDishToPicks() {
    if (!state.notesEnabled) return;
    const dish = state.modalDish;
    if (!dish) return;

    const details = [];
    if (dish.sizes && dish.sizes[state.modalSelection.sizeIndex]) {
      details.push(dish.sizes[state.modalSelection.sizeIndex].label);
    }
    const proteins = getDishProteins(dish);
    if (proteins && proteins[state.modalSelection.proteinIndex]) {
      details.push(proteins[state.modalSelection.proteinIndex].en);
    }
    if (dish.addons) {
      dish.addons.forEach((a) => {
        if (state.modalSelection.addonIds.includes(a.id)) details.push(a.en);
      });
    }
    if (dish.allowSpice) {
      details.push(`Spice ${state.modalSelection.spice}★`);
    }

    const unitPrice = computeModalPrice();
    const signature = `${dish.id}::${details.join('|')}`;
    const existing = state.picks.find((p) => p.signature === signature);

    if (existing) {
      existing.qty += 1;
    } else {
      state.picks.push({
        signature,
        dishId: dish.id,
        name: dish.name,
        thName: dish.thName || '',
        details: details.join(' · '),
        unitPrice,
        priceLabel: dish.priceLabel || '',
        qty: 1
      });
    }

    savePicks();
    updatePicksIndicators();
    if (state.activeCategoryId) {
      const cat = DATA.categories.find((c) => c.id === state.activeCategoryId);
      if (cat) renderCategoryView(cat);
    }
    closeDishModal();
    showToast(t('addedToast'));
  }

  /* ========================================================================
     Table Notes Drawer & Feature Toggle Visibility
     ======================================================================== */
  function setNotesEnabled(enabled) {
    state.notesEnabled = Boolean(enabled);
    saveNotesEnabled(state.notesEnabled);
    updatePicksIndicators();
    if (!state.notesEnabled) {
      closePicksModal();
    }
    if (state.activeCategoryId) {
      const cat = DATA.categories.find((c) => c.id === state.activeCategoryId);
      if (cat) renderCategoryView(cat);
    }
    showToast(state.notesEnabled ? t('notesOnToast') : t('notesOffToast'));
  }

  function updatePicksIndicators() {
    const enabled = state.notesEnabled;
    const totalQty = state.picks.reduce((sum, p) => sum + p.qty, 0);
    const subtotal = state.picks.reduce((sum, p) => sum + p.unitPrice * p.qty, 0);

    ['btn-open-picks', 'btn-cat-picks', 'btn-lightbox-pick'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.classList.toggle('hidden', !enabled);
    });

    ['picks-badge-home', 'picks-badge-cat'].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.textContent = totalQty;
      el.classList.toggle('hidden', !enabled || totalQty === 0);
    });

    const bar = document.getElementById('floating-picks-bar');
    bar.classList.toggle('hidden', !enabled || totalQty === 0);
    document.getElementById('floating-picks-count').textContent = totalQty;
    document.getElementById('floating-picks-total').textContent = money(subtotal);
  }

  function openPicksModal() {
    renderPicksDrawer();
    document.getElementById('picks-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closePicksModal() {
    document.getElementById('picks-modal').classList.add('hidden');
    document.body.style.overflow = '';
  }

  function renderPicksDrawer() {
    const listEl = document.getElementById('picks-list');
    const summaryEl = document.getElementById('picks-summary');
    listEl.classList.toggle('server-mode', state.serverMode);

    if (!state.picks.length) {
      listEl.innerHTML = `
        <div class="empty-state">
          <h4>${escapeHtml(t('emptyPicksTitle'))}</h4>
          <p>${escapeHtml(t('emptyPicksSub'))}</p>
        </div>
      `;
      summaryEl.innerHTML = `<p class="summary-disclaimer">${escapeHtml(t('picksDisclaimer'))}</p>`;
      return;
    }

    listEl.innerHTML = state.picks.map((item, idx) => `
      <div class="pick-row">
        <div>
          <h4 class="pick-row-title">${item.qty}× ${escapeHtml(item.name)}${state.lang === 'th' && item.thName ? ` (${escapeHtml(item.thName)})` : ''}</h4>
          ${item.details ? `<p class="pick-row-meta">${escapeHtml(item.details)}</p>` : ''}
          <p class="pick-row-meta" style="font-weight: 700; color: var(--brand-emerald); margin-top: 4px;">
            ${item.unitPrice > 0 ? money(item.unitPrice * item.qty) : escapeHtml(item.priceLabel)}
          </p>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" type="button" data-qty-delta="-1" data-pick-idx="${idx}" aria-label="Decrease quantity">−</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" type="button" data-qty-delta="1" data-pick-idx="${idx}" aria-label="Increase quantity">+</button>
        </div>
      </div>
    `).join('');

    listEl.querySelectorAll('[data-qty-delta]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.pickIdx);
        const delta = Number(btn.dataset.qtyDelta);
        if (!state.picks[idx]) return;
        state.picks[idx].qty += delta;
        if (state.picks[idx].qty <= 0) {
          state.picks.splice(idx, 1);
          showToast(t('removedToast'));
        }
        savePicks();
        updatePicksIndicators();
        renderPicksDrawer();
        if (state.activeCategoryId) {
          const cat = DATA.categories.find((c) => c.id === state.activeCategoryId);
          if (cat) renderCategoryView(cat);
        }
      });
    });

    const subtotal = state.picks.reduce((sum, p) => sum + p.unitPrice * p.qty, 0);
    summaryEl.innerHTML = `
      <div class="summary-line">
        <span>${escapeHtml(t('estimatedSubtotal'))}</span>
        <span>${money(subtotal)}</span>
      </div>
      <p class="summary-disclaimer">${escapeHtml(t('picksDisclaimer'))}</p>
    `;
  }

  /* ========================================================================
     Global Search Overlay
     ======================================================================== */
  function openSearchModal() {
    document.getElementById('search-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    const input = document.getElementById('global-search-input');
    renderSearchQuickTags();
    renderSearchResults(input.value);
    setTimeout(() => input.focus(), 60);
  }

  function closeSearchModal() {
    document.getElementById('search-modal').classList.add('hidden');
    document.body.style.overflow = '';
  }

  function renderSearchQuickTags() {
    const tags = ['Pad Thai', 'Curry', 'Crispy Garlic', 'GF', 'VEG', 'Spicy', 'Duck', 'Salmon', 'Thai Tea'];
    const wrap = document.getElementById('search-quick-tags');
    wrap.innerHTML = tags.map((tag) => `<button class="cat-tab" type="button" data-qtag="${escapeHtml(tag)}">${escapeHtml(tag)}</button>`).join('');
    wrap.querySelectorAll('[data-qtag]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const input = document.getElementById('global-search-input');
        input.value = btn.dataset.qtag;
        document.getElementById('btn-clear-search').classList.remove('hidden');
        renderSearchResults(input.value);
      });
    });
  }

  function renderSearchResults(query) {
    const q = (query || '').trim().toLowerCase();
    const resEl = document.getElementById('search-results');
    const all = getAllItemsWithCategory();

    const matches = q
      ? all.filter(({ cat, item }) => {
          if (q === 'gf' || q === 'gluten-free' || q === 'gluten free') return Boolean(item.gf);
          if (q === 'veg' || q === 'vegetarian' || q === 'มังสวิรัติ') return Boolean(item.veg);
          if (q === 'spicy' || q === 'เผ็ด') return Boolean(item.spicy);
          const hay = [
            item.name,
            item.thName,
            item.desc,
            item.badge,
            item.note,
            cat.name.en,
            cat.name.th
          ].join(' ').toLowerCase();
          return hay.includes(q);
        })
      : all.filter(({ item }) => item.badge).slice(0, 12);

    if (!matches.length) {
      resEl.innerHTML = `<div class="empty-state"><p>${escapeHtml(t('noResults'))}</p></div>`;
      return;
    }

    resEl.innerHTML = matches
      .slice(0, 40)
      .map(({ cat, item }) => renderDishCard(item, cat.name[state.lang] || cat.name.en))
      .join('');

    bindDishCards(resEl, matches.map((m) => m.item));
  }

  /* ========================================================================
     Info, Heritage & PWA Install Modal
     ======================================================================== */
  function openInfoModal() {
    const body = document.getElementById('info-modal-body');
    const r = DATA.restaurant;

    body.innerHTML = `
      <div class="info-section">
        <h4 class="info-heading">${escapeHtml(t('menuSettingsHeading'))}</h4>
        <label class="feature-toggle-card" for="toggle-table-notes">
          <div class="feature-toggle-info">
            <span class="feature-toggle-title">${escapeHtml(t('notesToggleTitle'))}</span>
            <span class="feature-toggle-desc">${escapeHtml(t('notesToggleDesc'))}</span>
          </div>
          <span class="switch">
            <input id="toggle-table-notes" type="checkbox" ${state.notesEnabled ? 'checked' : ''} />
            <span class="switch-slider" aria-hidden="true"></span>
          </span>
        </label>
      </div>

      <div class="info-section">
        <h4 class="info-heading">${state.lang === 'th' ? 'เรื่องราวใบตอง · ตั้งแต่ปี 1989' : 'Our Story · Est. 1989'}</h4>
        <p class="story-quote">${escapeHtml(r.story[state.lang] || r.story.en)}</p>
      </div>

      <div class="info-section">
        <h4 class="info-heading">${state.lang === 'th' ? 'ช่วงเวลาให้บริการพิเศษ' : 'Special Dining Hours'}</h4>
        <div class="hours-card">
          <div><strong>Lunch:</strong> ${escapeHtml(r.hours.lunch[state.lang] || r.hours.lunch.en)}</div>
          <div><strong>Happy Hour:</strong> ${escapeHtml(r.hours.happyHour[state.lang] || r.hours.happyHour.en)}</div>
        </div>
      </div>

      <div class="info-section">
        <h4 class="info-heading">${state.lang === 'th' ? 'ตัวเลือกเนื้อสัตว์ & ความเผ็ด' : 'Protein Add-Ons & Spice Scale'}</h4>
        <div class="hours-card">
          <div>${escapeHtml(t('proteinBarText'))}</div>
          <div>${escapeHtml(t('riceNote'))}</div>
          <div><strong>0–5 ★:</strong> ${escapeHtml(t('spiceLevels').join(' · '))}</div>
        </div>
      </div>

      <div class="info-section">
        <h4 class="info-heading">${state.lang === 'th' ? 'นโยบายและข้อมูลสำคัญ' : 'Policies & Dietary Notices'}</h4>
        <ul class="info-list">
          ${(r.policies[state.lang] || r.policies.en).map((p) => `<li>${escapeHtml(p)}</li>`).join('')}
        </ul>
      </div>

      <div class="info-section">
        <h4 class="info-heading">${escapeHtml(t('installGuideTitle'))}</h4>
        <div class="install-box">
          <strong>✓ ${escapeHtml(t('offlineReady'))}</strong>
          <span>${escapeHtml(t('installGuideText'))}</span>
          <span style="color: var(--ink-secondary); font-size: 12px;">${escapeHtml(t('installIOS'))}</span>
          ${state.deferredInstallPrompt ? `<button id="btn-modal-install" class="primary-btn" type="button" style="margin-top:4px;">${escapeHtml(t('installNow'))}</button>` : ''}
        </div>
      </div>
    `;

    const notesToggle = document.getElementById('toggle-table-notes');
    if (notesToggle) {
      notesToggle.addEventListener('change', (e) => {
        setNotesEnabled(e.target.checked);
      });
    }

    const installBtn = document.getElementById('btn-modal-install');
    if (installBtn) {
      installBtn.addEventListener('click', triggerInstallPrompt);
    }

    document.getElementById('info-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeInfoModal() {
    document.getElementById('info-modal').classList.add('hidden');
    document.body.style.overflow = '';
  }

  /* ========================================================================
     PWA Save as App Icon Modal & Service Worker
     ======================================================================== */
  function isStandaloneApp() {
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true
    );
  }

  function isIOSDevice() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  function openInstallModal() {
    const body = document.getElementById('install-modal-body');
    const ios = isIOSDevice();
    const hasNativePrompt = Boolean(state.deferredInstallPrompt);
    const steps = ios
      ? [t('iosStep1'), t('iosStep2'), t('iosStep3')]
      : [t('androidStep1'), t('androidStep2'), t('androidStep3')];

    const iconSrc = (document.querySelector('.install-pill-icon') && document.querySelector('.install-pill-icon').getAttribute('src')) || './assets/icons/icon-192.png';

    body.innerHTML = `
      <div class="install-preview-card">
        <div class="install-app-icon-wrap">
          <img class="install-app-icon-img" src="${iconSrc}" alt="Bai Tong Menu Icon" />
        </div>
        <div class="install-app-name">${escapeHtml(t('installAppLabel'))}</div>
        <p class="install-app-desc">${escapeHtml(t('installGuideText'))}</p>
      </div>

      ${hasNativePrompt ? `
        <div class="install-actions-stack" style="margin-bottom: 14px;">
          <button id="btn-install-native" class="primary-btn" type="button">${escapeHtml(t('installNow'))}</button>
        </div>
      ` : `
        <ol class="install-steps">
          ${steps.map((step, i) => `
            <li class="install-step">
              <span class="install-step-num">${i + 1}</span>
              <span>${escapeHtml(step)}</span>
            </li>
          `).join('')}
        </ol>
      `}

      <div class="install-actions-stack">
        <button id="btn-copy-menu-link" class="secondary-btn" type="button">${escapeHtml(t('copyMenuLink'))}</button>
      </div>
      <p class="install-inapp-hint">${escapeHtml(t('inAppHint'))}</p>
    `;

    const nativeBtn = document.getElementById('btn-install-native');
    if (nativeBtn) {
      nativeBtn.addEventListener('click', runNativeInstallPrompt);
    }

    const copyBtn = document.getElementById('btn-copy-menu-link');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const shareUrl = window.location.origin && window.location.origin !== 'null'
          ? window.location.origin + window.location.pathname
          : 'https://menu.webbook.live/baitong-red/';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(shareUrl).then(() => showToast(t('linkCopied'))).catch(() => showToast(shareUrl));
        } else {
          showToast(shareUrl);
        }
      });
    }

    document.getElementById('install-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeInstallModal() {
    document.getElementById('install-modal').classList.add('hidden');
    document.body.style.overflow = '';
  }

  async function runNativeInstallPrompt() {
    if (!state.deferredInstallPrompt) return;
    const promptEvent = state.deferredInstallPrompt;
    state.deferredInstallPrompt = null;
    promptEvent.prompt();
    const choice = await promptEvent.userChoice;
    if (choice && choice.outcome === 'accepted') {
      closeInstallModal();
      document.getElementById('btn-install-pill').classList.add('hidden');
      showToast(t('installedToast'));
    } else {
      openInstallModal();
    }
  }

  function triggerInstallPrompt() {
    openInstallModal();
  }

  function initPWA() {
    const pill = document.getElementById('btn-install-pill');
    if (pill && isStandaloneApp()) {
      pill.classList.add('hidden');
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      state.deferredInstallPrompt = e;
      if (pill && !isStandaloneApp()) {
        pill.classList.remove('hidden');
      }
    });

    window.addEventListener('appinstalled', () => {
      state.deferredInstallPrompt = null;
      if (pill) pill.classList.add('hidden');
      closeInstallModal();
      showToast(t('installedToast'));
    });

    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  /* ========================================================================
     Full-Screen Interactive Photo Lightbox
     ======================================================================== */
  function openLightbox(items, startIndex = 0) {
    if (!items || !items.length) return;
    state.lightbox.items = items;
    state.lightbox.index = Math.max(0, Math.min(startIndex, items.length - 1));
    state.lightbox.zoomed = false;
    renderLightbox();
    document.getElementById('lightbox-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    state.lightbox.zoomed = false;
    document.getElementById('lightbox-modal').classList.add('hidden');
    const anyModalOpen = ['dish-modal', 'search-modal', 'picks-modal', 'info-modal', 'install-modal']
      .some((id) => !document.getElementById(id).classList.contains('hidden'));
    if (!anyModalOpen) {
      document.body.style.overflow = '';
    }
  }

  function stepLightbox(delta) {
    const len = state.lightbox.items.length;
    if (len <= 1) return;
    state.lightbox.index = (state.lightbox.index + delta + len) % len;
    state.lightbox.zoomed = false;
    renderLightbox();
  }

  function toggleLightboxZoom() {
    state.lightbox.zoomed = !state.lightbox.zoomed;
    const img = document.getElementById('lightbox-img');
    const btn = document.getElementById('btn-lightbox-zoom');
    if (img) img.classList.toggle('zoomed', state.lightbox.zoomed);
    if (btn) btn.classList.toggle('active', state.lightbox.zoomed);
  }

  function renderLightbox() {
    const items = state.lightbox.items;
    const dish = items[state.lightbox.index];
    if (!dish) return;

    const primaryTitle = state.lang === 'th' && dish.thName ? dish.thName : dish.name;
    const secondaryTitle = state.lang === 'th' ? dish.name : (dish.thName || '');

    const img = document.getElementById('lightbox-img');
    img.src = dish.image;
    img.alt = dish.name;
    img.classList.toggle('zoomed', state.lightbox.zoomed);
    document.getElementById('btn-lightbox-zoom').classList.toggle('active', state.lightbox.zoomed);

    document.getElementById('lightbox-counter').textContent = `${state.lightbox.index + 1} / ${items.length}`;
    document.getElementById('lightbox-title').textContent = primaryTitle;
    const subEl = document.getElementById('lightbox-subtitle');
    subEl.textContent = secondaryTitle;
    subEl.classList.toggle('hidden', !secondaryTitle);

    const priceEl = document.getElementById('lightbox-price');
    priceEl.innerHTML = getDishPriceSummary(dish);
    document.getElementById('lightbox-desc').textContent = dish.desc || '';

    const showNav = items.length > 1;
    document.getElementById('btn-lightbox-prev').classList.toggle('hidden', !showNav);
    document.getElementById('btn-lightbox-next').classList.toggle('hidden', !showNav);
  }

  /* ========================================================================
     Routing & Event Bindings
     ======================================================================== */
  function syncFromHash() {
    const match = window.location.hash.match(/^#category\/([a-z0-9-]+)$/);
    if (match) {
      openCategory(match[1], false);
    } else {
      goHome(false);
    }
  }

  function bindEvents() {
    document.getElementById('lang-select').addEventListener('change', (e) => {
      state.lang = e.target.value;
      localStorage.setItem(STORAGE_KEYS.lang, state.lang);
      applyI18n();
      renderHome();
      if (state.activeCategoryId) {
        const cat = DATA.categories.find((c) => c.id === state.activeCategoryId);
        if (cat) renderCategoryView(cat);
      }
    });

    document.getElementById('btn-back-home').addEventListener('click', () => goHome(true));
    document.getElementById('btn-open-search').addEventListener('click', openSearchModal);
    document.getElementById('btn-cat-search').addEventListener('click', openSearchModal);
    document.getElementById('btn-close-search').addEventListener('click', closeSearchModal);

    const searchInput = document.getElementById('global-search-input');
    searchInput.addEventListener('input', (e) => {
      document.getElementById('btn-clear-search').classList.toggle('hidden', !e.target.value);
      renderSearchResults(e.target.value);
    });
    document.getElementById('btn-clear-search').addEventListener('click', () => {
      searchInput.value = '';
      document.getElementById('btn-clear-search').classList.add('hidden');
      renderSearchResults('');
      searchInput.focus();
    });

    document.getElementById('btn-open-picks').addEventListener('click', openPicksModal);
    document.getElementById('btn-cat-picks').addEventListener('click', openPicksModal);
    document.getElementById('btn-floating-picks').addEventListener('click', openPicksModal);
    document.getElementById('btn-close-picks').addEventListener('click', closePicksModal);

    document.getElementById('btn-server-mode').addEventListener('click', (e) => {
      state.serverMode = !state.serverMode;
      e.currentTarget.setAttribute('aria-pressed', String(state.serverMode));
      renderPicksDrawer();
    });

    document.getElementById('btn-clear-picks').addEventListener('click', () => {
      if (!state.picks.length) return;
      state.picks = [];
      savePicks();
      updatePicksIndicators();
      renderPicksDrawer();
      if (state.activeCategoryId) {
        const cat = DATA.categories.find((c) => c.id === state.activeCategoryId);
        if (cat) renderCategoryView(cat);
      }
      showToast(t('clearedToast'));
    });

    document.getElementById('btn-open-info').addEventListener('click', openInfoModal);
    document.getElementById('btn-footer-story').addEventListener('click', openInfoModal);
    document.getElementById('btn-footer-install').addEventListener('click', openInstallModal);
    document.getElementById('btn-install-pill').addEventListener('click', openInstallModal);
    document.getElementById('btn-close-info').addEventListener('click', closeInfoModal);
    document.getElementById('btn-close-install').addEventListener('click', closeInstallModal);

    document.getElementById('btn-close-dish').addEventListener('click', closeDishModal);
    document.getElementById('btn-add-pick').addEventListener('click', addCurrentDishToPicks);

    // Lightbox events
    document.getElementById('btn-close-lightbox').addEventListener('click', closeLightbox);
    document.getElementById('btn-lightbox-zoom').addEventListener('click', toggleLightboxZoom);
    document.getElementById('btn-lightbox-prev').addEventListener('click', () => stepLightbox(-1));
    document.getElementById('btn-lightbox-next').addEventListener('click', () => stepLightbox(1));
    document.getElementById('lightbox-img').addEventListener('click', toggleLightboxZoom);
    document.getElementById('btn-lightbox-pick').addEventListener('click', () => {
      const dish = state.lightbox.items[state.lightbox.index];
      closeLightbox();
      if (dish) openDishModal(dish);
    });

    const lbStage = document.getElementById('lightbox-stage');
    lbStage.addEventListener('click', (e) => {
      if (e.target === lbStage || e.target.classList.contains('lightbox-img-frame')) {
        closeLightbox();
      }
    });
    lbStage.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches.length === 1 && !state.lightbox.zoomed) {
        state.lightbox.touchStartX = e.touches[0].clientX;
      }
    }, { passive: true });
    lbStage.addEventListener('touchend', (e) => {
      if (state.lightbox.touchStartX === null || state.lightbox.zoomed) return;
      const dx = e.changedTouches[0].clientX - state.lightbox.touchStartX;
      state.lightbox.touchStartX = null;
      if (Math.abs(dx) > 48) {
        stepLightbox(dx < 0 ? 1 : -1);
      }
    }, { passive: true });

    // Close modals when clicking backdrop or pressing Escape
    ['dish-modal', 'search-modal', 'picks-modal', 'info-modal', 'install-modal'].forEach((id) => {
      const backdrop = document.getElementById(id);
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) {
          backdrop.classList.add('hidden');
          document.body.style.overflow = '';
        }
      });
    });

    document.addEventListener('keydown', (e) => {
      const lbOpen = !document.getElementById('lightbox-modal').classList.contains('hidden');
      if (lbOpen) {
        if (e.key === 'Escape') {
          closeLightbox();
          return;
        }
        if (e.key === 'ArrowLeft') {
          stepLightbox(-1);
          return;
        }
        if (e.key === 'ArrowRight') {
          stepLightbox(1);
          return;
        }
      }
      if (e.key === 'Escape') {
        ['dish-modal', 'search-modal', 'picks-modal', 'info-modal', 'install-modal'].forEach((id) => {
          document.getElementById(id).classList.add('hidden');
        });
        document.body.style.overflow = '';
      }
    });

    window.addEventListener('popstate', syncFromHash);
  }

  /* ========================================================================
     Init
     ======================================================================== */
  applyI18n();
  renderHome();
  updatePicksIndicators();
  bindEvents();
  initPWA();
  syncFromHash();
})();
