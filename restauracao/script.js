/* ==========================================================================
   Configuração central — Forno & Chapa
   Valores monetários em cêntimos para evitar erros de arredondamento.
   ========================================================================== */
const CONFIG = {
  brandName: "Forno & Chapa",
  whatsappNumber: "351910000000", // Número demonstrativo (sem '+' nem espaços)
  phoneDisplay: "+351 910 000 000",
  phoneHref: "tel:+351910000000",
  email: "pedidos@exemplo-factor5.pt",
  address: "Rua da Fonte, n.º 18 — Centro, Portugal",
  minDeliveryCents: 1200,
  pickupEta: "15–20 min",
  zones: {
    zona_a: {
      label: "Zona A (até 3 km)",
      feeCents: 200,
      eta: "25–35 min"
    },
    zona_b: {
      label: "Zona B (3 a 6 km)",
      feeCents: 350,
      eta: "35–45 min"
    }
  },
  // Horários em minutos desde a meia-noite (terça a domingo; segunda encerrado)
  schedule: {
    closedDay: 1, // 0 = domingo, 1 = segunda, ...
    counter: [
      { start: 12 * 60, end: 15 * 60 },
      { start: 18 * 60 + 30, end: 23 * 60 }
    ],
    delivery: [
      { start: 12 * 60 + 15, end: 14 * 60 + 30 },
      { start: 19 * 60, end: 22 * 60 + 30 }
    ]
  },
  categories: [
    {
      id: "pizzas",
      label: "Pizzas em Forno de Pedra",
      shortLabel: "Pizzas",
      photo: {
        ratio: "photo-16x9",
        tag: "Fotografia · 16:9",
        caption: "Bancada de pedra enfarinhada com massa aberta à mão e forno aceso ao fundo ligeiramente desfocado."
      }
    },
    {
      id: "hamburgueres",
      label: "Hambúrgueres de Bairro",
      shortLabel: "Hambúrgueres",
      photo: {
        ratio: "photo-4x3",
        tag: "Fotografia · 4:3",
        caption: "Hambúrguer em pão brioche cortado a meio sobre papel vegetal, junto a dose de batata frita caseira."
      }
    },
    {
      id: "acompanhamentos",
      label: "Acompanhamentos e Entradas",
      shortLabel: "Acompanhamentos"
    },
    {
      id: "bebidas",
      label: "Bebidas",
      shortLabel: "Bebidas"
    },
    {
      id: "menus",
      label: "Menus",
      shortLabel: "Menus"
    }
  ],
  menu: [
    {
      id: "margarida",
      category: "pizzas",
      name: "Margarida",
      description: "Molho de tomate, mozzarella, manjericão fresco e fio de azeite.",
      priceCents: 950
    },
    {
      id: "fiambre-cogumelos",
      category: "pizzas",
      name: "Fiambre e Cogumelos",
      description: "Molho de tomate, mozzarella, fiambre e cogumelos frescos.",
      priceCents: 1150
    },
    {
      id: "chourico-azeitonas",
      category: "pizzas",
      name: "Chouriço e Azeitonas",
      description: "Molho de tomate, mozzarella, chouriço curado, cebola roxa e azeitonas pretas.",
      priceCents: 1250
    },
    {
      id: "presunto-ilha",
      category: "pizzas",
      name: "Presunto e Queijo da Ilha",
      description: "Molho de tomate, mozzarella, queijo da ilha, presunto curado e rúcula.",
      priceCents: 1400
    },
    {
      id: "classico",
      category: "hamburgueres",
      name: "O Clássico",
      description: "Carne de vaca (150 g), pão brioche, queijo cheddar, alface, tomate e molho da casa.",
      priceCents: 850
    },
    {
      id: "cogumelos-alho",
      category: "hamburgueres",
      name: "Cogumelos e Alho",
      description: "Carne de vaca (150 g), pão brioche, cogumelos frescos salteados, mozzarella e maionese de alho.",
      priceCents: 950
    },
    {
      id: "ilha-bacon",
      category: "hamburgueres",
      name: "Queijo da Ilha e Bacon",
      description: "Carne de vaca (150 g), pão brioche, queijo da ilha, bacon tostado e cebola caramelizada.",
      priceCents: 1100
    },
    {
      id: "batata-caseira",
      category: "acompanhamentos",
      name: "Batata Frita Caseira",
      description: "Dose individual com casca e maionese de alho.",
      priceCents: 300
    },
    {
      id: "batata-doce",
      category: "acompanhamentos",
      name: "Batata-Doce Frita",
      description: "Dose individual com flor de sal e molho de iogurte e ervas.",
      priceCents: 380
    },
    {
      id: "pao-alho",
      category: "acompanhamentos",
      name: "Pão de Alho com Queijo",
      description: "Massa fina do forno de pedra, alho, orégãos e mozzarella.",
      priceCents: 450
    },
    {
      id: "agua",
      category: "bebidas",
      name: "Água Mineral (50 cl)",
      description: "Lisa ou com gás (indicar nas observações).",
      priceCents: 150
    },
    {
      id: "refrigerante",
      category: "bebidas",
      name: "Refrigerante (33 cl)",
      description: "Lata fresca: cola, laranja ou chá frio de limão (indicar nas observações).",
      priceCents: 220
    },
    {
      id: "cerveja",
      category: "bebidas",
      name: "Cerveja (33 cl)",
      description: "Garrafa fresca: com ou sem álcool (indicar nas observações).",
      priceCents: 260
    },
    {
      id: "menu-classico",
      category: "menus",
      name: "Menu Clássico",
      description: "Hambúrguer O Clássico, batata frita caseira e bebida (33 cl).",
      priceCents: 1150
    },
    {
      id: "menu-dois",
      category: "menus",
      name: "Menu Dois em Casa",
      description: "2 pizzas (Margarida ou Fiambre e Cogumelos), 1 pão de alho com queijo e 2 bebidas (33 cl).",
      priceCents: 2450
    }
  ]
};

