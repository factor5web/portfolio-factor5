'use strict';

/* ==========================================================================
   CONFIGURAÇÃO DA PADARIA — altera aqui os dados reais antes de publicar
   ========================================================================== */
const BAKERY = {
  name: 'Forno do Largo',
  whatsapp: '351910000000', // formato internacional sem + nem espaços
  timezone: 'Europe/Lisbon',
  storageKey: 'forno_do_largo_saco_v1',
  deliveryFee: 2.50,
  freeDeliveryMin: 20.00,
  batches: [
    { key: '07:30', mins: 7 * 60 + 30, label: '07h30', items: 'carcaças e papo-secos' },
    { key: '09:00', mins: 9 * 60, label: '09h00', items: 'pão de campanha e broa' },
    { key: '12:00', mins: 12 * 60, label: '12h00', items: 'pão de água e espelta' },
    { key: '16:30', mins: 16 * 60 + 30, label: '16h30', items: 'pão com chouriço e bola' }
  ]
};

/* ==========================================================================
   CATÁLOGO DA MONTRA (4 separadores · preços unitários em €)
   ========================================================================== */
const CATALOG = [
  // PÃO (6)
  {
    id: 'pao-campanha',
    category: 'pao',
    code: 'P-01',
    name: 'Pão de Campanha',
    price: 3.60,
    tag: 'Fornada 09h00 · 750g',
    desc: 'Côdea grossa e escura, miolo macio e elástico com alvéolos abertos. 36h de fermentação fria. Peso: 750g.',
    img: 'img/pao-campanha.jpg',
    scene: 'Bola de pão de campanha cortada a meio sobre tábua de madeira, côdea tostada e miolo húmido.'
  },
  {
    id: 'broa-milho',
    category: 'pao',
    code: 'P-02',
    name: 'Broa de Milho e Centeio',
    price: 3.40,
    tag: 'Fornada 09h00 · 700g',
    desc: 'Milho amarelo escaldado e um toque de centeio. Casca fendida, sabor doce a cereais e miolo denso. Peso: 700g.',
    img: 'img/broa-milho.jpg',
    scene: 'Broa de milho rachada em cima, salpicada de farinha amarela em pano de linho cru.'
  },
  {
    id: 'pao-agua',
    category: 'pao',
    code: 'P-03',
    name: 'Pão de Água',
    price: 2.20,
    tag: 'Fornada 12h00 · 400g',
    desc: 'Côdea fina e estaladiça, miolo muito leve e húmido para açordas ou sandes de manteiga e queijo. Peso: 400g.',
    img: 'img/pao-agua.jpg',
    scene: 'Pão de água comprido com brilho dourado e farinha leve numa mesa com luz direta da janela.'
  },
  {
    id: 'carcacas-4',
    category: 'pao',
    code: 'P-04',
    name: 'Carcaças Estaladiças (4 un.)',
    price: 1.40,
    tag: 'Fornada 07h30 · Pack 4',
    desc: 'Papo-secos baixos de côdea estaladiça que não murcham depressa. Saem quentes logo às 07h30.',
    img: 'img/carcacas.jpg',
    scene: 'Saco de papel pardo aberto com quatro carcaças douradas ainda com fenda aberta.'
  },
  {
    id: 'centeio-sementes',
    category: 'pao',
    code: 'P-05',
    name: 'Centeio com Sementes',
    price: 4.10,
    tag: 'Fornada 09h00 · 650g',
    desc: 'Centeio escuro com linhaça, girassol e sésamo tostados. Aguenta fresco quatro dias sem torrar. Peso: 650g.',
    img: 'img/centeio-sementes.jpg',
    scene: 'Fatias grossas de pão de centeio escuro coberto de sementes crocantes sobre pedra mate.'
  },
  {
    id: 'espelta-integral',
    category: 'pao',
    code: 'P-06',
    name: 'Espelta Integral',
    price: 3.90,
    tag: 'Fornada 12h00 · 600g',
    desc: 'Sabor suave a noz, farinha T80 e 24h de descanso lento. Ótimo para torrar de manhã com azeite. Peso: 600g.',
    img: 'img/espelta.jpg',
    scene: 'Pão oval de espelta cortado em fatias regulares com migalhas soltas na bancada.'
  },

  // PASTELARIA (5)
  {
    id: 'pastel-nata-4',
    category: 'pastelaria',
    code: 'D-01',
    name: 'Pastel de Nata (4 un.)',
    price: 5.40,
    tag: 'Fornada 07h30 e 12h00',
    desc: 'Massa folhada estaladiça com manteiga e creme de gema bem queimado por cima. Levam saqueta de canela.',
    img: 'img/pastel-nata.jpg',
    scene: 'Tabuleiro metálico com pastéis de nata mornos de topo caramelizado e folhado bem aberto.'
  },
  {
    id: 'bola-berlim',
    category: 'pastelaria',
    code: 'D-02',
    name: 'Bola de Berlim (2 un.)',
    price: 3.60,
    tag: 'Com creme de ovo',
    desc: 'Massa fofa e leve, frita de manhã em óleo limpo e recheada no momento com creme de ovo caseiro.',
    img: 'img/bola-berlim.jpg',
    scene: 'Duas bolas de berlim partidas com creme amarelo brilhante e açúcar fino à volta.'
  },
  {
    id: 'croissant-brioche',
    category: 'pastelaria',
    code: 'D-03',
    name: 'Croissant de Brioche (2 un.)',
    price: 3.40,
    tag: 'Manteiga dos Açores',
    desc: 'Miolo macio em fios, leve brilho de calda sem encharcar. Bom simples ou aberto com fiambre e queijo.',
    img: 'img/croissant.jpg',
    scene: 'Dois croissants dourados acabados de sair sobre papel vegetal em cima de madeira clara.'
  },
  {
    id: 'tartelete-maca',
    category: 'pastelaria',
    code: 'D-04',
    name: 'Tartelete de Maçã e Canela',
    price: 2.60,
    tag: 'Individual · Forno 09h00',
    desc: 'Base quebrada fina, maçã reineta assada em lâminas e açúcar mascavado tostado nas pontas.',
    img: 'img/tartelete-maca.jpg',
    scene: 'Close-up de tartelete individual de maçã dourada com canela em pó e bordos estaladiços.'
  },
  {
    id: 'queijada-requeijao',
    category: 'pastelaria',
    code: 'D-05',
    name: 'Queijada de Requeijão (2 un.)',
    price: 3.20,
    tag: 'Fornada 16h30',
    desc: 'Requeijão fresco batido com raspa de limão e canela. Interior húmido e beira dourada.',
    img: 'img/queijada.jpg',
    scene: 'Duas queijadas assadas de topo rachado dourado sobre prato de cerâmica bege.'
  },

  // SALGADOS (4)
  {
    id: 'pao-chourico',
    category: 'salgados',
    code: 'S-01',
    name: 'Pão com Chouriço',
    price: 3.20,
    tag: 'Fornada 16h30 · Quente',
    desc: 'Massa de pão tenra enrolada com fatias de chouriço fumado e pimentão, para sair da loja ainda a fumegar.',
    img: 'img/pao-chourico.jpg',
    scene: 'Pão com chouriço partido a meio mostrando a gordura alaranjada e a massa bem cozida.'
  },
  {
    id: 'bola-carne',
    category: 'salgados',
    code: 'S-02',
    name: 'Bola de Carne (2 fatias)',
    price: 4.50,
    tag: 'Fornada 16h30',
    desc: 'Camadas de chouriço, presunto e entrecosto desfiado numa massa húmida e temperada com azeite.',
    img: 'img/bola-carne.jpg',
    scene: 'Duas fatias altas de bola de carne em tabuleiro de madeira com migalhas grossas.'
  },
  {
    id: 'empada-galinha',
    category: 'salgados',
    code: 'S-03',
    name: 'Empada de Galinha (2 un.)',
    price: 4.20,
    tag: 'Fornada 12h00',
    desc: 'Frango cozido lentamente com caldo, salsa e limão dentro de massa amanteigada que não se desfaz na mão.',
    img: 'img/empada-galinha.jpg',
    scene: 'Empadas de galinha douradas com uma aberta ao meio a revelar recheio bem ligado.'
  },
  {
    id: 'folhado-alheira',
    category: 'salgados',
    code: 'S-04',
    name: 'Folhado de Alheira',
    price: 2.80,
    tag: 'Com espinafres',
    desc: 'Massa folhada esfarelada com alheira grelhada e folha de espinafres. Bom para o almoço rápido.',
    img: 'img/folhado-alheira.jpg',
    scene: 'Folhado retangular bem folhado cortado na diagonal sobre saco de papel kraft.'
  },

  // PACKS / CABAZES (4)
  {
    id: 'cabaz-fim-semana',
    category: 'packs',
    code: 'C-01',
    name: 'Cabaz do Fim de Semana',
    price: 12.50,
    tag: 'Serve 4 a 6 pessoas',
    desc: '1 Pão de Campanha, 1 Broa de Milho, 4 Pastéis de Nata e 4 Carcaças prontas a ir para a mesa.',
    img: 'img/cabaz-fim-semana.jpg',
    scene: 'Saco grande de papel kraft na bancada cheio de pão, broa e caixa de pastéis de nata.'
  },
  {
    id: 'caixa-pequeno-almoco',
    category: 'packs',
    code: 'C-02',
    name: 'Caixa Pequeno-Almoço',
    price: 10.90,
    tag: '4 pessoas',
    desc: '4 Carcaças estaladiças, 2 Croissants de brioche, 2 Bolas de berlim e 2 Pastéis de nata.',
    img: 'img/caixa-pequeno-almoco.jpg',
    scene: 'Caixa de cartão simples aberta com pães e bolos de pequeno-almoço bem arrumados.'
  },
  {
    id: 'pack-semanal',
    category: 'packs',
    code: 'C-03',
    name: 'Pack Semanal de Casa',
    price: 9.80,
    tag: 'Para congelar fatiado',
    desc: '1 Pão de Campanha, 1 Centeio com Sementes e 1 Pão de Água (já vão fatiados se indicares nas notas).',
    img: 'img/pack-semanal.jpg',
    scene: 'Três pães inteiros lado a lado sobre pano de cozinha com farinha polvilhada.'
  },
  {
    id: 'tabuleiro-lanche',
    category: 'packs',
    code: 'C-04',
    name: 'Tabuleiro de Lanche / Empresa',
    price: 22.00,
    tag: '8 a 10 pessoas · Entrega grátis',
    desc: '2 Pães com chouriço, 4 fatias de bola de carne, 4 empadas de galinha e 6 pastéis de nata.',
    img: 'img/tabuleiro-lanche.jpg',
    scene: 'Tabuleiro de cartão pardo com salgados variados cortados em porções prontas a servir.'
  }
];

