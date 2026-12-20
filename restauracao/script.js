/* Taberna da Calçada — Ementa, extras/notas por prato, encomenda e reserva de mesa */
const CONFIG = {
  brandName: "Taberna da Calçada",
  whatsappNumber: "351910000000",
  phoneDisplay: "+351 910 000 000",
  phoneHref: "tel:+351910000000",
  email: "mesa@exemplo-factor5.pt",
  closedDays: [1], // 1 = segunda-feira
  schedule: [
    { start: 12 * 60, end: 15 * 60, label: "almoço" },
    { start: 19 * 60, end: 23 * 60, label: "jantar" }
  ],
  orderSlots: ["12h15", "12h45", "13h15", "13h45", "19h15", "19h45", "20h15", "20h45", "21h15", "21h45"],
  reservationSlots: {
    lunch: ["12h30", "13h00", "13h30", "14h00"],
    dinner: ["19h30", "20h00", "20h30", "21h00", "21h30", "22h00"]
  },
  deliveryZones: [
    { id: "centro", label: "Centro histórico", feeCents: 250, minOrderCents: 1800, estimate: "30–40 min" },
    { id: "adjacentes", label: "Bairros adjacentes", feeCents: 350, minOrderCents: 2400, estimate: "35–50 min" },
    { id: "periferia", label: "Periferia até 6 km", feeCents: 450, minOrderCents: 3000, estimate: "45–60 min" }
  ],
  extrasByGroup: {
    pizza: [
      { id: "burrata", label: "Burrata fresca", priceCents: 280 },
      { id: "presunto", label: "Presunto curado", priceCents: 250 },
      { id: "cogumelos", label: "Cogumelos assados", priceCents: 150 },
      { id: "rucula", label: "Extra rúcula", priceCents: 100 },
      { id: "azeite-picante", label: "Azeite picante da casa", priceCents: 80 },
      { id: "sem-oregaos", label: "Sem orégãos", priceCents: 0 }
    ],
    petisco: [
      { id: "pao-extra", label: "Pão de massa mãe extra", priceCents: 200 },
      { id: "compota-figo", label: "Compota de figo", priceCents: 150 },
      { id: "azeite-picante", label: "Azeite picante da casa", priceCents: 80 }
    ],
    sobremesa: [
      { id: "gelado-baunilha", label: "Bola de gelado de baunilha", priceCents: 180 },
      { id: "frutos-vermelhos", label: "Calda de frutos vermelhos", priceCents: 100 }
    ],
    bebida: [
      { id: "sem-gelo", label: "Sem gelo", priceCents: 0 },
      { id: "com-limao", label: "Com rodela de limão", priceCents: 0 }
    ]
  },
  categories: [
    { id: "partilhar", label: "Para Partilhar" },
    { id: "pizzas", label: "Pizzas de Massa Mãe" },
    { id: "sobremesas", label: "Sobremesas" },
    { id: "bebidas", label: "Vinhos & Bebidas" }
  ],
  dishes: [
    { id: "focaccia-alecrim", category: "partilhar", extraGroup: "petisco", name: "Focaccia de alecrim e flor de sal", description: "Massa de fermentação longa assada na pedra, servida com azeite virgem extra e alecrim.", priceCents: 550, tag: "Vegetariano" },
    { id: "tabua-queijos", category: "partilhar", extraGroup: "petisco", name: "Tábua de queijos regionais", description: "Três queijos portugueses curados, nozes tostadas, compota de abóbora e pão do forno.", priceCents: 1250, tag: "Vegetariano" },
    { id: "pica-pau-taberna", category: "partilhar", extraGroup: "petisco", name: "Pica-pau de vazia à taberna", description: "Tiras de novilho salteadas em alho, louro e cerveja artesanal, com pickles caseiros.", priceCents: 1380, tag: "" },
    { id: "cogumelos-alho", category: "partilhar", extraGroup: "petisco", name: "Cogumelos Portobello no forno", description: "Assados em barro com alho, tomilho-limão e lascas de queijo curado.", priceCents: 890, tag: "Vegetariano" },

    { id: "margarida-casa", category: "pizzas", extraGroup: "pizza", name: "Margarida da Calçada", description: "Tomate San Marzano, mozzarella fior di latte, manjericão fresco e fio de azeite.", priceCents: 1150, tag: "Vegetariano" },
    { id: "presunto-rucula", category: "pizzas", extraGroup: "pizza", name: "Presunto curado e rúcula", description: "Base de tomate e mozzarella, presunto curado fatiado à mão e rúcula fresca após o forno.", priceCents: 1480, tag: "Clássica" },
    { id: "chourico-cebola", category: "pizzas", extraGroup: "pizza", name: "Chouriço do Ribatejo e cebola roxa", description: "Tomate, mozzarella, rodelas finas de chouriço fumado, cebola caramelizada e orégãos.", priceCents: 1420, tag: "" },
    { id: "quatro-queijos", category: "pizzas", extraGroup: "pizza", name: "Quatro queijos portugueses", description: "Base branca com mozzarella, queijo de cabra curado, ilha de São Jorge e requeijão.", priceCents: 1390, tag: "Vegetariano" },
    { id: "cogumelos-trufa", category: "pizzas", extraGroup: "pizza", name: "Cogumelos silvestres e tomilho", description: "Base branca, mistura de cogumelos salteados, mozzarella, tomilho fresco e azeite trufado.", priceCents: 1450, tag: "Vegetariano" },
    { id: "diavola-casa", category: "pizzas", extraGroup: "pizza", name: "Salame picante e mel de alecrim", description: "Tomate, mozzarella, salame picante, malagueta suave e toque final de mel.", priceCents: 1460, tag: "Picante" },

    { id: "tiramisu-casa", category: "sobremesas", extraGroup: "sobremesa", name: "Tiramisu clássico", description: "Café expresso, creme de mascarpone leve e cacau amargo.", priceCents: 520, tag: "" },
    { id: "mousse-chocolate", category: "sobremesas", extraGroup: "sobremesa", name: "Mousse de chocolate 70%", description: "Servida com flor de sal e fio de azeite doce.", priceCents: 480, tag: "" },
    { id: "tarte-queijo", category: "sobremesas", extraGroup: "sobremesa", name: "Tarte de queijo basca", description: "Interior cremoso cozido no forno a alta temperatura.", priceCents: 550, tag: "" },

    { id: "vinho-tinto-casa", category: "bebidas", extraGroup: null, name: "Vinho tinto da casa (garrafa 75 cl)", description: "Seleção regional do Tejo, encorpado e seco.", priceCents: 1400, tag: "" },
    { id: "vinho-branco-casa", category: "bebidas", extraGroup: null, name: "Vinho branco da casa (garrafa 75 cl)", description: "Fresco e mineral, servido bem frio.", priceCents: 1400, tag: "" },
    { id: "limonada-hortela", category: "bebidas", extraGroup: "bebida", name: "Limonada fresca com hortelã", description: "Preparada no momento com limão espremido.", priceCents: 320, tag: "" },
    { id: "agua-pedras", category: "bebidas", extraGroup: "bebida", name: "Água com gás (25 cl)", description: "Servida fresca em garrafa de vidro.", priceCents: 200, tag: "" }
  ]
};