const state = {
  activeCategory: "all",
  cart: {}, // { itemId: quantity }
  fulfillment: "entrega",
  deliveryZone: "zona_a",
  payment: "MB WAY"
};

/* Utilitários */
function formatEUR(cents) {
  return `${(cents / 100).toFixed(2).replace(".", ",")} €`;
}

function getItemById(id) {
  return CONFIG.menu.find((item) => item.id === id);
}

function isInRange(minutes, ranges) {
  return ranges.some((r) => minutes >= r.start && minutes < r.end);
}

function formatMinutes(total) {
  const h = String(Math.floor(total / 60)).padStart(2, "0");
  const m = String(total % 60).padStart(2, "0");
  return `${h}h${m}`;
}

/* Sobreposição opcional da marca via URL (?marca=...) */
function applyUrlBrandOverride() {
  const params = new URLSearchParams(window.location.search);
  const custom = params.get("marca");
  if (!custom) return;

  const clean = custom.trim().slice(0, 40);
  if (!clean) return;

  CONFIG.brandName = clean;
  document.title = `${clean} — Pizzas em Forno de Pedra e Hambúrgueres`;
  document.querySelectorAll(".js-brand-name").forEach((el) => {
    el.textContent = clean;
  });
}

function initContacts() {
  document.querySelectorAll(".js-brand-name").forEach((el) => {
    el.textContent = CONFIG.brandName;
  });

  const addr = document.getElementById("footer-address");
  if (addr) addr.textContent = CONFIG.address;

  const phone = document.getElementById("footer-phone");
  if (phone) {
    phone.textContent = CONFIG.phoneDisplay;
    phone.href = CONFIG.phoneHref;
  }

  const email = document.getElementById("footer-email");
  if (email) {
    email.textContent = CONFIG.email;
    email.href = `mailto:${CONFIG.email}`;
  }
}

/* Estado dinâmico de abertura (fuso horário Europe/Lisbon) */
function getLisbonClock() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Lisbon",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).formatToParts(new Date());

  const map = {};
  parts.forEach((p) => {
    map[p.type] = p.value;
  });

  const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const hour = Number(map.hour) % 24;
  const minute = Number(map.minute);

  return {
    day: dayMap[map.weekday] ?? new Date().getDay(),
    minutes: hour * 60 + minute
  };
}

