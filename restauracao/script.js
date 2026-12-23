'use strict';

/* ==========================================================================
   CONFIGURAÇÃO RÁPIDA — edita aqui os dados reais do restaurante
   ========================================================================== */
const RESTAURANT = {
  name: 'Tacho Fundo',
  whatsapp: '351910000000', // formato internacional sem + nem espaços
  deliveryFee: 2.50,
  freeDeliveryFrom: 30.00,
  avgDeliveryMin: 35,
  timezone: 'Europe/Lisbon',
  closedDay: 1 // 0 = domingo, 1 = segunda ...
};

const MENU_DATA = {
  entradas: [
    {
      id: 'pao-manteiga',
      name: 'Pão de massa mãe & manteiga de alho assado',
      price: 3.50,
      desc: 'Fatia grossa aquecida na chapa para ir limpando os molhos da mesa.'
    },
    {
      id: 'croquetes-boi',
      name: 'Croquetes de rabo de boi',
      price: 6.90,
      tag: '3 unidades',
      desc: 'Fritos na hora com crosta seca de pão ralado e mostarda grossa à parte.'
    },
    {
      id: 'batatas-murro',
      name: 'Batatas a Murro com Ovo e Chouriço',
      price: 8.90,
      tag: 'mais pedido',
      desc: 'Batata assada em sal grosso, esmagada em azeite de alho, chouriço estaladiço e gema mole.'
    },
    {
      id: 'pica-pau',
      name: 'Pica-pau de vazio em cerveja',
      price: 10.50,
      desc: 'Tiras de vaca seladas bem quentes com alho laminado, louro e picles caseiros.'
    },
    {
      id: 'queijo-azeitao',
      name: 'Queijo de Azeitão gratinado',
      price: 9.20,
      desc: 'Vai ao forno com mel do campo, alecrim e tostas finas de pão saloio.'
    }
  ],
  principais: [
    {
      id: 'smash-costela',
      name: 'Smash de Costela em Brioche',
      price: 12.90,
      tag: 'mais pedido',
      desc: 'Brioche na manteiga, vaca maturada 200 g prensada até fazer crosta, cheddar, cebola em cerveja preta e maionese de alho assado.'
    },
    {
      id: 'prego-alcatra',
      name: 'Prego de Alcatra no Caco',
      price: 11.50,
      desc: 'Alcatra grossa no ferro com manteiga de ervas, queijo da serra meio derretido e mostarda antiga.'
    },
    {
      id: 'bochechas-tinto',
      name: 'Bochechas de Porco em Tinto do Ribatejo',
      price: 15.80,
      tag: 'tacho',
      desc: 'Cinco horas em lume brando com vinho tinto e alecrim. Servidas sobre puré bem amanteigado.'
    },
    {
      id: 'bacalhau-bras',
      name: 'Bacalhau à Brás desfiado na hora',
      price: 14.50,
      desc: 'Batata palha cortada fina, cebola bem suada, ovo cremoso e azeitonas pretas por cima.'
    },
    {
      id: 'arroz-tamboril',
      name: 'Arroz de Tamboril malandrinho',
      price: 17.90,
      desc: 'Fumet apurado desde a manhã, lombos de tamboril firme, ramo de coentros e toque de malagueta.'
    },
    {
      id: 'cogumelos-bras',
      name: 'Cogumelos à Brás com espargos',
      price: 12.20,
      tag: 'sem carne',
      desc: 'Mistura de cogumelos salteados em fogo alto com alho, batata palha estaladiça e ovo escalfado.'
    }
  ],
  sobremesas: [
    {
      id: 'tarte-basca',
      name: 'Tarte de queijo basca',
      price: 5.60,
      tag: 'cremosa',
      desc: 'Topo bem tostado no forno e centro quase líquido. Fatia generosa.'
    },
    {
      id: 'mousse-choco',
      name: 'Mousse de chocolate 70% e azeite',
      price: 5.20,
      desc: 'Densa e sem açúcar a mais, fechada com fio de azeite e flor de sal.'
    },
    {
      id: 'leite-creme',
      name: 'Leite-creme queimado',
      price: 4.80,
      desc: 'Casca de açúcar bem estaladiça feita mesmo antes de sair para a mesa.'
    },
    {
      id: 'pudim-ovos',
      name: 'Pudim de ovos da casa',
      price: 4.90,
      desc: 'Textura firme com calda escura e ligeiramente amarga de caramelo.'
    }
  ],
  bebidas: [
    {
      id: 'limonada-hortela',
      name: 'Limonada da casa com hortelã',
      price: 2.90,
      desc: 'Limão espremido no momento, hortelã esmagada e pouco açúcar.'
    },
    {
      id: 'cerveja-ipa',
      name: 'Cerveja artesanal IPA · 33 cl',
      price: 4.50,
      desc: 'Amargor seco e final cítrico que aguenta bem a brasa.'
    },
    {
      id: 'tinto-tejo',
      name: 'Tinto Regional do Tejo · garrafa 75 cl',
      price: 15.00,
      desc: 'Fruta madura e corpo franco para acompanhar as bochechas.'
    },
    {
      id: 'verde-copo',
      name: 'Vinho Verde branco · copo',
      price: 3.80,
      desc: 'Servido bem gelado, acidez viva para os petiscos.'
    },
    {
      id: 'agua-pedras',
      name: 'Água das Pedras + rodela de limão',
      price: 2.20,
      desc: 'Garrafa 25 cl bem fresca com gás.'
    }
  ]
};