/*
 * Preparado para futura ligação a Webhook / Google Sheets Apps Script (CRM Factor 5).
 * Mantém `enabled: false` até configurar o URL real da implementação.
 */
const WEBHOOK_CONFIG = {
  enabled: false,
  endpointUrl: "",
  timeoutMs: 5000
};

async function registarNoWebhook(payload) {
  if (!WEBHOOK_CONFIG.enabled || !WEBHOOK_CONFIG.endpointUrl) {
    return { ok: true, skipped: true };
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), WEBHOOK_CONFIG.timeoutMs);
  try {
    const response = await fetch(WEBHOOK_CONFIG.endpointUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    return { ok: response.ok, status: response.status };
  } catch (error) {
    return { ok: false, error: String(error) };
  } finally {
    clearTimeout(timer);
  }
}

const state = {
  activeCategory: "all",
  activeDrawerTab: "order",
  cart: [], // { key, dishId, extraIds, note, qty }
  orderMode: "pickup",
  deliveryZoneId: CONFIG.deliveryZones[0].id,
  orderDate: "",
  orderSlot: CONFIG.orderSlots[0],
  resDate: "",
  resShift: "dinner",
  resSlot: CONFIG.reservationSlots.dinner[0],
  modalDishId: null,
  modalEditingKey: null,
  modalQty: 1,
  lastFocused: null
};

const formatEUR = (cents) => `${(cents / 100).toFixed(2).replace(".", ",")} €`;
const getDish = (id) => CONFIG.dishes.find((d) => d.id === id);
const getCategoryLabel = (id) => CONFIG.categories.find((c) => c.id === id)?.label || "";
const getExtrasForDish = (dish) => (dish?.extraGroup ? CONFIG.extrasByGroup[dish.extraGroup] || [] : []);
const getZone = (id) => CONFIG.deliveryZones.find((z) => z.id === id) || CONFIG.deliveryZones[0];

function buildCartKey(dishId, extraIds, note) {
  const sortedExtras = [...extraIds].sort().join(",");
  return `${dishId}::${sortedExtras}::${note.trim().toLowerCase()}`;
}

function getItemUnitCents(item) {
  const dish = getDish(item.dishId);
  if (!dish) return 0;
  const extras = getExtrasForDish(dish);
  const extrasTotal = item.extraIds.reduce((acc, exId) => {
    const found = extras.find((e) => e.id === exId);
    return acc + (found ? found.priceCents : 0);
  }, 0);
  return dish.priceCents + extrasTotal;
}

function getCartTotals() {
  const count = state.cart.reduce((acc, item) => acc + item.qty, 0);
  const subtotalCents = state.cart.reduce((acc, item) => acc + getItemUnitCents(item) * item.qty, 0);
  const zone = getZone(state.deliveryZoneId);
  const feeCents = state.orderMode === "delivery" && count > 0 ? zone.feeCents : 0;
  const totalCents = subtotalCents + feeCents;
  const belowMin = state.orderMode === "delivery" && count > 0 && subtotalCents < zone.minOrderCents;
  return { count, subtotalCents, feeCents, totalCents, zone, belowMin };
}

/* Datas e fuso horário de Lisboa */
function toISODate(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function parseISODate(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const [y, m, d] = iso.split("-").map(Number);
  const parsed = new Date(y, m - 1, d);
  return parsed.getFullYear() === y && parsed.getMonth() === m - 1 && parsed.getDate() === d ? parsed : null;
}

function getTodayLisbon() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Lisbon",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());
  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  return parseISODate(`${map.year}-${map.month}-${map.day}`);
}

function findNextOpenDate(fromDate) {
  const cursor = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate());
  for (let i = 0; i < 14; i += 1) {
    if (!CONFIG.closedDays.includes(cursor.getDay())) return cursor;
    cursor.setDate(cursor.getDate() + 1);
  }
  return cursor;
}

function formatDatePt(iso) {
  const d = parseISODate(iso);
  if (!d) return "";
  return new Intl.DateTimeFormat("pt-PT", { weekday: "long", day: "numeric", month: "long" }).format(d);
}

function getLisbonClock() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Lisbon",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).formatToParts(new Date());
  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  return {
    day: dayMap[map.weekday] ?? new Date().getDay(),
    minutes: (Number(map.hour) % 24) * 60 + Number(map.minute)
  };
}

const formatClock = (total) => `${String(Math.floor(total / 60)).padStart(2, "0")}h${String(total % 60).padStart(2, "0")}`;

function getDateValidationError(iso) {
  if (!iso) return "Escolha uma data.";
  const parsed = parseISODate(iso);
  if (!parsed) return "A data indicada não é válida.";
  if (parsed < getTodayLisbon()) return "Escolha uma data igual ou posterior ao dia de hoje.";
  if (CONFIG.closedDays.includes(parsed.getDay())) {
    return "Encerramos à segunda-feira. Escolha entre terça e domingo.";
  }
  return "";
}

/* Inicialização de contactos, imagens e estado */
function initLinks() {
  const infoMsg = `Olá! Gostaria de obter uma informação na ${CONFIG.brandName}.`;
  const infoUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(infoMsg)}`;
  document.getElementById("header-wa-link").href = infoUrl;
  document.getElementById("footer-wa").href = infoUrl;

  const changeMsg = [
    `Olá! Preciso de alterar ou cancelar uma reserva na ${CONFIG.brandName}.`,
    "",
    "Nome: ",
    "Data e hora atuais: ",
    "Nova preferência: "
  ].join("\n");
  document.getElementById("change-reservation-wa").href = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(changeMsg)}`;

  const phoneEl = document.getElementById("footer-phone");
  phoneEl.textContent = CONFIG.phoneDisplay;
  phoneEl.href = CONFIG.phoneHref;

  const emailEl = document.getElementById("footer-email");
  emailEl.textContent = CONFIG.email;
  emailEl.href = `mailto:${CONFIG.email}`;
}