function updateLiveStatus() {
  const { day, minutes } = getLisbonClock();
  const isClosedDay = day === CONFIG.schedule.closedDay;
  const counterOpen = !isClosedDay && isInRange(minutes, CONFIG.schedule.counter);
  const deliveryOpen = !isClosedDay && isInRange(minutes, CONFIG.schedule.delivery);

  let shortText = "Encerrado agora";
  let detailText = "Encerrado · Abre amanhã às 12h00";

  if (counterOpen) {
    if (deliveryOpen) {
      const slot = CONFIG.schedule.delivery.find((r) => minutes >= r.start && minutes < r.end);
      shortText = "Aberto agora";
      detailText = `Aberto agora · Entregas ativas até às ${formatMinutes(slot.end)}`;
    } else {
      const slot = CONFIG.schedule.counter.find((r) => minutes >= r.start && minutes < r.end);
      shortText = "Balcão aberto";
      const nextDelivery = CONFIG.schedule.delivery.find((r) => minutes < r.start);
      detailText = nextDelivery
        ? `Balcão aberto até às ${formatMinutes(slot.end)} · Entregas às ${formatMinutes(nextDelivery.start)}`
        : `Balcão aberto até às ${formatMinutes(slot.end)} · Entregas já encerradas`;
    }
  } else if (isClosedDay) {
    detailText = "Encerrado à segunda-feira · Abre terça às 12h00";
  } else if (minutes < CONFIG.schedule.counter[0].start) {
    detailText = "Encerrado · Abre hoje às 12h00";
  } else if (minutes < CONFIG.schedule.counter[1].start) {
    detailText = "Encerrado para intervalo · Reabre hoje às 18h30";
  } else if (day === 0) {
    detailText = "Encerrado · Abre terça às 12h00";
  } else {
    detailText = "Encerrado · Abre amanhã às 12h00";
  }

  const headerStatus = document.getElementById("header-status");
  const heroStatus = document.getElementById("hero-status");

  [headerStatus, heroStatus].forEach((el) => {
    if (el) el.classList.toggle("is-open", counterOpen);
  });

  document.querySelectorAll(".js-status-short").forEach((el) => {
    el.textContent = shortText;
  });

  const detailEl = document.getElementById("status-detail");
  if (detailEl) detailEl.textContent = detailText;
}

/* Renderização dos filtros e da ementa */
function renderCategoryTabs() {
  const tabsEl = document.getElementById("category-tabs");
  if (!tabsEl) return;

  const tabs = [{ id: "all", shortLabel: "Tudo" }, ...CONFIG.categories];

  tabsEl.replaceChildren(
    ...tabs.map((tab) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.role = "tab";
      btn.className = "tab-btn";
      btn.dataset.category = tab.id;
      const active = state.activeCategory === tab.id;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
      btn.textContent = tab.shortLabel;
      return btn;
    })
  );
}

function createQtyStepper(itemId, itemName, qty) {
  const wrap = document.createElement("div");
  wrap.className = "qty-control";

  const minus = document.createElement("button");
  minus.type = "button";
  minus.className = "qty-btn";
  minus.dataset.action = "dec";
  minus.dataset.itemId = itemId;
  minus.textContent = "−";
  minus.setAttribute("aria-label", `Remover uma unidade de ${itemName}`);

  const val = document.createElement("span");
  val.className = "qty-value";
  val.textContent = String(qty);

  const plus = document.createElement("button");
  plus.type = "button";
  plus.className = "qty-btn";
  plus.dataset.action = "inc";
  plus.dataset.itemId = itemId;
  plus.textContent = "+";
  plus.setAttribute("aria-label", `Adicionar mais uma unidade de ${itemName}`);

  wrap.append(minus, val, plus);
  return wrap;
}

function createMenuRow(item) {
  const row = document.createElement("article");
  row.className = "menu-row";

  const info = document.createElement("div");
  info.className = "menu-item-info";

  const name = document.createElement("h4");
  name.className = "menu-item-name";
  name.textContent = item.name;

  const desc = document.createElement("p");
  desc.className = "menu-item-desc";
  desc.textContent = item.description;

  info.append(name, desc);

  const action = document.createElement("div");
  action.className = "menu-item-action";

  const price = document.createElement("span");
  price.className = "menu-item-price";
  price.textContent = formatEUR(item.priceCents);

  const qty = state.cart[item.id] || 0;
  let control;
  if (qty > 0) {
    control = createQtyStepper(item.id, item.name, qty);
  } else {
    control = document.createElement("button");
    control.type = "button";
    control.className = "btn-add";
    control.dataset.action = "inc";
    control.dataset.itemId = item.id;
    control.textContent = "Adicionar";
    control.setAttribute("aria-label", `Adicionar ${item.name}`);
  }

  action.append(price, control);
  row.append(info, action);
  return row;
}