const euroFormatter = new Intl.NumberFormat('pt-PT', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});
const formatEuro = (val) => `${euroFormatter.format(val)} €`;

document.addEventListener('DOMContentLoaded', () => {
  let activeCategory = 'pao';
  let cart = loadCart();
  let lastOrderSummary = '';
  let toastTimer = null;

  function loadCart() {
    try {
      const raw = localStorage.getItem(BAKERY.storageKey);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(BAKERY.storageKey, JSON.stringify(cart));
    } catch {
      // ignora se o browser bloquear storage
    }
  }

  function getItem(id) {
    return CATALOG.find((item) => item.id === id);
  }

  function getCartCount() {
    return Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  }

  function getSubtotal() {
    return Object.entries(cart).reduce((sum, [id, qty]) => {
      const item = getItem(id);
      return item ? sum + item.price * qty : sum;
    }, 0);
  }

  // 1. Estado real da próxima fornada (Europe/Lisbon)
  function updateBatchStatus() {
    const heroBox = document.getElementById('hero-batch-status');
    const heroText = document.getElementById('hero-batch-text');
    const batchCards = document.querySelectorAll('.batch-item');

    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: BAKERY.timezone,
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).formatToParts(new Date());

    const get = (t) => parts.find((p) => p.type === t)?.value || '';
    const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    const day = dayMap[get('weekday')] ?? 2;
    const nowMins = Number(get('hour')) * 60 + Number(get('minute'));

    batchCards.forEach((el) => {
      el.classList.remove('is-live', 'is-next');
      const tag = el.querySelector('.batch-tag');
      if (tag) tag.hidden = true;
    });

    if (day === 1) {
      if (heroBox) heroBox.classList.add('is-closed');
      if (heroText) heroText.textContent = 'Encerrados hoje (segunda) · Fornada amanhã às 07h30';
      return;
    }

    if (day === 0 && nowMins >= 13 * 60) {
      if (heroBox) heroBox.classList.add('is-closed');
      if (heroText) heroText.textContent = 'Fornadas de domingo esgotadas · Voltamos terça às 07h30';
      return;
    }

    // Procura fornada a sair nos últimos 45 min
    const availableBatches = day === 0
      ? BAKERY.batches.filter((b) => b.mins <= 12 * 60)
      : BAKERY.batches;

    const liveBatch = availableBatches.find((b) => nowMins >= b.mins && nowMins <= b.mins + 45);
    const nextBatch = availableBatches.find((b) => b.mins > nowMins);

    if (heroBox) heroBox.classList.remove('is-closed');

    if (liveBatch) {
      if (heroText) heroText.textContent = `A sair agora (${liveBatch.label}): ${liveBatch.items}`;
      const el = document.querySelector(`.batch-item[data-batch-time="${liveBatch.key}"]`);
      if (el) {
        el.classList.add('is-live');
        const tag = el.querySelector('.batch-tag');
        if (tag) {
          tag.textContent = 'A sair agora';
          tag.hidden = false;
        }
      }
      return;
    }

    if (nextBatch) {
      if (heroText) heroText.textContent = `Próxima fornada às ${nextBatch.label} · ${nextBatch.items}`;
      const el = document.querySelector(`.batch-item[data-batch-time="${nextBatch.key}"]`);
      if (el) {
        el.classList.add('is-next');
        const tag = el.querySelector('.batch-tag');
        if (tag) {
          tag.textContent = 'Próxima';
          tag.hidden = false;
        }
      }
      return;
    }

    if (heroBox) heroBox.classList.add('is-closed');
    if (heroText) {
      heroText.textContent = day === 6
        ? 'Última fornada de hoje já saiu · Amanhã às 07h30'
        : 'Última fornada de hoje já saiu · Amanhã às 07h30';
    }
  }
  updateBatchStatus();

  // 2. Header subtle border on scroll
  const header = document.getElementById('site-header');
  const syncHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 24);
  syncHeader();
  window.addEventListener('scroll', syncHeader, { passive: true });

  // 3. Menu mobile
  const menuToggle = document.getElementById('menu-toggle');
  const menuClose = document.getElementById('menu-close');
  const mobileNav = document.getElementById('mobile-nav');
  const navOverlay = document.getElementById('nav-overlay');

  const openMenu = () => {
    if (!mobileNav || !navOverlay) return;
    mobileNav.hidden = false;
    navOverlay.hidden = false;
    menuToggle?.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
    window.setTimeout(() => menuClose?.focus(), 20);
  };

  const closeMenu = () => {
    if (!mobileNav || mobileNav.hidden) return;
    mobileNav.hidden = true;
    navOverlay.hidden = true;
    menuToggle?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
  };

  menuToggle?.addEventListener('click', openMenu);
  menuClose?.addEventListener('click', closeMenu);
  navOverlay?.addEventListener('click', closeMenu);
  mobileNav?.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  // 4. Montra de produtos com separadores (tabs)
  const productGrid = document.getElementById('product-grid');
  const panel = document.getElementById('panel-produtos');
  const tabBtns = Array.from(document.querySelectorAll('.tab-btn'));

  function renderProducts(category) {
    if (!productGrid) return;
    const items = CATALOG.filter((item) => item.category === category);

    productGrid.innerHTML = items.map((item) => {
      const qty = cart[item.id] || 0;
      const btnClass = qty > 0 ? 'add-btn has-qty' : 'add-btn';
      const btnText = qty > 0 ? `+ Encomendar (${qty})` : '+ Encomendar';

      return `
        <article class="product-card">
          <figure class="photo-slot photo-card">
            <div class="photo-brief">
              <span class="photo-code">${item.code} · 4:3</span>
              <p class="photo-scene">${item.scene}</p>
              <span class="photo-light">Luz natural · ${item.img}</span>
            </div>
            <img
              src="${item.img}"
              alt="${item.name}"
              class="photo-real"
              loading="lazy"
              onerror="this.remove()"
            />
          </figure>
          <div class="product-body">
            <div class="product-title-row">
              <h3 class="product-name">${item.name}</h3>
              <span class="product-price">${formatEuro(item.price)}</span>
            </div>
            <p class="product-desc">${item.desc}</p>
            <div class="product-foot">
              <span class="product-tag">${item.tag}</span>
              <button type="button" class="${btnClass}" data-add-id="${item.id}">
                ${btnText}
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function selectTab(btn) {
    const category = btn.dataset.category;
    activeCategory = category;
    tabBtns.forEach((t) => {
      const selected = t === btn;
      t.classList.toggle('is-active', selected);
      t.setAttribute('aria-selected', selected ? 'true' : 'false');
    });
    if (panel) panel.setAttribute('aria-labelledby', btn.id);
    renderProducts(category);
  }

  tabBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => selectTab(btn));
    btn.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const nextIdx = e.key === 'ArrowRight'
        ? (idx + 1) % tabBtns.length
        : (idx - 1 + tabBtns.length) % tabBtns.length;
      tabBtns[nextIdx].focus();
      selectTab(tabBtns[nextIdx]);
    });
  });

  // 5. Gestão do saco / encomenda
  const navCartCount = document.getElementById('nav-cart-count');
  const mobCartCount = document.getElementById('mob-cart-count');
  const drawerCartCount = document.getElementById('drawer-cart-count');
  const cartEmpty = document.getElementById('cart-empty');
  const cartList = document.getElementById('cart-list');
  const cartTotals = document.getElementById('cart-totals');
  const clearCartBtn = document.getElementById('clear-cart-btn');
  const subtotalEl = document.getElementById('cart-subtotal');
  const feeRow = document.getElementById('delivery-fee-row');
  const feeEl = document.getElementById('cart-delivery-fee');
  const totalEl = document.getElementById('cart-total');
  const deliveryHint = document.getElementById('delivery-hint');
  const toastEl = document.getElementById('cart-toast');
  const toastText = document.getElementById('cart-toast-text');

  function showToast(itemName) {
    if (!toastEl || !toastText) return;
    toastText.textContent = `+1 ${itemName}`;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  function isDeliveryMode() {
    const selected = document.querySelector('input[name="fulfillment"]:checked');
    return selected?.value === 'entrega';
  }

  function addToCart(id, notify = true) {
    const item = getItem(id);
    if (!item) return;
    cart[id] = (cart[id] || 0) + 1;
    saveCart();
    updateUI();
    if (notify) showToast(item.name);
  }

  function changeQty(id, delta) {
    const current = cart[id] || 0;
    const next = current + delta;
    if (next <= 0) {
      delete cart[id];
    } else {
      cart[id] = next;
    }
    saveCart();
    updateUI();
  }

  function updateUI() {
    const count = getCartCount();
    const subtotal = getSubtotal();
    const delivery = isDeliveryMode();
    const fee = delivery && subtotal > 0 && subtotal < BAKERY.freeDeliveryMin ? BAKERY.deliveryFee : 0;
    const total = subtotal + fee;

    if (navCartCount) {
      navCartCount.textContent = String(count);
      navCartCount.hidden = count === 0;
    }
    if (mobCartCount) {
      mobCartCount.textContent = String(count);
      mobCartCount.hidden = count === 0;
    }
    if (drawerCartCount) {
      drawerCartCount.textContent = String(count);
    }

    // Atualiza badges nos cartões visíveis da montra
    document.querySelectorAll('[data-add-id]').forEach((btn) => {
      const qty = cart[btn.dataset.addId] || 0;
      btn.classList.toggle('has-qty', qty > 0);
      btn.textContent = qty > 0 ? `+ Encomendar (${qty})` : '+ Encomendar';
    });

    const hasItems = count > 0;
    if (cartEmpty) cartEmpty.hidden = hasItems;
    if (cartList) cartList.hidden = !hasItems;
    if (cartTotals) cartTotals.hidden = !hasItems;
    if (clearCartBtn) clearCartBtn.hidden = !hasItems;

    if (cartList && hasItems) {
      cartList.innerHTML = Object.entries(cart).map(([id, qty]) => {
        const item = getItem(id);
        if (!item) return '';
        return `
          <li class="cart-item">
            <div class="cart-item-info">
              <strong>${item.name}</strong>
              <span>${formatEuro(item.price)} / un.</span>
            </div>
            <div class="cart-item-actions">
              <div class="qty-stepper" aria-label="Quantidade de ${item.name}">
                <button type="button" class="qty-btn" data-qty-id="${id}" data-delta="-1" aria-label="Retirar uma unidade">−</button>
                <span class="qty-val">${qty}</span>
                <button type="button" class="qty-btn" data-qty-id="${id}" data-delta="1" aria-label="Adicionar uma unidade">+</button>
              </div>
              <span class="cart-line-price">${formatEuro(item.price * qty)}</span>
            </div>
          </li>
        `;
      }).join('');
    }

    if (subtotalEl) subtotalEl.textContent = formatEuro(subtotal);
    if (feeRow) feeRow.hidden = !delivery || !hasItems;
    if (feeEl) feeEl.textContent = fee === 0 ? 'Grátis' : formatEuro(fee);
    if (totalEl) totalEl.textContent = formatEuro(total);

    if (deliveryHint) {
      if (delivery && hasItems && subtotal < BAKERY.freeDeliveryMin) {
        const remaining = BAKERY.freeDeliveryMin - subtotal;
        deliveryHint.textContent = `Faltam ${formatEuro(remaining)} para entrega grátis na zona.`;
        deliveryHint.hidden = false;
      } else {
        deliveryHint.hidden = true;
      }
    }
  }

  // Event delegation nos produtos e carrinho
  productGrid?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add-id]');
    if (!btn) return;
    addToCart(btn.dataset.addId, true);
  });

  cartList?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-qty-id]');
    if (!btn) return;
    changeQty(btn.dataset.qtyId, Number(btn.dataset.delta));
  });

  document.querySelectorAll('[data-quick-add]').forEach((chip) => {
    chip.addEventListener('click', () => addToCart(chip.dataset.quickAdd, true));
  });

  clearCartBtn?.addEventListener('click', () => {
    cart = {};
    saveCart();
    updateUI();
  });

  // Alternar Levantamento / Entrega
  const addressField = document.getElementById('address-field');
  const addressInput = document.getElementById('ord-address');
  const slotLabel = document.getElementById('slot-label');

  document.querySelectorAll('input[name="fulfillment"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      const delivery = isDeliveryMode();
      if (addressField) addressField.hidden = !delivery;
      if (addressInput) addressInput.required = delivery;
      if (slotLabel) {
        slotLabel.textContent = delivery ? 'Janela de entrega' : 'Hora de levantamento';
      }
      updateUI();
    });
  });

  // 6. Validação e geração da encomenda para WhatsApp
  const orderForm = document.getElementById('order-form');
  const orderError = document.getElementById('order-error');
  const orderConfirmation = document.getElementById('order-confirmation');
  const orderRefEl = document.getElementById('order-ref');
  const summaryBox = document.getElementById('order-summary-text');
  const waLink = document.getElementById('wa-order-link');
  const copyBtn = document.getElementById('copy-order-btn');
  const editBtn = document.getElementById('edit-order-btn');

  orderForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!orderError) return;
    orderError.textContent = '';

    if (getCartCount() === 0) {
      orderError.textContent = 'Adiciona pelo menos um pão ou bolo ao saco antes de enviar.';
      return;
    }

    const name = document.getElementById('ord-name').value.trim();
    const phone = document.getElementById('ord-phone').value.trim();
    const digits = phone.replace(/\D/g, '');
    const day = document.getElementById('ord-day').value;
    const slot = document.getElementById('ord-slot').value;
    const notes = document.getElementById('ord-notes').value.trim();
    const delivery = isDeliveryMode();
    const address = addressInput ? addressInput.value.trim() : '';

    if (name.length < 2) {
      orderError.textContent = 'Indica o teu nome para identificarmos o saco no balcão.';
      document.getElementById('ord-name').focus();
      return;
    }

    if (digits.length < 9) {
      orderError.textContent = 'Indica um número de telemóvel válido (mínimo 9 dígitos).';
      document.getElementById('ord-phone').focus();
      return;
    }

    if (delivery && address.length < 6) {
      orderError.textContent = 'Indica a morada completa para fazermos a entrega.';
      addressInput?.focus();
      return;
    }

    const subtotal = getSubtotal();
    const fee = delivery && subtotal < BAKERY.freeDeliveryMin ? BAKERY.deliveryFee : 0;
    const total = subtotal + fee;
    const ref = `ENC-${String(Math.floor(100 + Math.random() * 900))}`;

    const itemLines = Object.entries(cart).map(([id, qty]) => {
      const item = getItem(id);
      return item ? `- ${qty}x ${item.name} (${formatEuro(item.price * qty)})` : '';
    }).filter(Boolean);

    const lines = [
      `ENCOMENDA ${ref} — ${BAKERY.name}`,
      `Modo: ${delivery ? 'Entrega na zona' : 'Levantamento no balcão'}`,
      `Quando: ${day} · ${slot}`,
      `Nome: ${name}`,
      `Telemóvel: ${phone}`
    ];

    if (delivery) lines.push(`Morada: ${address}`);
    lines.push('', 'Itens:');
    lines.push(...itemLines);
    if (delivery) lines.push(`Entrega: ${fee === 0 ? 'Grátis' : formatEuro(fee)}`);
    lines.push(`Total estimado: ${formatEuro(total)}`);
    if (notes) lines.push(`Notas: ${notes}`);

    lastOrderSummary = lines.join('\n');

    if (orderRefEl) orderRefEl.textContent = ref;
    if (summaryBox) summaryBox.textContent = lastOrderSummary;
    if (waLink) {
      waLink.href = `https://wa.me/${BAKERY.whatsapp}?text=${encodeURIComponent(lastOrderSummary)}`;
    }

    orderForm.hidden = true;
    orderConfirmation.hidden = false;
  });

  copyBtn?.addEventListener('click', async () => {
    if (!lastOrderSummary) return;
    const original = copyBtn.textContent;
    try {
      await navigator.clipboard.writeText(lastOrderSummary);
      copyBtn.textContent = 'Resumo copiado ✓';
    } catch {
      copyBtn.textContent = 'Seleciona e copia manualmente';
    }
    window.setTimeout(() => {
      copyBtn.textContent = original;
    }, 1800);
  });

  editBtn?.addEventListener('click', () => {
    orderForm.hidden = false;
    orderConfirmation.hidden = true;
  });

  // Render inicial
  renderProducts(activeCategory);
  updateUI();
});