function initImageFallbacks() {
  [
    { imgId: "sala-img", fallbackId: "sala-fallback" },
    { imgId: "pizza-img", fallbackId: "pizza-fallback" }
  ].forEach(({ imgId, fallbackId }) => {
    const img = document.getElementById(imgId);
    const fallback = document.getElementById(fallbackId);
    if (!img || !fallback) return;

    const showFallback = () => {
      img.hidden = true;
      fallback.hidden = false;
    };
    img.addEventListener("error", showFallback);
    if (img.complete && img.naturalWidth === 0) showFallback();
  });
}

function updateLiveStatus() {
  const indicator = document.getElementById("status-indicator");
  const textEl = document.getElementById("status-text");
  const { day, minutes } = getLisbonClock();

  const isClosedDay = CONFIG.closedDays.includes(day);
  const currentRange = !isClosedDay
    ? CONFIG.schedule.find((r) => minutes >= r.start && minutes < r.end)
    : null;

  indicator.classList.toggle("is-open", Boolean(currentRange));

  if (currentRange) {
    textEl.textContent = `Aberto agora · ${currentRange.label} até às ${formatClock(currentRange.end)}`;
  } else if (day === 1) {
    textEl.textContent = "Encerrado · abre terça às 12h00";
  } else if (minutes < CONFIG.schedule[0].start) {
    textEl.textContent = "Encerrado · almoço a partir das 12h00";
  } else if (minutes < CONFIG.schedule[1].start) {
    textEl.textContent = "Pausa · jantar a partir das 19h00";
  } else if (day === 0) {
    textEl.textContent = "Encerrado · abre terça às 12h00";
  } else {
    textEl.textContent = "Encerrado · abre amanhã às 12h00";
  }
}

/* Renderização da ementa */
function renderCategoryTabs() {
  const container = document.getElementById("category-tabs");
  const items = [{ id: "all", label: "Toda a carta" }, ...CONFIG.categories];

  container.replaceChildren(
    ...items.map((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.role = "tab";
      btn.className = "tab-btn";
      btn.dataset.category = cat.id;
      const isActive = state.activeCategory === cat.id;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
      btn.textContent = cat.label;
      return btn;
    })
  );
}

function getDishCartQty(dishId) {
  return state.cart
    .filter((item) => item.dishId === dishId)
    .reduce((acc, item) => acc + item.qty, 0);
}

function createDishRow(dish) {
  const row = document.createElement("article");
  row.className = "menu-row";

  const main = document.createElement("div");
  main.className = "menu-row-main";

  const titleLine = document.createElement("div");
  titleLine.className = "menu-title-line";
  const name = document.createElement("h3");
  name.className = "menu-item-name";
  name.textContent = dish.name;
  titleLine.append(name);

  if (dish.tag) {
    const tag = document.createElement("span");
    tag.className = "menu-tag mono";
    tag.textContent = dish.tag;
    titleLine.append(tag);
  }

  const desc = document.createElement("p");
  desc.className = "menu-item-desc";
  desc.textContent = dish.description;
  main.append(titleLine, desc);

  const qtyInCart = getDishCartQty(dish.id);
  if (qtyInCart > 0) {
    const note = document.createElement("p");
    note.className = "menu-item-in-cart mono";
    note.textContent = `${qtyInCart} no pedido`;
    main.append(note);
  }

  const side = document.createElement("div");
  side.className = "menu-row-side";

  const price = document.createElement("span");
  price.className = "menu-price mono";
  price.textContent = formatEUR(dish.priceCents);

  const controls = document.createElement("div");
  controls.className = "menu-controls";

  const customBtn = document.createElement("button");
  customBtn.type = "button";
  customBtn.className = "btn-customize";
  customBtn.dataset.customizeDish = dish.id;
  customBtn.textContent = "Personalizar";

  const addBtn = document.createElement("button");
  addBtn.type = "button";
  addBtn.className = "btn-quick-add";
  addBtn.dataset.quickAdd = dish.id;
  addBtn.setAttribute("aria-label", `Adicionar ${dish.name}`);
  addBtn.textContent = "+";

  controls.append(customBtn, addBtn);
  side.append(price, controls);
  row.append(main, side);
  return row;
}

function renderMenu() {
  const container = document.getElementById("menu-list");
  const groups = state.activeCategory === "all"
    ? CONFIG.categories
    : CONFIG.categories.filter((c) => c.id === state.activeCategory);

  const fragment = document.createDocumentFragment();
  groups.forEach((cat) => {
    const dishes = CONFIG.dishes.filter((d) => d.category === cat.id);
    if (dishes.length === 0) return;

    if (state.activeCategory === "all") {
      const heading = document.createElement("h3");
      heading.className = "menu-group-title";
      heading.textContent = cat.label;
      fragment.append(heading);
    }

    dishes.forEach((dish) => fragment.append(createDishRow(dish)));
  });

  container.replaceChildren(fragment);
}

/* Modal de personalização por prato */
function openDishModal(dishId, editingKey = null) {
  const dish = getDish(dishId);
  if (!dish) return;

  state.modalDishId = dishId;
  state.modalEditingKey = editingKey;

  const existing = editingKey ? state.cart.find((item) => item.key === editingKey) : null;
  state.modalQty = existing ? existing.qty : 1;

  document.getElementById("dish-modal-cat").textContent = getCategoryLabel(dish.category);
  document.getElementById("dish-modal-title").textContent = dish.name;
  document.getElementById("dish-modal-desc").textContent = dish.description;
  document.getElementById("dish-modal-base-price").textContent = `Preço base: ${formatEUR(dish.priceCents)}`;
  document.getElementById("dish-note-input").value = existing ? existing.note : "";
  document.getElementById("dish-qty-value").textContent = String(state.modalQty);

  const extras = getExtrasForDish(dish);
  const extrasWrap = document.getElementById("dish-extras-wrap");
  const extrasList = document.getElementById("dish-extras-list");

  if (extras.length === 0) {
    extrasWrap.hidden = true;
    extrasList.replaceChildren();
  } else {
    extrasWrap.hidden = false;
    extrasList.replaceChildren(
      ...extras.map((extra) => {
        const label = document.createElement("label");
        label.className = "extra-row";

        const left = document.createElement("span");
        left.className = "extra-row-left";
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.name = "dishExtra";
        checkbox.value = extra.id;
        checkbox.checked = Boolean(existing && existing.extraIds.includes(extra.id));
        const text = document.createElement("span");
        text.textContent = extra.label;
        left.append(checkbox, text);

        const price = document.createElement("span");
        price.className = "extra-price mono";
        price.textContent = extra.priceCents > 0 ? `+${formatEUR(extra.priceCents)}` : "Incluído";

        label.append(left, price);
        return label;
      })
    );
  }

  updateModalButtonLabel();

  document.getElementById("dish-modal-backdrop").classList.add("is-open");
  document.getElementById("dish-modal").classList.add("is-open");
  document.getElementById("dish-modal-backdrop").setAttribute("aria-hidden", "false");
  document.getElementById("dish-modal").setAttribute("aria-hidden", "false");
  document.body.classList.add("overlay-open");
  document.getElementById("dish-modal-close").focus();
}