function renderMenu() {
  const container = document.getElementById("menu-container");
  if (!container) return;

  const groupsToShow =
    state.activeCategory === "all"
      ? CONFIG.categories
      : CONFIG.categories.filter((c) => c.id === state.activeCategory);

  container.replaceChildren(
    ...groupsToShow.map((cat) => {
      const items = CONFIG.menu.filter((item) => item.category === cat.id);
      const section = document.createElement("div");
      section.className = "menu-group";

      const header = document.createElement("div");
      header.className = "menu-group-header";

      const title = document.createElement("h3");
      title.textContent = cat.label;

      const count = document.createElement("span");
      count.className = "menu-group-count";
      count.textContent = items.length === 1 ? "1 opção" : `${items.length} opções`;

      header.append(title, count);
      section.append(header);

      const list = document.createElement("div");
      list.className = "menu-list";
      items.forEach((item) => list.append(createMenuRow(item)));

      if (cat.photo && cat.id === "hamburgueres") {
        const split = document.createElement("div");
        split.className = "menu-group-with-photo";

        const fig = document.createElement("figure");
        fig.className = `photo-frame ${cat.photo.ratio} menu-group-photo`;
        const ph = document.createElement("div");
        ph.className = "photo-placeholder";
        const tag = document.createElement("span");
        tag.className = "photo-tag";
        tag.textContent = cat.photo.tag;
        const p = document.createElement("p");
        p.textContent = cat.photo.caption;
        ph.append(tag, p);
        fig.append(ph);

        split.append(fig, list);
        section.append(split);
      } else {
        if (cat.photo) {
          const fig = document.createElement("figure");
          fig.className = `photo-frame ${cat.photo.ratio} menu-group-photo`;
          const ph = document.createElement("div");
          ph.className = "photo-placeholder";
          const tag = document.createElement("span");
          tag.className = "photo-tag";
          tag.textContent = cat.photo.tag;
          const p = document.createElement("p");
          p.textContent = cat.photo.caption;
          ph.append(tag, p);
          fig.append(ph);
          section.append(fig);
        }
        section.append(list);
      }

      return section;
    })
  );
}

/* Cálculos do pedido */
function calculateOrder() {
  const lines = [];
  let itemCount = 0;
  let subtotalCents = 0;

  CONFIG.menu.forEach((item) => {
    const qty = state.cart[item.id] || 0;
    if (qty <= 0) return;
    const lineCents = qty * item.priceCents;
    itemCount += qty;
    subtotalCents += lineCents;
    lines.push({
      id: item.id,
      name: item.name,
      unitCents: item.priceCents,
      qty,
      lineCents
    });
  });

  const isDelivery = state.fulfillment === "entrega";
  const zone = CONFIG.zones[state.deliveryZone];
  const feeCents = isDelivery && itemCount > 0 ? zone.feeCents : 0;
  const eta = isDelivery ? zone.eta : CONFIG.pickupEta;
  const totalCents = subtotalCents + feeCents;
  const missingMinCents = isDelivery
    ? Math.max(0, CONFIG.minDeliveryCents - subtotalCents)
    : 0;

  return {
    lines,
    itemCount,
    subtotalCents,
    feeCents,
    eta,
    totalCents,
    isDelivery,
    zoneLabel: zone.label,
    missingMinCents
  };
}

