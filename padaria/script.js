'use strict';

/* ==========================================================================
   Dados centrais da padaria — altera aqui antes de publicar
   ========================================================================== */
const SHOP = {
  name: 'Forno do Largo',
  whatsapp: '351910000000',
  tz: 'Europe/Lisbon',
  storageKey: 'forno_do_largo_v2',
  deliveryFee: 2.5,
  freeMin: 20,
  bakes: [
    { key: '07:30', mins: 7 * 60 + 30, label: '07h30', what: 'papo-secos quentes' },
    { key: '09:00', mins: 9 * 60, label: '09h00', what: 'pão de campanha e broa' },
    { key: '12:00', mins: 12 * 60, label: '12h00', what: '2.ª fornada de papo-secos' },
    { key: '16:30', mins: 16 * 60 + 30, label: '16h30', what: 'pão com chouriço' }
  ]
};

/* ==========================================================================
   Catálogo editorial — itens com `img` aparecem em destaque fotográfico;
   os restantes compõem a ementa impressa mesmo por baixo.
   ========================================================================== */
const MENU = [
  // PÃO
  {
    id: 'papo-secos-6',
    cat: 'pao',
    name: 'Papo-Secos (6 un.)',
    price: 2.1,
    meta: 'Fornadas 07h30 e 12h00 · Saco de papel',
    desc: 'Côdea dourada e fina que estala no dente, fenda aberta e miolo leve ainda a fumegar. Perfeitos para o café da manhã ou para abrir com manteiga e queijo.',
    img: 'images/papo-secos.jpg',
    alt: 'Papo-secos dourados a sair de um saco de papel pardo, com um partido ao meio',
    featured: true
  },
  {
    id: 'pao-campanha',
    cat: 'pao',
    name: 'Pão de Campanha',
    price: 3.6,
    meta: 'Fornada 09h00 · 750 g',
    desc: 'Côdea grossa e escura, miolo macio e elástico com alvéolos abertos. 36h de fermentação fria. Peso: 750g.',
    img: 'images/pao-campanha.jpg',
    alt: 'Pão de campanha cortado em tábua de madeira com côdea grossa e miolo húmido'
  },
  {
    id: 'broa-milho',
    cat: 'pao',
    name: 'Broa de Milho',
    price: 3.4,
    meta: 'Fornada 09h00 · 700 g',
    desc: 'Milho amarelo escaldado e um toque de centeio. Casca fendida, sabor adocicado a cereal e fatia densa. Peso: 700g.',
    img: 'images/broa-milho.jpg',
    alt: 'Broa de milho fendida e enfarinhada com fatia cortada sobre linho cru'
  },
  {
    id: 'pao-agua',
    cat: 'pao',
    name: 'Pão de Água',
    price: 2.2,
    meta: 'Fornada 12h00 · 400 g · Côdea fina e miolo húmido para açorda ou sandes.'
  },
  {
    id: 'centeio-sementes',
    cat: 'pao',
    name: 'Centeio com Sementes',
    price: 4.1,
    meta: 'Fornada 09h00 · 650 g · Linhaça, girassol e sésamo tostado. Dura quatro dias.'
  },
  {
    id: 'espelta-integral',
    cat: 'pao',
    name: 'Espelta Integral',
    price: 3.9,
    meta: 'Fornada 12h00 · 600 g · Farinha T80, 24h a frio, sabor suave a noz.'
  },

  // PASTELARIA
  {
    id: 'pastel-nata-4',
    cat: 'pastelaria',
    name: 'Pastel de Nata (4 un.)',
    price: 5.4,
    meta: 'Fornadas 07h30 e 12h00 · Com canela',
    desc: 'Folhado estaladiço de manteiga e creme de gema bem tostado no topo. Saem em caixa baixa para não suar nem perder o estaladiço.',
    img: 'images/pastel-nata.jpg',
    alt: 'Tabuleiro metálico com pastéis de nata mornos de topo caramelizado',
    featured: true
  },
  {
    id: 'bola-berlim',
    cat: 'pastelaria',
    name: 'Bola de Berlim (2 un.)',
    price: 3.6,
    meta: 'Manhã · Massa fofa frita cedo e recheada na hora com creme de ovo.'
  },
  {
    id: 'croissant-brioche',
    cat: 'pastelaria',
    name: 'Croissant de Brioche (2 un.)',
    price: 3.4,
    meta: 'Manteiga dos Açores · Miolo em fios, pincelado com calda leve.'
  },
  {
    id: 'tartelete-maca',
    cat: 'pastelaria',
    name: 'Tartelete de Maçã e Canela',
    price: 2.6,
    meta: 'Fornada 09h00 · Individual · Base quebrada e maçã reineta assada.'
  },
  {
    id: 'queijada-requeijao',
    cat: 'pastelaria',
    name: 'Queijada de Requeijão (2 un.)',
    price: 3.2,
    meta: 'Fornada 16h30 · Raspa de limão, canela e interior húmido.'
  },

  // SALGADOS
  {
    id: 'pao-chourico',
    cat: 'salgados',
    name: 'Pão com Chouriço',
    price: 3.2,
    meta: 'Fornada 16h30 · Sai quente',
    desc: 'Massa tenra enrolada com fatias grossas de chouriço fumado e pimentão, para abrir ainda quente no caminho para casa.',
    img: 'images/pao-chourico.jpg',
    alt: 'Pão com chouriço partido ao meio sobre papel pardo',
    featured: true
  },
  {
    id: 'bola-carne',
    cat: 'salgados',
    name: 'Bola de Carne (2 fatias)',
    price: 4.5,
    meta: 'Fornada 16h30 · Chouriço, presunto e entrecosto em massa de azeite.'
  },
  {
    id: 'empada-galinha',
    cat: 'salgados',
    name: 'Empada de Galinha (2 un.)',
    price: 4.2,
    meta: 'Fornada 12h00 · Caldo apurado com salsa e limão em massa amanteigada.'
  },
  {
    id: 'folhado-alheira',
    cat: 'salgados',
    name: 'Folhado de Alheira',
    price: 2.8,
    meta: 'Manhã e almoço · Alheira grelhada com espinafres frescos.'
  },

  // PACKS / CABAZES
  {
    id: 'cabaz-mesa',
    cat: 'packs',
    name: 'Cabaz da Mesa (Fim de Semana)',
    price: 12.5,
    meta: 'Serve 4 a 6 pessoas',
    desc: '6 Papo-secos estaladiços, 1 Pão de Campanha, 1 Broa de Milho e 4 Pastéis de Nata prontos a ir para a mesa.',
    img: 'images/hero-paes-fundo.jpg',
    alt: 'Mesa com papo-secos dourados, pão de campanha e broa de milho',
    featured: true
  },
  {
    id: 'caixa-pequeno-almoco',
    cat: 'packs',
    name: 'Caixa Pequeno-Almoço',
    price: 10.9,
    meta: '4 pessoas · 6 Papo-secos, 2 Croissants, 2 Bolas de berlim e 2 Pastéis de nata.'
  },
  {
    id: 'pack-semanal',
    cat: 'packs',
    name: 'Pack Semanal de Casa',
    price: 9.8,
    meta: '1 Campanha, 1 Centeio com Sementes e 1 Pão de Água (ótimo para fatiar e congelar).'
  },
  {
    id: 'tabuleiro-lanche',
    cat: 'packs',
    name: 'Tabuleiro de Lanche / Empresa',
    price: 22.0,
    meta: '8 a 10 pessoas · Entrega grátis · 2 Pães com chouriço, 4 fatias de bola, 4 empadas e 6 natas.'
  }
];