function closeDishModal() {
  document.getElementById("dish-modal-backdrop").classList.remove("is-open");
  document.getElementById("dish-modal").classList.remove("is-open");
  document.getElementById("dish-modal-backdrop").setAttribute("aria-hidden", "true");
  document.getElementById("dish-modal").setAttribute("aria-hidden", "true");
  if (!document.getElementById("action-drawer").classList.contains("is-open")) {
    document.body.classList.remove("overlay-open");
  }
  state.modalDishId = null;
  state.modalEditingKey = null;
}

function getSelectedModalExtraIds() {
  return Array.from(document.querySelectorAll('#dish-extras-list input[name="dishExtra"]:checked'))
    .map((el) => el.value);
}

function updateModalButtonLabel() {
  const dish = getDish(state.modalDishId);
  if (!dish) return;
  const extraIds = getSelectedModalExtraIds();
  const unitCents = getItemUnitCents({ dishId: dish.id, extraIds });
  const totalCents = unitCents * state.modalQty;
  const verb = state.modalEditingKey ? "Guardar alterações" : "Adicionar ao pedido";
  document.getElementById("dish-modal-submit").textContent = `${verb} · ${formatEUR(totalCents)}`;
}

function saveModalItem() {
  const dish = getDish(state.modalDishId);
  if (!dish) return;

  const extraIds = getSelectedModalExtraIds();
  const note = document.getElementById("dish-note-input").value.trim();
  const newKey = buildCartKey(dish.id, extraIds, note);

  if (state.modalEditingKey) {
    const oldIndex = state.cart.findIndex((i) => i.key === state.modalEditingKey);
    if (oldIndex !== -1) state.cart.splice(oldIndex, 1);
  }

  const existing = state.cart.find((i) => i.key === newKey);
  if (existing) {
    existing.qty = Math.min(20, existing.qty + state.modalQty);
  } else {
    state.cart.push({ key: newKey, dishId: dish.id, extraIds, note, qty: state.modalQty });
  }

  closeDishModal();
  renderMenu();
  renderCart();
  updateOrderPreviewIfOpen();
}

/* Carrinho */
function quickAddDish(dishId) {
  const key = buildCartKey(dishId, [], "");
  const existing = state.cart.find((i) => i.key === key);
  if (existing) {
    existing.qty = Math.min(20, existing.qty + 1);
  } else {
    state.cart.push({ key, dishId, extraIds: [], note: "", qty: 1 });
  }
  renderMenu();
  renderCart();
  updateOrderPreviewIfOpen();
}

function updateCartItemQty(key, delta) {
  const idx = state.cart.findIndex((i) => i.key === key);
  if (idx === -1) return;
  const nextQty = state.cart[idx].qty + delta;
  if (nextQty <= 0) {
    state.cart.splice(idx, 1);
  } else {
    state.cart[idx].qty = Math.min(20, nextQty);
  }
  renderMenu();
  renderCart();
  updateOrderPreviewIfOpen();
}

function removeCartItem(key) {
  state.cart = state.cart.filter((i) => i.key !== key);
  renderMenu();
  renderCart();
  updateOrderPreviewIfOpen();
}