function renderCartSummary() {
  const order = calculateOrder();
  const cartEl = document.getElementById("cart-items");
  const clearBtn = document.getElementById("clear-cart");

  document.querySelectorAll(".js-cart-count").forEach((el) => {
    el.textContent = String(order.itemCount);
  });

  clearBtn.hidden = order.itemCount === 0;

  if (order.lines.length === 0) {
    const empty = document.createElement("p");
    empty.className = "cart-empty";
    empty.textContent = "Ainda não adicionou artigos. Escolha a partir da ementa acima.";
    cartEl.replaceChildren(empty);
  } else {
    cartEl.replaceChildren(
      ...order.lines.map((line) => {
        const row = document.createElement("div");
        row.className = "cart-row";

        const left = document.createElement("div");
        const title = document.createElement("p");
        title.className = "cart-row-name";
        title.textContent = line.name;
        const sub = document.createElement("p");
        sub.className = "cart-row-sub";
        sub.textContent = `${formatEUR(line.unitCents)} cada`;
        left.append(title, sub);

        const right = document.createElement("div");
        right.className = "cart-row-controls";
        const stepper = createQtyStepper(line.id, line.name, line.qty);
        const price = document.createElement("span");
        price.className = "cart-row-price";
        price.textContent = formatEUR(line.lineCents);
        right.append(stepper, price);

        row.append(left, right);
        return row;
      })
    );
  }

  document.getElementById("summary-subtotal").textContent = formatEUR(order.subtotalCents);

  const feeLabel = document.getElementById("summary-fee-label");
  const feeValue = document.getElementById("summary-fee");
  if (order.isDelivery) {
    feeLabel.textContent = order.zoneLabel.replace(" (", " · ").replace(")", "");
    feeValue.textContent =
      order.itemCount > 0 ? formatEUR(order.feeCents) : formatEUR(CONFIG.zones[state.deliveryZone].feeCents);
  } else {
    feeLabel.textContent = "Levantamento ao balcão";
    feeValue.textContent = "0,00 €";
  }

  document.getElementById("summary-eta").textContent = order.eta;
  document.getElementById("summary-total").textContent = formatEUR(order.totalCents);

  const minNote = document.getElementById("min-order-note");
  if (order.isDelivery && order.itemCount > 0 && order.missingMinCents > 0) {
    minNote.textContent = `Faltam ${formatEUR(order.missingMinCents)} para atingir o pedido mínimo de entrega (${formatEUR(CONFIG.minDeliveryCents)}).`;
    minNote.hidden = false;
  } else {
    minNote.hidden = true;
    minNote.textContent = "";
  }

  // Barra fixa em telemóvel
  const mobileBar = document.getElementById("mobile-bar");
  const showBar = order.itemCount > 0;
  mobileBar.hidden = !showBar;
  document.body.classList.toggle("has-mobile-bar", showBar);
  document.getElementById("mobile-bar-count").textContent =
    order.itemCount === 1 ? "1 artigo" : `${order.itemCount} artigos`;
  document.getElementById("mobile-bar-total").textContent = formatEUR(order.totalCents);
}

function syncFormVisibility() {
  const isDelivery = state.fulfillment === "entrega";
  document.getElementById("delivery-zone-wrap").hidden = !isDelivery;
  document.getElementById("address-fields").hidden = !isDelivery;
  document.getElementById("payment-card-label").textContent = isDelivery
    ? "Multibanco na entrega"
    : "Multibanco no balcão";

  document.getElementById("customer-address").required = isDelivery;
  document.getElementById("customer-postal").required = isDelivery;

  document.getElementById("change-wrap").hidden = state.payment !== "Dinheiro";
}

function updatePreviewIfOpen() {
  const panel = document.getElementById("preview-panel");
  if (!panel.hidden) {
    document.getElementById("preview-text").textContent = buildWhatsAppMessage(calculateOrder());
  }
}

function buildWhatsAppMessage(order) {
  const name = document.getElementById("customer-name").value.trim() || "(por preencher)";
  const phone = document.getElementById("customer-phone").value.trim() || "(por preencher)";
  const address = document.getElementById("customer-address").value.trim();
  const postal = document.getElementById("customer-postal").value.trim();
  const complement = document.getElementById("customer-complement").value.trim();
  const notes = document.getElementById("order-notes").value.trim();
  const cashChange = document.getElementById("cash-change").value.trim();

  const paymentLabel =
    state.payment === "Multibanco"
      ? order.isDelivery
        ? "Multibanco na entrega"
        : "Multibanco no balcão"
      : state.payment;

  const lines = [
    `Pedido — ${CONFIG.brandName}`,
    "",
    `Modo: ${order.isDelivery ? `Entrega ao domicílio (${order.zoneLabel})` : "Levantamento ao balcão"}`,
    `Tempo estimado: ${order.eta}`,
    "",
    "Artigos:"
  ];

  if (order.lines.length === 0) {
    lines.push("- (nenhum artigo selecionado)");
  } else {
    order.lines.forEach((line) => {
      lines.push(`- ${line.qty}x ${line.name}: ${formatEUR(line.lineCents)}`);
    });
  }

  lines.push("");
  lines.push(`Subtotal: ${formatEUR(order.subtotalCents)}`);
  lines.push(
    order.isDelivery
      ? `Taxa de entrega: ${formatEUR(order.feeCents)}`
      : "Taxa de entrega: 0,00 €"
  );
  lines.push(`Total: ${formatEUR(order.totalCents)}`);
  lines.push("");
  lines.push(`Nome: ${name}`);
  lines.push(`Telemóvel: ${phone}`);

  if (order.isDelivery) {
    const fullAddress = [address, complement, postal].filter(Boolean).join(", ");
    lines.push(`Morada: ${fullAddress || "(por preencher)"}`);
  }

  lines.push(`Pagamento: ${paymentLabel}`);
  if (state.payment === "Dinheiro" && cashChange) {
    lines.push(`Troco para: ${cashChange}`);
  }
  if (notes) {
    lines.push(`Observações: ${notes}`);
  }

  return lines.join("\n");
}