document.addEventListener('DOMContentLoaded', () => {
  const fmtEUR = (value) =>
    `${value.toFixed(2).replace('.', ',')} €`;

  const escapeHtml = (str) =>
    String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));

  // 1. Navbar sólida ao fazer scroll
  const header = document.getElementById('site-header');
  const syncHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 24);
  syncHeader();
  window.addEventListener('scroll', syncHeader, { passive: true });

  // 2. Fallback suave caso alguma imagem externa falhe offline
  document.querySelectorAll('.editorial-img').forEach((img) => {
    img.addEventListener('error', () => {
      img.style.opacity = '0';
    }, { once: true });
  });

  // 3. Estado dinâmico do restaurante (Europe/Lisbon)
  const updateOpenStatus = () => {
    const pill = document.getElementById('hero-status');
    const text = document.getElementById('hero-status-text');
    if (!pill || !text) return;

    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: RESTAURANT.timezone,
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).formatToParts(new Date());

    const get = (t) => parts.find((p) => p.type === t)?.value || '';
    const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    const day = dayMap[get('weekday')] ?? 2;
    const mins = Number(get('hour')) * 60 + Number(get('minute'));

    pill.classList.remove('is-soon', 'is-closed');

    if (day === RESTAURANT.closedDay) {
      pill.classList.add('is-closed');
      text.textContent = 'Encerrado à segunda · Abrimos terça às 12h';
      return;
    }

    if (mins >= 12 * 60 && mins < 15 * 60) {
      text.textContent = `Aberto agora até às 15h · Entregas em ~${RESTAURANT.avgDeliveryMin} min`;
    } else if (mins >= 19 * 60 && mins < 23 * 60) {
      text.textContent = `Aberto hoje até às 23h · Entregas em ~${RESTAURANT.avgDeliveryMin} min`;
    } else if (mins < 12 * 60) {
      pill.classList.add('is-soon');
      text.textContent = 'Abrimos hoje às 12h · Já podes deixar pedido';
    } else if (mins >= 15 * 60 && mins < 19 * 60) {
      pill.classList.add('is-soon');
      text.textContent = `Abrimos hoje às 19h · Entregas em ~${RESTAURANT.avgDeliveryMin} min`;
    } else {
      pill.classList.add('is-closed');
      text.textContent = day === 0
        ? 'Fechado por hoje · Abrimos terça às 12h'
        : 'Fechado por hoje · Abrimos amanhã às 12h';
    }
  };
  updateOpenStatus();

  // 4. Ementa interativa com tabs e suporte a teclado
  const tabButtons = Array.from(document.querySelectorAll('.tab-btn'));
  const menuPanel = document.getElementById('panel-ementa');
  const menuList = document.getElementById('menu-list');

  const renderMenu = (category) => {
    const items = MENU_DATA[category] || [];
    if (!menuList) return;

    menuList.style.animation = 'none';
    void menuList.offsetWidth; // força reinício leve da transição
    menuList.style.animation = '';

    menuList.innerHTML = items.map((item) => `
      <article class="menu-item">
        <div class="menu-item-row">
          <span class="menu-item-name">
            ${escapeHtml(item.name)}${item.tag ? `<span class="menu-badge">${escapeHtml(item.tag)}</span>` : ''}
          </span>
          <span class="menu-dots" aria-hidden="true"></span>
          <span class="menu-item-price">${fmtEUR(item.price)}</span>
          <button
            type="button"
            class="menu-add"
            aria-label="Adicionar ${escapeHtml(item.name)} ao pedido"
            data-add-id="${escapeHtml(item.id)}"
            data-add-name="${escapeHtml(item.name)}"
            data-add-price="${item.price.toFixed(2)}"
          >+</button>
        </div>
        <p class="menu-item-desc">${escapeHtml(item.desc)}</p>
      </article>
    `).join('');
  };

  const selectTab = (btn) => {
    const category = btn.dataset.category;
    tabButtons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
      b.tabIndex = active ? 0 : -1;
    });
    menuPanel?.setAttribute('aria-labelledby', btn.id);
    renderMenu(category);
  };

  tabButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => selectTab(btn));
    btn.addEventListener('keydown', (e) => {
      let nextIdx = null;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabButtons.length;
      if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabButtons.length) % tabButtons.length;
      if (e.key === 'Home') nextIdx = 0;
      if (e.key === 'End') nextIdx = tabButtons.length - 1;
      if (nextIdx !== null) {
        e.preventDefault();
        selectTab(tabButtons[nextIdx]);
        tabButtons[nextIdx].focus();
      }
    });
  });

  renderMenu('entradas');

  // 5. Navegação mobile
  const menuToggle = document.getElementById('menu-toggle');
  const menuClose = document.getElementById('menu-close');
  const mobileNav = document.getElementById('mobile-nav');
  const navOverlay = document.getElementById('nav-overlay');
  const cartDrawer = document.getElementById('cart-drawer');
  const cartBackdrop = document.getElementById('cart-backdrop');

  const syncBodyScroll = () => {
    const open = (mobileNav && !mobileNav.hidden) || (cartDrawer && !cartDrawer.hidden);
    document.body.classList.toggle('no-scroll', Boolean(open));
  };

  const openMobileNav = () => {
    mobileNav.hidden = false;
    navOverlay.hidden = false;
    menuToggle?.setAttribute('aria-expanded', 'true');
    syncBodyScroll();
    window.setTimeout(() => menuClose?.focus(), 30);
  };

  const closeMobileNav = () => {
    if (!mobileNav || mobileNav.hidden) return;
    mobileNav.hidden = true;
    navOverlay.hidden = true;
    menuToggle?.setAttribute('aria-expanded', 'false');
    syncBodyScroll();
  };

  menuToggle?.addEventListener('click', openMobileNav);
  menuClose?.addEventListener('click', closeMobileNav);
  navOverlay?.addEventListener('click', closeMobileNav);
  mobileNav?.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMobileNav));

  // 6. Saco de pedido (Delivery / Recolha via WhatsApp)
  const cart = new Map();
  let orderMode = 'entrega';
  let toastTimer = null;

  const cartItemsEl = document.getElementById('cart-items');
  const cartSubtotalEl = document.getElementById('cart-subtotal');
  const cartFeeRow = document.getElementById('cart-fee-row');
  const cartFeeEl = document.getElementById('cart-fee');
  const cartTotalEl = document.getElementById('cart-total');
  const cartError = document.getElementById('cart-error');
  const addressField = document.getElementById('address-field');
  const mobileBarLabel = document.getElementById('mobile-bar-label');
  const mobileBarMeta = document.getElementById('mobile-bar-meta');
  const toastEl = document.getElementById('toast');
  const toastText = document.getElementById('toast-text');

  const showToast = (msg) => {
    if (!toastEl || !toastText) return;
    toastText.textContent = msg;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => { toastEl.hidden = true; }, 2600);
  };

  const getCartMetrics = () => {
    let count = 0;
    let subtotal = 0;
    cart.forEach((item) => {
      count += item.qty;
      subtotal += item.qty * item.price;
    });
    const fee = (orderMode === 'entrega' && count > 0 && subtotal < RESTAURANT.freeDeliveryFrom)
      ? RESTAURANT.deliveryFee
      : 0;
    return { count, subtotal, fee, total: subtotal + fee };
  };

  const renderCart = () => {
    const { count, subtotal, fee, total } = getCartMetrics();

    document.querySelectorAll('[data-cart-count]').forEach((el) => {
      el.textContent = String(count);
      el.hidden = count === 0;
    });

    if (mobileBarLabel && mobileBarMeta) {
      if (count > 0) {
        mobileBarLabel.textContent = `Ver pedido (${count})`;
        mobileBarMeta.textContent = fmtEUR(total);
      } else {
        mobileBarLabel.textContent = 'Pedir Delivery';
        mobileBarMeta.textContent = `WhatsApp · ~${RESTAURANT.avgDeliveryMin} min`;
      }
    }

    if (cartItemsEl) {
      if (count === 0) {
        cartItemsEl.innerHTML = '<div class="cart-empty">Ainda não escolheste nada. Junta os teus pratos em <strong>Mais Pedidos</strong> ou na <strong>Ementa</strong>.</div>';
      } else {
        cartItemsEl.innerHTML = Array.from(cart.values()).map((item) => `
          <div class="cart-item">
            <div>
              <div class="cart-item-name">${escapeHtml(item.name)}</div>
              <div class="cart-item-unit">${fmtEUR(item.price)} / unidade</div>
            </div>
            <div class="qty-ctrl">
              <button type="button" data-qty-id="${escapeHtml(item.id)}" data-delta="-1" aria-label="Diminuir quantidade">−</button>
              <span>${item.qty}</span>
              <button type="button" data-qty-id="${escapeHtml(item.id)}" data-delta="1" aria-label="Aumentar quantidade">+</button>
            </div>
          </div>
        `).join('');
      }
    }

    if (cartSubtotalEl) cartSubtotalEl.textContent = fmtEUR(subtotal);
    if (cartFeeRow) cartFeeRow.hidden = orderMode !== 'entrega';
    if (cartFeeEl) cartFeeEl.textContent = fee === 0 && count > 0 ? 'Grátis' : fmtEUR(fee);
    if (cartTotalEl) cartTotalEl.textContent = fmtEUR(total);
    if (addressField) addressField.hidden = orderMode !== 'entrega';
  };

  const addItem = (id, name, price, triggerBtn) => {
    const existing = cart.get(id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.set(id, { id, name, price: Number(price), qty: 1 });
    }
    renderCart();
    showToast(`${name} no saco`);

    if (triggerBtn && triggerBtn.classList.contains('btn')) {
      const original = triggerBtn.textContent;
      triggerBtn.classList.add('btn-is-added');
      triggerBtn.textContent = 'Adicionado ✓';
      window.setTimeout(() => {
        triggerBtn.classList.remove('btn-is-added');
        triggerBtn.textContent = original;
      }, 1150);
    }
  };

  const openCart = () => {
    closeMobileNav();
    toastEl.hidden = true;
    cartError.textContent = '';
    renderCart();
    cartDrawer.hidden = false;
    cartBackdrop.hidden = false;
    syncBodyScroll();
    window.setTimeout(() => document.getElementById('cart-close')?.focus(), 30);
  };

  const closeCart = () => {
    if (!cartDrawer || cartDrawer.hidden) return;
    cartDrawer.hidden = true;
    cartBackdrop.hidden = true;
    syncBodyScroll();
  };

  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add-id]');
    if (addBtn) {
      addItem(addBtn.dataset.addId, addBtn.dataset.addName, addBtn.dataset.addPrice, addBtn);
      return;
    }

    const qtyBtn = e.target.closest('[data-qty-id]');
    if (qtyBtn) {
      const id = qtyBtn.dataset.qtyId;
      const delta = Number(qtyBtn.dataset.delta);
      const item = cart.get(id);
      if (!item) return;
      item.qty += delta;
      if (item.qty <= 0) cart.delete(id);
      renderCart();
      return;
    }

    if (e.target.closest('[data-open-cart]')) {
      openCart();
    }
  });

  document.getElementById('cart-close')?.addEventListener('click', closeCart);
  cartBackdrop?.addEventListener('click', closeCart);

  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      orderMode = btn.dataset.mode;
      document.querySelectorAll('.mode-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      cartError.textContent = '';
      renderCart();
    });
  });

  document.getElementById('send-whatsapp')?.addEventListener('click', () => {
    const { count, subtotal, fee, total } = getCartMetrics();
    cartError.textContent = '';

    if (count === 0) {
      cartError.textContent = 'Adiciona pelo menos um prato antes de enviar.';
      return;
    }

    const name = document.getElementById('order-name').value.trim();
    const address = document.getElementById('order-address').value.trim();
    const notes = document.getElementById('order-notes').value.trim();

    if (name.length < 2) {
      cartError.textContent = 'Escreve o teu nome para identificarmos o pedido.';
      document.getElementById('order-name').focus();
      return;
    }

    if (orderMode === 'entrega' && address.length < 5) {
      cartError.textContent = 'Indica a morada completa para a entrega.';
      document.getElementById('order-address').focus();
      return;
    }

    const lines = [
      `Olá ${RESTAURANT.name}! Quero fazer um pedido (${orderMode === 'entrega' ? 'Entrega' : 'Recolha no balcão'}):`,
      ''
    ];
    cart.forEach((item) => {
      lines.push(`• ${item.qty}x ${item.name} (${fmtEUR(item.qty * item.price)})`);
    });
    lines.push('');
    lines.push(`Subtotal: ${fmtEUR(subtotal)}`);
    if (orderMode === 'entrega') {
      lines.push(`Entrega: ${fee === 0 ? 'Grátis' : fmtEUR(fee)}`);
    }
    lines.push(`Total estimado: ${fmtEUR(total)}`);
    lines.push('');
    lines.push(`Nome: ${name}`);
    if (orderMode === 'entrega') lines.push(`Morada: ${address}`);
    if (notes) lines.push(`Notas: ${notes}`);

    const url = `https://wa.me/${RESTAURANT.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCart();
      closeMobileNav();
    }
  });

  renderCart();
});