function renderCart() {
  const totals = getCartTotals();
  document.querySelectorAll(".js-cart-count").forEach((el) => {
    el.textContent = String(totals.count);
  });

  document.getElementById("cart-clear-btn").hidden = state.cart.length === 0;
  const listEl = document.getElementById("cart-items-list");

  if (state.cart.length === 0) {
    const empty = document.createElement("li");
    empty.className = "cart-empty";
    empty.textContent = "Ainda não adicionou pratos ao pedido.";
    listEl.replaceChildren(empty);
  } else {
    listEl.replaceChildren(
      ...state.cart.map((item) => {
        const dish = getDish(item.dishId);
        const extras = getExtrasForDish(dish);
        const unitCents = getItemUnitCents(item);

        const li = document.createElement("li");
        li.className = "cart-row";

        const top = document.createElement("div");
        top.className = "cart-row-top";

        const info = document.createElement("div");
        const name = document.createElement("p");
        name.className = "cart-row-name";
        name.textContent = dish ? dish.name : item.dishId;
        info.append(name);

        if (item.extraIds.length > 0) {
          const labels = item.extraIds
            .map((id) => extras.find((e) => e.id === id)?.label)
            .filter(Boolean);
          if (labels.length > 0) {
            const exEl = document.createElement("p");
            exEl.className = "cart-row-detail";
            exEl.textContent = `Extras: ${labels.join(", ")}`;
            info.append(exEl);
          }
        }

        if (item.note) {
          const noteEl = document.createElement("p");
          noteEl.className = "cart-row-detail";
          noteEl.textContent = `Nota: ${item.note}`;
          info.append(noteEl);
        }

        const price = document.createElement("span");
        price.className = "cart-row-price mono";
        price.textContent = formatEUR(unitCents * item.qty);
        top.append(info, price);

        const actions = document.createElement("div");
        actions.className = "cart-row-actions";

        const links = document.createElement("div");
        links.className = "cart-row-links";

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "btn-link";
        editBtn.dataset.editKey = item.key;
        editBtn.textContent = "Editar";

        const rmBtn = document.createElement("button");
        rmBtn.type = "button";
        rmBtn.className = "btn-link";
        rmBtn.dataset.removeKey = item.key;
        rmBtn.textContent = "Remover";
        links.append(editBtn, rmBtn);

        const qtyWrap = document.createElement("div");
        qtyWrap.className = "qty-control";
        const minusBtn = document.createElement("button");
        minusBtn.type = "button";
        minusBtn.className = "qty-btn";
        minusBtn.dataset.qtyDelta = "-1";
        minusBtn.dataset.itemKey = item.key;
        minusBtn.setAttribute("aria-label", `Reduzir ${dish?.name || "item"}`);
        minusBtn.textContent = "-";

        const qtyText = document.createElement("span");
        qtyText.className = "qty-val mono";
        qtyText.textContent = String(item.qty);

        const plusBtn = document.createElement("button");
        plusBtn.type = "button";
        plusBtn.className = "qty-btn";
        plusBtn.dataset.qtyDelta = "1";
        plusBtn.dataset.itemKey = item.key;
        plusBtn.setAttribute("aria-label", `Aumentar ${dish?.name || "item"}`);
        plusBtn.textContent = "+";

        qtyWrap.append(minusBtn, qtyText, plusBtn);
        actions.append(links, qtyWrap);
        li.append(top, actions);
        return li;
      })
    );
  }

  document.getElementById("order-subtotal").textContent = formatEUR(totals.subtotalCents);
  document.getElementById("order-fee-row").hidden = state.orderMode !== "delivery" || totals.count === 0;
  document.getElementById("order-fee").textContent = formatEUR(totals.feeCents);
  document.getElementById("order-total").textContent = formatEUR(totals.totalCents);

  const minNote = document.getElementById("order-min-note");
  if (totals.belowMin) {
    const diff = totals.zone.minOrderCents - totals.subtotalCents;
    minNote.textContent = `Pedido mínimo para ${totals.zone.label}: ${formatEUR(totals.zone.minOrderCents)} (faltam ${formatEUR(diff)}).`;
    minNote.hidden = false;
  } else {
    minNote.hidden = true;
    minNote.textContent = "";
  }

  const bar = document.getElementById("mobile-bar");
  const showBar = totals.count > 0;
  bar.hidden = !showBar;
  document.body.classList.toggle("has-mobile-bar", showBar);
  document.getElementById("mobile-bar-meta").textContent = totals.count === 1 ? "1 item" : `${totals.count} itens`;
  document.getElementById("mobile-bar-total").textContent = formatEUR(totals.totalCents);
}

/* Gaveta lateral e separadores */
function switchDrawerTab(tabName) {
  state.activeDrawerTab = tabName;
  const isOrder = tabName === "order";

  document.getElementById("drawer-tab-order").classList.toggle("is-active", isOrder);
  document.getElementById("drawer-tab-order").setAttribute("aria-selected", String(isOrder));
  document.getElementById("drawer-panel-order").hidden = !isOrder;

  document.getElementById("drawer-tab-reserve").classList.toggle("is-active", !isOrder);
  document.getElementById("drawer-tab-reserve").setAttribute("aria-selected", String(!isOrder));
  document.getElementById("drawer-panel-reserve").hidden = isOrder;
}

function openDrawer(tabName, opener) {
  state.lastFocused = opener || document.activeElement;
  switchDrawerTab(tabName);
  document.getElementById("action-backdrop").classList.add("is-open");
  document.getElementById("action-drawer").classList.add("is-open");
  document.getElementById("action-backdrop").setAttribute("aria-hidden", "false");
  document.getElementById("action-drawer").setAttribute("aria-hidden", "false");
  document.body.classList.add("overlay-open");
  document.getElementById("drawer-close").focus();
}

function closeDrawer() {
  document.getElementById("action-backdrop").classList.remove("is-open");
  document.getElementById("action-drawer").classList.remove("is-open");
  document.getElementById("action-backdrop").setAttribute("aria-hidden", "true");
  document.getElementById("action-drawer").setAttribute("aria-hidden", "true");
  if (!document.getElementById("dish-modal").classList.contains("is-open")) {
    document.body.classList.remove("overlay-open");
  }
  if (state.lastFocused && typeof state.lastFocused.focus === "function") {
    state.lastFocused.focus();
  }
}

/* Zonas de entrega, datas e horários */
function initDeliveryZones() {
  const select = document.getElementById("delivery-zone");
  select.replaceChildren(
    ...CONFIG.deliveryZones.map((zone) => {
      const opt = document.createElement("option");
      opt.value = zone.id;
      opt.textContent = `${zone.label} — ${formatEUR(zone.feeCents)} (mín. ${formatEUR(zone.minOrderCents)})`;
      return opt;
    })
  );
  updateDeliveryZoneHint();
}

function updateDeliveryZoneHint() {
  const zone = getZone(state.deliveryZoneId);
  document.getElementById("delivery-zone-hint").textContent = `Tempo estimado: ${zone.estimate} após confirmação.`;
}

function renderOrderSlots() {
  const grid = document.getElementById("order-slot-grid");
  const isClosed = Boolean(parseISODate(state.orderDate) && CONFIG.closedDays.includes(parseISODate(state.orderDate).getDay()));

  grid.replaceChildren(
    ...CONFIG.orderSlots.map((slot) => {
      const label = document.createElement("label");
      label.className = "slot-option";
      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "orderSlot";
      radio.value = slot;
      radio.disabled = isClosed;
      radio.checked = !isClosed && state.orderSlot === slot;
      const span = document.createElement("span");
      span.className = "mono";
      span.textContent = slot;
      label.append(radio, span);
      return label;
    })
  );
}

function renderReservationSlots() {
  const grid = document.getElementById("res-slot-grid");
  const list = CONFIG.reservationSlots[state.resShift];
  if (!list.includes(state.resSlot)) state.resSlot = list[0];
  const isClosed = Boolean(parseISODate(state.resDate) && CONFIG.closedDays.includes(parseISODate(state.resDate).getDay()));

  grid.replaceChildren(
    ...list.map((slot) => {
      const label = document.createElement("label");
      label.className = "slot-option";
      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "resSlot";
      radio.value = slot;
      radio.disabled = isClosed;
      radio.checked = !isClosed && state.resSlot === slot;
      const span = document.createElement("span");
      span.className = "mono";
      span.textContent = slot;
      label.append(radio, span);
      return label;
    })
  );
}