/* Validação do formulário */
function clearValidationErrors() {
  ["name", "phone", "address", "postal"].forEach((key) => {
    const err = document.getElementById(`err-${key}`);
    err.hidden = true;
    err.textContent = "";
  });

  [
    "customer-name",
    "customer-phone",
    "customer-address",
    "customer-postal"
  ].forEach((id) => {
    document.getElementById(id).removeAttribute("aria-invalid");
  });

  const alert = document.getElementById("form-alert");
  alert.hidden = true;
  alert.textContent = "";
}

function setFieldError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const err = document.getElementById(errorId);
  input.setAttribute("aria-invalid", "true");
  err.textContent = message;
  err.hidden = false;
  return input;
}

function validateOrder(order) {
  clearValidationErrors();
  const alertEl = document.getElementById("form-alert");
  let firstInvalid = null;

  if (order.itemCount === 0) {
    alertEl.textContent = "Adicione pelo menos um artigo da ementa antes de concluir o pedido.";
    alertEl.hidden = false;
    document.getElementById("ementa").scrollIntoView({ behavior: "smooth" });
    return false;
  }

  if (order.isDelivery && order.missingMinCents > 0) {
    alertEl.textContent = `O pedido mínimo para entrega ao domicílio é ${formatEUR(CONFIG.minDeliveryCents)}. Faltam ${formatEUR(order.missingMinCents)}.`;
    alertEl.hidden = false;
    return false;
  }

  const name = document.getElementById("customer-name").value.trim();
  if (name.length < 2) {
    firstInvalid = setFieldError("customer-name", "err-name", "Indique o seu nome.");
  }

  const rawPhone = document.getElementById("customer-phone").value.replace(/\s|-/g, "");
  const cleanPhone = rawPhone.replace(/^\+351/, "");
  if (!/^\d{9}$/.test(cleanPhone)) {
    const el = setFieldError(
      "customer-phone",
      "err-phone",
      "Indique um número de telemóvel válido com 9 dígitos."
    );
    if (!firstInvalid) firstInvalid = el;
  }

  if (order.isDelivery) {
    const address = document.getElementById("customer-address").value.trim();
    if (address.length < 5) {
      const el = setFieldError(
        "customer-address",
        "err-address",
        "Indique a rua e número da morada de entrega."
      );
      if (!firstInvalid) firstInvalid = el;
    }

    const postal = document.getElementById("customer-postal").value.trim();
    if (!/^\d{4}-\d{3}$/.test(postal)) {
      const el = setFieldError(
        "customer-postal",
        "err-postal",
        "Utilize o formato 0000-000."
      );
      if (!firstInvalid) firstInvalid = el;
    }
  }

  if (firstInvalid) {
    alertEl.textContent = "Verifique os campos assinalados acima antes de enviar.";
    alertEl.hidden = false;
    firstInvalid.focus();
    return false;
  }

  return true;
}

/* Atualização da quantidade */
function changeItemQty(itemId, delta) {
  if (!getItemById(itemId)) return;
  const current = state.cart[itemId] || 0;
  const next = Math.max(0, Math.min(30, current + delta));
  if (next === 0) {
    delete state.cart[itemId];
  } else {
    state.cart[itemId] = next;
  }
  renderMenu();
  renderCartSummary();
  updatePreviewIfOpen();
}