const euro = (v) =>
  `${new Intl.NumberFormat('pt-PT', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v)} €`;

document.addEventListener('DOMContentLoaded', () => {
  let bag = readBag();
  let lastText = '';
  let toastTimer = null;

  function readBag() {
    try {
      const parsed = JSON.parse(localStorage.getItem(SHOP.storageKey) || '{}');
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }

  function writeBag() {
    try { localStorage.setItem(SHOP.storageKey, JSON.stringify(bag)); } catch {}
  }

  const findItem = (id) => MENU.find((x) => x.id === id);
  const bagCount = () => Object.values(bag).reduce((s, n) => s + n, 0);
  const bagSubtotal = () => Object.entries(bag).reduce((s, [id, q]) => {
    const it = findItem(id);
    return it ? s + it.price * q : s;
  }, 0);
  const isDelivery = () => document.querySelector('input[name="mode"]:checked')?.value === 'entrega';

  /* 1. Cabeçalho flutuante -> fundo creme no scroll */
  const masthead = document.getElementById('masthead');
  const syncMasthead = () => masthead?.classList.toggle('is-solid', window.scrollY > 40);
  syncMasthead();
  window.addEventListener('scroll', syncMasthead, { passive: true });

  /* 2. Horário real da próxima fornada (Europe/Lisbon) */
  function syncBakes() {
    const coverLabel = document.getElementById('cover-next-bake');
    const stops = document.querySelectorAll('.bake-stop');
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: SHOP.tz,
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).formatToParts(new Date());

    const get = (k) => parts.find((p) => p.type === k)?.value || '';
    const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    const day = dayMap[get('weekday')] ?? 2;
    const now = Number(get('hour')) * 60 + Number(get('minute'));

    stops.forEach((s) => {
      s.classList.remove('is-live', 'is-next');
      const st = s.querySelector('.bake-state');
      if (st) st.hidden = true;
    });

    if (day === 1) {
      if (coverLabel) coverLabel.textContent = 'Encerrados segunda · Fornada amanhã às 07h30';
      return;
    }

    const list = day === 0 ? SHOP.bakes.filter((b) => b.mins <= 12 * 60) : SHOP.bakes;
    const live = list.find((b) => now >= b.mins && now <= b.mins + 45);
    const next = list.find((b) => b.mins > now);

    if (live) {
      if (coverLabel) coverLabel.textContent = `A sair agora (${live.label}): ${live.what}`;
      const el = document.querySelector(`.bake-stop[data-time="${live.key}"]`);
      if (el) {
        el.classList.add('is-live');
        const st = el.querySelector('.bake-state');
        if (st) { st.textContent = 'A sair agora'; st.hidden = false; }
      }
      return;
    }

    if (next) {
      if (coverLabel) coverLabel.textContent = `Próxima fornada às ${next.label}`;
      const el = document.querySelector(`.bake-stop[data-time="${next.key}"]`);
      if (el) {
        el.classList.add('is-next');
        const st = el.querySelector('.bake-state');
        if (st) { st.textContent = 'Próxima'; st.hidden = false; }
      }
      return;
    }

    if (coverLabel) {
      coverLabel.textContent = day === 0
        ? 'Voltamos terça às 07h30'
        : 'Última fornada saiu · Amanhã às 07h30';
    }
  }
  syncBakes();

  /* 3. Renderização editorial da montra (destaque + pares + ementa) */
  const showcaseBody = document.getElementById('showcase-body');
  const tabs = Array.from(document.querySelectorAll('.cat-tab'));

  const addBtnMarkup = (id) => {
    const qty = bag[id] || 0;
    return `<button type="button" class="add-item-btn${qty ? ' in-bag' : ''}" data-add-id="${id}">${qty ? `+ Encomendar (${qty})` : '+ Encomendar'}</button>`;
  };

  function renderCategory(cat) {
    if (!showcaseBody) return;
    const items = MENU.filter((i) => i.cat === cat);
    const lead = items.find((i) => i.featured);
    const duo = items.filter((i) => i.img && !i.featured);
    const ledger = items.filter((i) => !i.img);

    let html = '';

    if (lead) {
      html += `
        <article class="editorial-lead">
          <figure>
            <img src="${lead.img}" alt="${lead.alt}" loading="lazy" />
          </figure>
          <div>
            <span class="ed-tag">${lead.meta}</span>
            <h3>${lead.name}</h3>
            <p>${lead.desc}</p>
            <div class="ed-buy-row">
              <span class="ed-price">${euro(lead.price)}</span>
              ${addBtnMarkup(lead.id)}
            </div>
          </div>
        </article>`;
    }

    if (duo.length) {
      html += `<div class="photo-duo">${duo.map((item) => `
        <article class="duo-card">
          <figure><img src="${item.img}" alt="${item.alt}" loading="lazy" /></figure>
          <div class="duo-body">
            <div class="duo-head">
              <h3>${item.name}</h3>
              <span class="duo-price">${euro(item.price)}</span>
            </div>
            <p class="duo-desc">${item.desc}</p>
            <div class="duo-foot">
              <span class="duo-meta">${item.meta}</span>
              ${addBtnMarkup(item.id)}
            </div>
          </div>
        </article>`).join('')}</div>`;
    }

    if (ledger.length) {
      html += `
        <div class="menu-ledger">
          <p class="ledger-title">Também na bancada</p>
          <ul class="ledger-list">
            ${ledger.map((item) => `
              <li class="ledger-row">
                <div class="ledger-main">
                  <div class="ledger-name-line">
                    <span class="ledger-name">${item.name}</span>
                    <span class="ledger-dots" aria-hidden="true"></span>
                  </div>
                  <span class="ledger-meta">${item.meta}</span>
                </div>
                <div class="ledger-side">
                  <span class="ledger-price">${euro(item.price)}</span>
                  ${addBtnMarkup(item.id)}
                </div>
              </li>`).join('')}
          </ul>
        </div>`;
    }

    showcaseBody.innerHTML = html;
  }

  function selectTab(btn) {
    tabs.forEach((t) => {
      const on = t === btn;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    showcaseBody?.setAttribute('aria-labelledby', btn.id);
    renderCategory(btn.dataset.cat);
  }

  tabs.forEach((btn, idx) => {
    btn.addEventListener('click', () => selectTab(btn));
    btn.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const next = e.key === 'ArrowRight'
        ? (idx + 1) % tabs.length
        : (idx - 1 + tabs.length) % tabs.length;
      tabs[next].focus();
      selectTab(tabs[next]);
    });
  });

  /* 4. Gavetas laterais (Menu & Saco) */
  const backdrop = document.getElementById('drawer-backdrop');
  const navDrawer = document.getElementById('nav-drawer');
  const bagDrawer = document.getElementById('bag-drawer');
  const navBurger = document.getElementById('nav-burger');
  const headerBagBtn = document.getElementById('header-bag-btn');

  function closeDrawers() {
    backdrop.hidden = true;
    navDrawer.hidden = true;
    bagDrawer.hidden = true;
    navBurger?.setAttribute('aria-expanded', 'false');
    headerBagBtn?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('lock-scroll');
  }

  function openDrawer(drawer, trigger) {
    closeDrawers();
    backdrop.hidden = false;
    drawer.hidden = false;
    trigger?.setAttribute('aria-expanded', 'true');
    document.body.classList.add('lock-scroll');
    drawer.querySelector('.drawer-close')?.focus();
  }

  navBurger?.addEventListener('click', () => openDrawer(navDrawer, navBurger));
  headerBagBtn?.addEventListener('click', () => openDrawer(bagDrawer, headerBagBtn));
  document.getElementById('hero-order-btn')?.addEventListener('click', () => openDrawer(bagDrawer));
  document.getElementById('guide-open-bag')?.addEventListener('click', () => openDrawer(bagDrawer));
  document.getElementById('dock-bag-btn')?.addEventListener('click', () => openDrawer(bagDrawer));
  document.getElementById('nav-to-bag')?.addEventListener('click', () => openDrawer(bagDrawer));
  document.getElementById('toast-open-bag')?.addEventListener('click', () => {
    document.getElementById('toast').hidden = true;
    openDrawer(bagDrawer);
  });

  backdrop?.addEventListener('click', closeDrawers);
  document.querySelectorAll('[data-close-drawer]').forEach((el) => el.addEventListener('click', closeDrawers));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawers();
  });

  /* 5. Estado do saco + toast */
  const bagItemsEl = document.getElementById('bag-items');
  const bagEmptyEl = document.getElementById('bag-empty');
  const bagClearRow = document.getElementById('bag-clear-row');
  const bagFeeRow = document.getElementById('bag-fee-row');
  const bagFeeEl = document.getElementById('bag-fee');
  const bagTotalEl = document.getElementById('bag-total');
  const bagHintEl = document.getElementById('bag-free-hint');
  const toastEl = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-msg');

  function showToast(name) {
    if (!toastEl || !toastMsg) return;
    toastMsg.textContent = `+1 ${name}`;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => { toastEl.hidden = true; }, 2500);
  }

  function addItem(id) {
    const it = findItem(id);
    if (!it) return;
    bag[id] = (bag[id] || 0) + 1;
    writeBag();
    syncBagUI();
    showToast(it.name);
  }

  function updateQty(id, delta) {
    const next = (bag[id] || 0) + delta;
    if (next <= 0) delete bag[id];
    else bag[id] = next;
    writeBag();
    syncBagUI();
  }

  function syncBagUI() {
    const count = bagCount();
    const sub = bagSubtotal();
    const deliv = isDelivery();
    const fee = deliv && sub > 0 && sub < SHOP.freeMin ? SHOP.deliveryFee : 0;
    const total = sub + fee;

    ['header-bag-count', 'dock-bag-count'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) { el.textContent = String(count); el.hidden = count === 0; }
    });
    ['guide-bag-count', 'nav-drawer-count'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(count);
    });

    document.querySelectorAll('.add-item-btn[data-add-id]').forEach((btn) => {
      const q = bag[btn.dataset.addId] || 0;
      btn.classList.toggle('in-bag', q > 0);
      btn.textContent = q ? `+ Encomendar (${q})` : '+ Encomendar';
    });

    const has = count > 0;
    bagEmptyEl.hidden = has;
    bagItemsEl.hidden = !has;
    bagClearRow.hidden = !has;

    if (has) {
      bagItemsEl.innerHTML = Object.entries(bag).map(([id, qty]) => {
        const it = findItem(id);
        if (!it) return '';
        return `
          <li class="bag-row">
            <div>
              <strong>${it.name}</strong>
              <small>${euro(it.price)} / un.</small>
            </div>
            <div class="bag-ctrl">
              <div class="qty-box">
                <button type="button" data-q-id="${id}" data-d="-1" aria-label="Menos uma unidade">−</button>
                <span>${qty}</span>
                <button type="button" data-q-id="${id}" data-d="1" aria-label="Mais uma unidade">+</button>
              </div>
              <span class="bag-line-total">${euro(it.price * qty)}</span>
            </div>
          </li>`;
      }).join('');
    }

    bagFeeRow.hidden = !deliv || !has;
    bagFeeEl.textContent = fee === 0 ? 'Grátis' : euro(fee);
    bagTotalEl.textContent = euro(total);

    if (deliv && has && sub < SHOP.freeMin) {
      bagHintEl.textContent = `Faltam ${euro(SHOP.freeMin - sub)} para entrega grátis.`;
      bagHintEl.hidden = false;
    } else {
      bagHintEl.hidden = true;
    }
  }

  document.body.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add-id]');
    if (addBtn) { addItem(addBtn.dataset.addId); return; }

    const qBtn = e.target.closest('[data-q-id]');
    if (qBtn) updateQty(qBtn.dataset.qId, Number(qBtn.dataset.d));
  });

  document.getElementById('bag-clear-btn')?.addEventListener('click', () => {
    bag = {};
    writeBag();
    syncBagUI();
  });

  const addrWrap = document.getElementById('b-addr-wrap');
  const addrInput = document.getElementById('b-addr');
  const slotLabel = document.getElementById('b-slot-label');

  document.querySelectorAll('input[name="mode"]').forEach((r) => {
    r.addEventListener('change', () => {
      const d = isDelivery();
      addrWrap.hidden = !d;
      addrInput.required = d;
      slotLabel.textContent = d ? 'Janela de entrega' : 'Hora de levantamento';
      syncBagUI();
    });
  });

  /* 6. Fecho de pedido para WhatsApp */
  const bagForm = document.getElementById('bag-form');
  const bagError = document.getElementById('bag-error');
  const bagDone = document.getElementById('bag-done');
  const bagFooter = document.getElementById('bag-footer');
  const bagSummary = document.getElementById('bag-summary');
  const bagWaLink = document.getElementById('bag-wa-link');
  const bagCopyBtn = document.getElementById('bag-copy-btn');

  bagForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    bagError.textContent = '';

    if (bagCount() === 0) {
      bagError.textContent = 'Adiciona pelo menos um pão ou bolo ao saco.';
      return;
    }

    const name = document.getElementById('b-name').value.trim();
    const phone = document.getElementById('b-phone').value.trim();
    const deliv = isDelivery();
    const addr = addrInput.value.trim();

    if (name.length < 2) {
      bagError.textContent = 'Escreve o teu nome para identificarmos o saco.';
      document.getElementById('b-name').focus();
      return;
    }
    if (phone.replace(/\D/g, '').length < 9) {
      bagError.textContent = 'Indica um número de telemóvel válido.';
      document.getElementById('b-phone').focus();
      return;
    }
    if (deliv && addr.length < 6) {
      bagError.textContent = 'Indica a morada para a entrega.';
      addrInput.focus();
      return;
    }

    const sub = bagSubtotal();
    const fee = deliv && sub < SHOP.freeMin ? SHOP.deliveryFee : 0;
    const day = document.getElementById('b-day').value;
    const slot = document.getElementById('b-slot').value;
    const notes = document.getElementById('b-notes').value.trim();

    const rows = Object.entries(bag).map(([id, q]) => {
      const it = findItem(id);
      return it ? `• ${q}x ${it.name} (${euro(it.price * q)})` : '';
    }).filter(Boolean);

    const lines = [
      `Olá ${SHOP.name}! Quero reservar:`,
      ...rows,
      '',
      `Modo: ${deliv ? 'Entrega local' : 'Levantamento no balcão'}`,
      `Quando: ${day} · ${slot}`,
      `Nome: ${name} (${phone})`
    ];
    if (deliv) lines.push(`Morada: ${addr}`);
    if (deliv) lines.push(`Entrega: ${fee === 0 ? 'Grátis' : euro(fee)}`);
    lines.push(`Total estimado: ${euro(sub + fee)}`);
    if (notes) lines.push(`Nota: ${notes}`);

    lastText = lines.join('\n');
    bagSummary.textContent = lastText;
    bagWaLink.href = `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(lastText)}`;

    bagForm.hidden = true;
    bagFooter.hidden = true;
    bagDone.hidden = false;
  });

  bagCopyBtn?.addEventListener('click', async () => {
    const label = bagCopyBtn.textContent;
    try {
      await navigator.clipboard.writeText(lastText);
      bagCopyBtn.textContent = 'Copiado ✓';
    } catch {
      bagCopyBtn.textContent = 'Seleciona e copia';
    }
    window.setTimeout(() => { bagCopyBtn.textContent = label; }, 1700);
  });

  document.getElementById('bag-back-btn')?.addEventListener('click', () => {
    bagDone.hidden = true;
    bagForm.hidden = false;
    bagFooter.hidden = false;
  });

  renderCategory('pao');
  syncBagUI();
});