function updateDateField(inputId, hintId, wrapId, errId, value, onSlotsRefresh) {
  const input = document.getElementById(inputId);
  const hint = document.getElementById(hintId);
  const wrap = document.getElementById(wrapId);
  const err = document.getElementById(errId);
  const message = getDateValidationError(value);

  if (message) {
    err.textContent = message;
    wrap.hidden = false;
    hint.hidden = true;
    input.setAttribute("aria-invalid", "true");
  } else {
    err.textContent = "";
    wrap.hidden = true;
    const readable = formatDatePt(value);
    hint.textContent = readable ? `${readable.charAt(0).toUpperCase()}${readable.slice(1)}.` : "Encerrado à segunda-feira.";
    hint.hidden = false;
    input.removeAttribute("aria-invalid");
  }
  onSlotsRefresh();
}

function initDates() {
  const today = getTodayLisbon();
  const minIso = toISODate(today);
  const initialIso = toISODate(findNextOpenDate(today));

  const orderInput = document.getElementById("order-date");
  const resInput = document.getElementById("res-date");
  orderInput.min = minIso;
  resInput.min = minIso;
  orderInput.value = initialIso;
  resInput.value = initialIso;
  state.orderDate = initialIso;
  state.resDate = initialIso;

  updateDateField("order-date", "order-date-hint", "err-order-date-wrap", "err-order-date", state.orderDate, renderOrderSlots);
  updateDateField("res-date", "res-date-hint", "err-res-date-wrap", "err-res-date", state.resDate, renderReservationSlots);
}

/* Mensagens WhatsApp */
function buildOrderMessage() {
  const totals = getCartTotals();
  const name = document.getElementById("order-name").value.trim() || "(por preencher)";
  const phone = document.getElementById("order-phone").value.trim() || "(por preencher)";
  const addr = document.getElementById("delivery-address").value.trim();
  const addrNotes = document.getElementById("delivery-notes-addr").value.trim();
  const notes = document.getElementById("order-notes").value.trim();
  const reminder = document.getElementById("order-reminder").checked;

  const lines = [`Pedido — ${CONFIG.brandName}`, "", "ITENS"];
  if (state.cart.length === 0) {
    lines.push("- (sem itens selecionados)");
  } else {
    state.cart.forEach((item) => {
      const dish = getDish(item.dishId);
      const extras = getExtrasForDish(dish);
      const unitCents = getItemUnitCents(item);
      lines.push(`- ${item.qty}x ${dish?.name || item.dishId} — ${formatEUR(unitCents * item.qty)}`);
      if (item.extraIds.length > 0) {
        const labels = item.extraIds.map((id) => extras.find((e) => e.id === id)?.label).filter(Boolean);
        if (labels.length > 0) lines.push(`  Extras: ${labels.join(", ")}`);
      }
      if (item.note) lines.push(`  Obs.: ${item.note}`);
    });
  }

  lines.push("", `Subtotal: ${formatEUR(totals.subtotalCents)}`);
  if (state.orderMode === "delivery") {
    lines.push(`Entrega (${totals.zone.label}): ${formatEUR(totals.feeCents)}`);
  }
  lines.push(`Total estimado: ${formatEUR(totals.totalCents)}`, "");

  lines.push(
    `Modalidade: ${state.orderMode === "delivery" ? "Entrega ao domicílio" : "Levantamento ao balcão"}`,
    `Data: ${formatDatePt(state.orderDate)} (${state.orderDate})`,
    `Hora pretendida: ${state.orderSlot} (sujeita a confirmação)`
  );

  if (state.orderMode === "delivery") {
    lines.push(`Morada: ${addr || "(por preencher)"}`);
    if (addrNotes) lines.push(`Indicações: ${addrNotes}`);
  }

  lines.push(
    `Confirmação por WhatsApp: ${reminder ? "Sim" : "Não"}`,
    "",
    `Nome: ${name}`,
    `Telemóvel: ${phone}`
  );
  if (notes) lines.push(`Observações gerais: ${notes}`);
  lines.push("", "(Pagamento no restaurante ou na entrega: Multibanco, MB WAY ou numerário.)");
  return lines.join("\n");
}

function buildReserveMessage() {
  const name = document.getElementById("res-name").value.trim() || "(por preencher)";
  const phone = document.getElementById("res-phone").value.trim() || "(por preencher)";
  const guests = document.getElementById("res-guests").value;
  const zone = document.getElementById("res-zone").value;
  const notes = document.getElementById("res-notes").value.trim();
  const reminder = document.getElementById("res-reminder").checked;
  const shiftLabel = state.resShift === "lunch" ? "Almoço" : "Jantar";

  const lines = [
    `Pedido de reserva — ${CONFIG.brandName}`,
    "",
    `Data: ${formatDatePt(state.resDate)} (${state.resDate})`,
    `Turno e hora: ${shiftLabel} — ${state.resSlot}`,
    `Pessoas: ${guests}`,
    `Preferência de mesa: ${zone}`,
    `Lembrete por WhatsApp no próprio dia: ${reminder ? "Sim" : "Não"}`,
    "",
    `Nome: ${name}`,
    `Telemóvel: ${phone}`
  ];
  if (notes) lines.push(`Observações: ${notes}`);
  lines.push("", "(A reserva fica confirmada após resposta escrita da equipa.)");
  return lines.join("\n");
}

function updateOrderPreviewIfOpen() {
  const panel = document.getElementById("order-preview-panel");
  if (!panel.hidden) document.getElementById("order-preview-text").textContent = buildOrderMessage();
}

function updateReservePreviewIfOpen() {
  const panel = document.getElementById("res-preview-panel");
  if (!panel.hidden) document.getElementById("res-preview-text").textContent = buildReserveMessage();
}

/* Validação */
function isValidPhonePt(raw) {
  const clean = raw.replace(/[\s-]/g, "").replace(/^\+351/, "");
  return /^\d{9}$/.test(clean);
}

function setFieldErr(inputId, errId, msg) {
  const errEl = document.getElementById(errId);
  errEl.textContent = msg;
  errEl.hidden = !msg;
  if (inputId) {
    const input = document.getElementById(inputId);
    if (msg) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
  }
}