/* Eventos */
function bindEvents() {
  // Menu móvel
  const menuToggle = document.getElementById("menu-toggle");
  const siteNav = document.getElementById("site-nav");
  menuToggle.addEventListener("click", () => {
    const open = siteNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
      siteNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });

  // Separadores de categoria
  document.getElementById("category-tabs").addEventListener("click", (event) => {
    const btn = event.target.closest("[data-category]");
    if (!btn) return;
    state.activeCategory = btn.dataset.category;
    renderCategoryTabs();
    renderMenu();
  });

  // Botões adicionar / quantidade (na ementa e no resumo)
  document.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-action][data-item-id]");
    if (!btn) return;
    const delta = btn.dataset.action === "inc" ? 1 : -1;
    changeItemQty(btn.dataset.itemId, delta);
  });

  // Limpar pedido
  document.getElementById("clear-cart").addEventListener("click", () => {
    state.cart = {};
    renderMenu();
    renderCartSummary();
    updatePreviewIfOpen();
    document.getElementById("order-success").hidden = true;
  });

  // Modo de receção
  document.querySelectorAll('input[name="fulfillment"]').forEach((radio) => {
    radio.addEventListener("change", (event) => {
      state.fulfillment = event.target.value;
      clearValidationErrors();
      syncFormVisibility();
      renderCartSummary();
      updatePreviewIfOpen();
    });
  });

  // Zona de entrega
  document.getElementById("delivery-zone").addEventListener("change", (event) => {
    state.deliveryZone = event.target.value;
    renderCartSummary();
    updatePreviewIfOpen();
  });

  // Método de pagamento
  document.querySelectorAll('input[name="payment"]').forEach((radio) => {
    radio.addEventListener("change", (event) => {
      state.payment = event.target.value;
      syncFormVisibility();
      updatePreviewIfOpen();
    });
  });

  // Formatação automática do código postal (0000-000)
  document.getElementById("customer-postal").addEventListener("input", (event) => {
    const digits = event.target.value.replace(/\D/g, "").slice(0, 7);
    event.target.value = digits.length > 4 ? `${digits.slice(0, 4)}-${digits.slice(4)}` : digits;
    updatePreviewIfOpen();
  });

  // Atualiza pré-visualização quando o utilizador escreve no formulário
  document.getElementById("order-form").addEventListener("input", () => {
    updatePreviewIfOpen();
  });

  // Pré-visualizar mensagem
  const previewToggle = document.getElementById("preview-toggle");
  const previewPanel = document.getElementById("preview-panel");
  previewToggle.addEventListener("click", () => {
    const willOpen = previewPanel.hidden;
    previewPanel.hidden = !willOpen;
    previewToggle.setAttribute("aria-expanded", String(willOpen));
    previewToggle.textContent = willOpen ? "Ocultar mensagem" : "Pré-visualizar mensagem";
    if (willOpen) {
      document.getElementById("preview-text").textContent = buildWhatsAppMessage(calculateOrder());
    }
  });

  // Copiar texto
  const copyBtn = document.getElementById("copy-preview");
  copyBtn.addEventListener("click", async () => {
    const text = document.getElementById("preview-text").textContent;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const temp = document.createElement("textarea");
      temp.value = text;
      document.body.append(temp);
      temp.select();
      document.execCommand("copy");
      temp.remove();
    }
    copyBtn.textContent = "Texto copiado";
    setTimeout(() => {
      copyBtn.textContent = "Copiar texto";
    }, 1800);
  });

  // Submissão do pedido para WhatsApp
  document.getElementById("order-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const order = calculateOrder();
    if (!validateOrder(order)) return;

    const message = buildWhatsAppMessage(order);
    const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;

    const fallbackLink = document.getElementById("fallback-wa-link");
    fallbackLink.href = waUrl;
    document.getElementById("order-success").hidden = false;

    const previewText = document.getElementById("preview-text");
    previewText.textContent = message;

    window.location.href = waUrl;
  });
}

/* Arranque */
document.addEventListener("DOMContentLoaded", () => {
  applyUrlBrandOverride();
  initContacts();
  updateLiveStatus();
  renderCategoryTabs();
  renderMenu();
  syncFormVisibility();
  renderCartSummary();
  bindEvents();
  setInterval(updateLiveStatus, 60000);
});