function validateOrderForm() {
  const totals = getCartTotals();
  setFieldErr("delivery-address", "err-delivery-address", "");
  setFieldErr(null, "err-order-slot", "");
  setFieldErr("order-name", "err-order-name", "");
  setFieldErr("order-phone", "err-order-phone", "");
  const alertEl = document.getElementById("order-alert");
  alertEl.hidden = true;

  if (totals.count === 0) {
    alertEl.textContent = "Adicione pelo menos um prato da ementa antes de enviar o pedido.";
    alertEl.hidden = false;
    return false;
  }

  if (totals.belowMin) {
    alertEl.textContent = `Para entrega em ${totals.zone.label}, o pedido mínimo é ${formatEUR(totals.zone.minOrderCents)}.`;
    alertEl.hidden = false;
    return false;
  }

  let firstInvalid = null;

  if (getDateValidationError(state.orderDate)) {
    updateDateField("order-date", "order-date-hint", "err-order-date-wrap", "err-order-date", state.orderDate, renderOrderSlots);
    firstInvalid = document.getElementById("order-date");
  }

  if (state.orderMode === "delivery") {
    const addr = document.getElementById("delivery-address").value.trim();
    if (addr.length < 6) {
      setFieldErr("delivery-address", "err-delivery-address", "Indique a morada completa para entrega.");
      if (!firstInvalid) firstInvalid = document.getElementById("delivery-address");
    }
  }

  if (!CONFIG.orderSlots.includes(state.orderSlot)) {
    setFieldErr(null, "err-order-slot", "Selecione uma hora pretendida.");
    if (!firstInvalid) firstInvalid = document.querySelector('input[name="orderSlot"]');
  }

  const name = document.getElementById("order-name").value.trim();
  if (name.length < 2) {
    setFieldErr("order-name", "err-order-name", "Indique o seu nome.");
    if (!firstInvalid) firstInvalid = document.getElementById("order-name");
  }

  const phone = document.getElementById("order-phone").value.trim();
  if (!isValidPhonePt(phone)) {
    setFieldErr("order-phone", "err-order-phone", "Indique um telemóvel válido com 9 dígitos.");
    if (!firstInvalid) firstInvalid = document.getElementById("order-phone");
  }

  if (firstInvalid) {
    alertEl.textContent = "Verifique os campos assinalados antes de enviar.";
    alertEl.hidden = false;
    firstInvalid.focus();
    return false;
  }
  return true;
}

function validateReserveForm() {
  setFieldErr(null, "err-res-slot", "");
  setFieldErr("res-name", "err-res-name", "");
  setFieldErr("res-phone", "err-res-phone", "");
  const alertEl = document.getElementById("res-alert");
  alertEl.hidden = true;

  let firstInvalid = null;

  if (getDateValidationError(state.resDate)) {
    updateDateField("res-date", "res-date-hint", "err-res-date-wrap", "err-res-date", state.resDate, renderReservationSlots);
    firstInvalid = document.getElementById("res-date");
  }

  if (!CONFIG.reservationSlots[state.resShift].includes(state.resSlot)) {
    setFieldErr(null, "err-res-slot", "Selecione uma hora para a reserva.");
    if (!firstInvalid) firstInvalid = document.querySelector('input[name="resSlot"]');
  }

  const name = document.getElementById("res-name").value.trim();
  if (name.length < 2) {
    setFieldErr("res-name", "err-res-name", "Indique o seu nome.");
    if (!firstInvalid) firstInvalid = document.getElementById("res-name");
  }

  const phone = document.getElementById("res-phone").value.trim();
  if (!isValidPhonePt(phone)) {
    setFieldErr("res-phone", "err-res-phone", "Indique um telemóvel válido com 9 dígitos.");
    if (!firstInvalid) firstInvalid = document.getElementById("res-phone");
  }

  if (firstInvalid) {
    alertEl.textContent = "Verifique os campos assinalados antes de enviar.";
    alertEl.hidden = false;
    firstInvalid.focus();
    return false;
  }
  return true;
}

async function copyText(text, btn) {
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
  btn.textContent = "Texto copiado";
  setTimeout(() => { btn.textContent = "Copiar texto"; }, 1800);
}

/* Eventos */
function bindEvents() {
  document.getElementById("category-tabs").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-category]");
    if (!btn) return;
    state.activeCategory = btn.dataset.category;
    renderCategoryTabs();
    renderMenu();
  });

  document.getElementById("menu-list").addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-quick-add]");
    if (addBtn) {
      quickAddDish(addBtn.dataset.quickAdd);
      return;
    }
    const custBtn = e.target.closest("[data-customize-dish]");
    if (custBtn) {
      openDishModal(custBtn.dataset.customizeDish);
    }
  });

  /* Abertura da gaveta */
  document.getElementById("header-order-btn").addEventListener("click", (e) => openDrawer("order", e.currentTarget));
  document.getElementById("mobile-bar-open").addEventListener("click", (e) => openDrawer("order", e.currentTarget));
  document.getElementById("header-reserve-btn").addEventListener("click", (e) => openDrawer("reserve", e.currentTarget));
  document.getElementById("hero-reserve-btn").addEventListener("click", (e) => openDrawer("reserve", e.currentTarget));
  document.getElementById("reserve-inline-btn").addEventListener("click", (e) => openDrawer("reserve", e.currentTarget));

  document.getElementById("drawer-close").addEventListener("click", closeDrawer);
  document.getElementById("action-backdrop").addEventListener("click", closeDrawer);

  document.getElementById("drawer-tab-order").addEventListener("click", () => switchDrawerTab("order"));
  document.getElementById("drawer-tab-reserve").addEventListener("click", () => switchDrawerTab("reserve"));

  /* Modal de personalização */
  document.getElementById("dish-modal-close").addEventListener("click", closeDishModal);
  document.getElementById("dish-modal-backdrop").addEventListener("click", closeDishModal);
  document.getElementById("dish-extras-list").addEventListener("change", updateModalButtonLabel);

  document.getElementById("dish-qty-minus").addEventListener("click", () => {
    state.modalQty = Math.max(1, state.modalQty - 1);
    document.getElementById("dish-qty-value").textContent = String(state.modalQty);
    updateModalButtonLabel();
  });
  document.getElementById("dish-qty-plus").addEventListener("click", () => {
    state.modalQty = Math.min(20, state.modalQty + 1);
    document.getElementById("dish-qty-value").textContent = String(state.modalQty);
    updateModalButtonLabel();
  });
  document.getElementById("dish-modal-submit").addEventListener("click", saveModalItem);

  /* Carrinho dentro da gaveta */
  document.getElementById("cart-items-list").addEventListener("click", (e) => {
    const qtyBtn = e.target.closest("[data-qty-delta]");
    if (qtyBtn) {
      updateCartItemQty(qtyBtn.dataset.itemKey, Number(qtyBtn.dataset.qtyDelta));
      return;
    }
    const editBtn = e.target.closest("[data-edit-key]");
    if (editBtn) {
      const item = state.cart.find((i) => i.key === editBtn.dataset.editKey);
      if (item) openDishModal(item.dishId, item.key);
      return;
    }
    const rmBtn = e.target.closest("[data-remove-key]");
    if (rmBtn) removeCartItem(rmBtn.dataset.removeKey);
  });

  document.getElementById("cart-clear-btn").addEventListener("click", () => {
    state.cart = [];
    renderMenu();
    renderCart();
    updateOrderPreviewIfOpen();
    document.getElementById("order-fallback-box").hidden = true;
  });

  /* Campos de encomenda */
  document.querySelectorAll('input[name="orderMode"]').forEach((radio) => {
    radio.addEventListener("change", (e) => {
      state.orderMode = e.target.value;
      document.getElementById("delivery-fields").hidden = state.orderMode !== "delivery";
      renderCart();
      updateOrderPreviewIfOpen();
    });
  });

  document.getElementById("delivery-zone").addEventListener("change", (e) => {
    state.deliveryZoneId = e.target.value;
    updateDeliveryZoneHint();
    renderCart();
    updateOrderPreviewIfOpen();
  });

  document.getElementById("order-date").addEventListener("change", (e) => {
    state.orderDate = e.target.value;
    updateDateField("order-date", "order-date-hint", "err-order-date-wrap", "err-order-date", state.orderDate, renderOrderSlots);
    updateOrderPreviewIfOpen();
  });

  document.getElementById("order-next-open-btn").addEventListener("click", () => {
    const base = parseISODate(state.orderDate) || getTodayLisbon();
    state.orderDate = toISODate(findNextOpenDate(base < getTodayLisbon() ? getTodayLisbon() : base));
    document.getElementById("order-date").value = state.orderDate;
    updateDateField("order-date", "order-date-hint", "err-order-date-wrap", "err-order-date", state.orderDate, renderOrderSlots);
    updateOrderPreviewIfOpen();
  });

  document.getElementById("order-slot-grid").addEventListener("change", (e) => {
    if (e.target.name === "orderSlot") {
      state.orderSlot = e.target.value;
      updateOrderPreviewIfOpen();
    }
  });

  document.getElementById("order-form").addEventListener("input", updateOrderPreviewIfOpen);

  document.getElementById("order-preview-toggle").addEventListener("click", (e) => {
    const panel = document.getElementById("order-preview-panel");
    const willOpen = panel.hidden;
    panel.hidden = !willOpen;
    e.currentTarget.setAttribute("aria-expanded", String(willOpen));
    e.currentTarget.textContent = willOpen ? "Ocultar mensagem" : "Pré-visualizar mensagem";
    if (willOpen) document.getElementById("order-preview-text").textContent = buildOrderMessage();
  });

  document.getElementById("order-copy-btn").addEventListener("click", (e) => {
    copyText(document.getElementById("order-preview-text").textContent, e.currentTarget);
  });

  document.getElementById("order-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!validateOrderForm()) return;

    const msg = buildOrderMessage();
    const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    document.getElementById("order-preview-text").textContent = msg;
    document.getElementById("order-fallback-link").href = waUrl;
    document.getElementById("order-fallback-box").hidden = false;

    await registarNoWebhook({ type: "order", submittedAt: new Date().toISOString(), text: msg });
    window.location.href = waUrl;
  });

  /* Campos de reserva de mesa */
  document.getElementById("res-date").addEventListener("change", (e) => {
    state.resDate = e.target.value;
    updateDateField("res-date", "res-date-hint", "err-res-date-wrap", "err-res-date", state.resDate, renderReservationSlots);
    updateReservePreviewIfOpen();
  });

  document.getElementById("res-next-open-btn").addEventListener("click", () => {
    const base = parseISODate(state.resDate) || getTodayLisbon();
    state.resDate = toISODate(findNextOpenDate(base < getTodayLisbon() ? getTodayLisbon() : base));
    document.getElementById("res-date").value = state.resDate;
    updateDateField("res-date", "res-date-hint", "err-res-date-wrap", "err-res-date", state.resDate, renderReservationSlots);
    updateReservePreviewIfOpen();
  });

  document.querySelectorAll('input[name="resShift"]').forEach((radio) => {
    radio.addEventListener("change", (e) => {
      state.resShift = e.target.value;
      renderReservationSlots();
      updateReservePreviewIfOpen();
    });
  });

  document.getElementById("res-slot-grid").addEventListener("change", (e) => {
    if (e.target.name === "resSlot") {
      state.resSlot = e.target.value;
      updateReservePreviewIfOpen();
    }
  });

  document.getElementById("reserve-form").addEventListener("input", updateReservePreviewIfOpen);

  document.getElementById("res-preview-toggle").addEventListener("click", (e) => {
    const panel = document.getElementById("res-preview-panel");
    const willOpen = panel.hidden;
    panel.hidden = !willOpen;
    e.currentTarget.setAttribute("aria-expanded", String(willOpen));
    e.currentTarget.textContent = willOpen ? "Ocultar mensagem" : "Pré-visualizar mensagem";
    if (willOpen) document.getElementById("res-preview-text").textContent = buildReserveMessage();
  });

  document.getElementById("res-copy-btn").addEventListener("click", (e) => {
    copyText(document.getElementById("res-preview-text").textContent, e.currentTarget);
  });

  document.getElementById("reserve-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!validateReserveForm()) return;

    const msg = buildReserveMessage();
    const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    document.getElementById("res-preview-text").textContent = msg;
    document.getElementById("res-fallback-link").href = waUrl;
    document.getElementById("res-fallback-box").hidden = false;

    await registarNoWebhook({ type: "reservation", submittedAt: new Date().toISOString(), text: msg });
    window.location.href = waUrl;
  });

  /* Escape fecha primeiro o modal de prato, depois a gaveta */
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (document.getElementById("dish-modal").classList.contains("is-open")) {
      closeDishModal();
    } else if (document.getElementById("action-drawer").classList.contains("is-open")) {
      closeDrawer();
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initLinks();
  initImageFallbacks();
  updateLiveStatus();
  initDeliveryZones();
  initDates();
  renderCategoryTabs();
  renderMenu();
  renderCart();
  bindEvents();
  setInterval(updateLiveStatus, 60000);
});