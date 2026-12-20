/* Gabinete Tília — Versão colorida com cartões gráficos e gaveta de marcação */
const CONFIG = {
  brandName: "Gabinete Tília",
  whatsappNumber: "351910000000",
  phoneDisplay: "+351 910 000 000",
  phoneHref: "tel:+351910000000",
  email: "marcacoes@exemplo-factor5.pt",
  address: "Rua de Santo António, n.º 42, r/c Esq. — 2000-000 Centro, Portugal",
  removalOption: { label: "Remoção de material de outro espaço", minutes: 15, priceCents: 500 },
  closedDays: [0, 1], // 0 = domingo, 1 = segunda-feira
  saturdayDay: 6,
  schedule: {
    weekday: [
      { start: 9 * 60 + 30, end: 13 * 60 },
      { start: 14 * 60 + 30, end: 19 * 60 }
    ],
    saturday: [
      { start: 9 * 60 + 30, end: 13 * 60 }
    ]
  },
  timeSlots: [
    { value: "09h30", saturdayAvailable: true },
    { value: "11h00", saturdayAvailable: true },
    { value: "14h30", saturdayAvailable: false },
    { value: "16h00", saturdayAvailable: false },
    { value: "17h30", saturdayAvailable: false }
  ],
  categories: [
    { id: "unhas", label: "Unhas", color: "#E06D53", icon: "M12 3c3 5 6 8.3 6 12a6 6 0 1 1-12 0c0-3.7 3-7 6-12Z" },
    { id: "pestanas", label: "Pestanas & Sobrancelhas", color: "#876BA3", icon: "M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" },
    { id: "depilacao", label: "Depilação", color: "#C99224", icon: "M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" },
    { id: "rosto", label: "Rosto & Cuidados", color: "#5E8B72", icon: "M5 19C5 11 11 5 19 5c0 8-6 14-14 14Zm0 0l10-10" }
  ],
  services: [
    { id: "manicura-simples", category: "unhas", name: "Manicura simples", description: "Limagem, tratamento de cutículas e hidratação das mãos. Sem verniz.", minutes: 30, priceCents: 1200 },
    { id: "verniz-gel-maos", category: "unhas", name: "Verniz de gel nas mãos", description: "Preparação da unha, aplicação de verniz de gel e óleo de cutículas.", minutes: 45, priceCents: 1800 },
    { id: "manutencao-gel", category: "unhas", name: "Manutenção de unhas de gel", description: "Nivelamento, reforço e cor em verniz de gel. Remoção de outro espaço à parte.", minutes: 75, priceCents: 2800 },
    { id: "pedicura-verniz-gel", category: "unhas", name: "Pedicura com verniz de gel", description: "Limagem, cutículas, remoção ligeira de calosidades e verniz de gel.", minutes: 60, priceCents: 2600 },
    { id: "design-sobrancelhas", category: "pestanas", name: "Design de sobrancelhas", description: "Mapeamento de simetria e depilação a pinça ou linha.", minutes: 25, priceCents: 1000 },
    { id: "design-sobrancelhas-cor", category: "pestanas", name: "Sobrancelhas com coloração", description: "Mapeamento, depilação a linha ou pinça e tinta adequada ao tom do cabelo.", minutes: 40, priceCents: 1600 },
    { id: "lifting-pestanas", category: "pestanas", name: "Lifting de pestanas", description: "Curvatura natural das pestanas com fixação e tinta preta.", minutes: 60, priceCents: 3800 },
    { id: "extensao-pestanas", category: "pestanas", name: "Extensão fio a fio", description: "Aplicação clássica pelo a pelo para maior comprimento e definição.", minutes: 105, priceCents: 5200 },
    { id: "buco-queixo", category: "depilacao", name: "Buço ou queixo (cera)", description: "Cera quente de baixa temperatura, adequada a pele sensível.", minutes: 15, priceCents: 600 },
    { id: "axilas", category: "depilacao", name: "Axilas (cera ou linha)", description: "Depilação rápida com produto calmante no final.", minutes: 20, priceCents: 900 },
    { id: "meia-perna", category: "depilacao", name: "Meia perna (cera)", description: "Cera morna de aplicação suave e loção hidratante.", minutes: 30, priceCents: 1400 },
    { id: "perna-inteira", category: "depilacao", name: "Perna inteira (cera)", description: "Depilação completa com cera morna e loção pós-depilação.", minutes: 45, priceCents: 2200 },
    { id: "limpeza-rosto", category: "rosto", name: "Limpeza de rosto", description: "Higienização, vapor, extração manual, máscara calmante e proteção solar.", minutes: 60, priceCents: 3800 },
    { id: "hidratacao-facial", category: "rosto", name: "Hidratação facial", description: "Limpeza suave, esfoliação enzimática, sérum e máscara hidratante.", minutes: 50, priceCents: 4200 },
    { id: "massagem-localizada", category: "rosto", name: "Massagem localizada", description: "Costas, ombros e pescoço com óleo vegetal neutro.", minutes: 30, priceCents: 2400 }
  ]
};

const state = {
  activeCategory: "all",
  selectedIds: new Set(),
  needsRemoval: false,
  dateValue: "",
  timeSlot: "09h30",
  reminder: true,
  lastFocused: null
};

const formatEUR = (cents) => `${(cents / 100).toFixed(2).replace(".", ",")} €`;
const getCategory = (id) => CONFIG.categories.find((c) => c.id === id);
const getServiceById = (id) => CONFIG.services.find((s) => s.id === id);

function formatDuration(totalMinutes) {
  if (totalMinutes <= 0) return "0 min";
  if (totalMinutes < 60) return `${totalMinutes} min`;
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return `${hours}h${String(mins).padStart(2, "0")}`;
}

function createIconSvg(pathData, size = 15) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", String(size));
  svg.setAttribute("height", String(size));
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(ns, "path");
  path.setAttribute("d", pathData);
  svg.append(path);
  return svg;
}

/* Datas e fuso de Lisboa */
function toISODate(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function parseISODate(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const [y, m, d] = iso.split("-").map(Number);
  const parsed = new Date(y, m - 1, d);
  return parsed.getFullYear() === y && parsed.getMonth() === m - 1 && parsed.getDate() === d ? parsed : null;
}

function formatDatePt(iso) {
  const d = parseISODate(iso);
  if (!d) return "";
  return new Intl.DateTimeFormat("pt-PT", { weekday: "long", day: "numeric", month: "long" }).format(d);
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

/* Inicialização de marca, contactos e fallback das fotografias */
function applyUrlBrandOverride() {
  const custom = new URLSearchParams(window.location.search).get("marca");
  if (!custom) return;
  const clean = custom.trim().slice(0, 40);
  if (!clean) return;
  CONFIG.brandName = clean;
  document.title = `${clean} — Estúdio de Estética`;
}

function initContactsAndLinks() {
  document.querySelectorAll(".js-brand-name").forEach((el) => { el.textContent = CONFIG.brandName; });
  const footerAddr = document.getElementById("footer-address");
  if (footerAddr) footerAddr.textContent = CONFIG.address;

  const phoneEl = document.getElementById("footer-phone");
  if (phoneEl) {
    phoneEl.textContent = CONFIG.phoneDisplay;
    phoneEl.href = CONFIG.phoneHref;
  }

  const emailEl = document.getElementById("footer-email");
  if (emailEl) {
    emailEl.textContent = CONFIG.email;
    emailEl.href = `mailto:${CONFIG.email}`;
  }

  const infoMsg = `Olá! Gostaria de obter uma informação sobre os serviços do ${CONFIG.brandName}.`;
  const footerWa = document.getElementById("footer-wa");
  if (footerWa) footerWa.href = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(infoMsg)}`;

  const rescheduleMsg = [
    `Olá! Preciso de remarcar a minha marcação no ${CONFIG.brandName}.`,
    "",
    "Nome: ",
    "Data e hora atuais: ",
    "Nova preferência: "
  ].join("\n");
  const rescheduleEl = document.getElementById("reschedule-wa");
  if (rescheduleEl) rescheduleEl.href = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(rescheduleMsg)}`;
}

function initImageFallbacks() {
  document.querySelectorAll("img[data-fallback-box]").forEach((img) => {
    const showFallback = () => {
      img.hidden = true;
      const box = document.getElementById(img.dataset.fallbackBox);
      if (box) box.hidden = false;
    };
    img.addEventListener("error", showFallback);
    if (img.complete && img.naturalWidth === 0) showFallback();
  });
}

function updateLiveStatus() {
  const statusEl = document.getElementById("live-status");
  const textEl = document.getElementById("status-text");
  if (!statusEl || !textEl) return;

  const { day, minutes } = getLisbonClock();
  const isClosed = CONFIG.closedDays.includes(day);
  const ranges = day === CONFIG.saturdayDay ? CONFIG.schedule.saturday : CONFIG.schedule.weekday;
  const activeRange = !isClosed ? ranges.find((r) => minutes >= r.start && minutes < r.end) : null;

  statusEl.classList.toggle("is-open", Boolean(activeRange));

  if (activeRange) {
    textEl.textContent = `Aberto agora · até às ${formatClock(activeRange.end)}`;
  } else if (day === 0 || day === 1) {
    textEl.textContent = "Encerrado · abre terça às 09h30";
  } else if (minutes < ranges[0].start) {
    textEl.textContent = `Encerrado · abre hoje às ${formatClock(ranges[0].start)}`;
  } else if (ranges[1] && minutes < ranges[1].start) {
    textEl.textContent = `Pausa de almoço · reabre às ${formatClock(ranges[1].start)}`;
  } else if (day === CONFIG.saturdayDay) {
    textEl.textContent = "Encerrado · abre terça às 09h30";
  } else {
    textEl.textContent = "Encerrado · abre amanhã às 09h30";
  }
}

/* Filtros e cartões de serviços */
function renderCategoryPills() {
  const pillsEl = document.getElementById("category-pills");
  if (!pillsEl) return;

  const list = [{ id: "all", label: "Todos os serviços", color: "#241D1A", icon: null }, ...CONFIG.categories];

  pillsEl.replaceChildren(
    ...list.map((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.role = "tab";
      btn.className = "cat-pill";
      btn.dataset.category = cat.id;
      btn.style.setProperty("--pill-color", cat.color);
      const isActive = state.activeCategory === cat.id;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-selected", String(isActive));

      if (cat.icon) btn.append(createIconSvg(cat.icon, 15));
      const label = document.createElement("span");
      label.textContent = cat.label;
      btn.append(label);
      return btn;
    })
  );
}

function renderServicesGrid() {
  const gridEl = document.getElementById("services-grid");
  if (!gridEl) return;

  const items = state.activeCategory === "all"
    ? CONFIG.services
    : CONFIG.services.filter((s) => s.category === state.activeCategory);

  gridEl.replaceChildren(
    ...items.map((service) => {
      const cat = getCategory(service.category);
      const selected = state.selectedIds.has(service.id);

      const card = document.createElement("article");
      card.className = selected ? "service-card is-selected" : "service-card";
      card.dataset.cat = service.category;

      const body = document.createElement("div");

      const top = document.createElement("div");
      top.className = "card-top";
      const tag = document.createElement("span");
      tag.className = "cat-tag";
      if (cat?.icon) tag.append(createIconSvg(cat.icon, 13));
      const tagText = document.createElement("span");
      tagText.textContent = cat?.label || "";
      tag.append(tagText);

      const duration = document.createElement("span");
      duration.className = "service-duration num";
      duration.textContent = formatDuration(service.minutes);
      top.append(tag, duration);

      const heading = document.createElement("h3");
      heading.textContent = service.name;
      const desc = document.createElement("p");
      desc.textContent = service.description;

      body.append(top, heading, desc);

      const bottom = document.createElement("div");
      bottom.className = "card-bottom";
      const price = document.createElement("span");
      price.className = "service-price num";
      price.textContent = formatEUR(service.priceCents);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = selected ? "btn-card-toggle is-selected" : "btn-card-toggle";
      btn.dataset.toggleService = service.id;
      btn.setAttribute("aria-pressed", String(selected));
      btn.setAttribute("aria-label", selected ? `Remover ${service.name}` : `Adicionar ${service.name}`);
      btn.textContent = selected ? "Adicionado" : "+ Adicionar";

      bottom.append(price, btn);
      card.append(body, bottom);
      return card;
    })
  );
}

/* Totais e resumo */
function calculateVisit() {
  const items = [];
  let totalMinutes = 0;
  let totalCents = 0;

  CONFIG.services.forEach((service) => {
    if (!state.selectedIds.has(service.id)) return;
    items.push(service);
    totalMinutes += service.minutes;
    totalCents += service.priceCents;
  });

  const includesRemoval = state.needsRemoval && items.length > 0;
  if (includesRemoval) {
    totalMinutes += CONFIG.removalOption.minutes;
    totalCents += CONFIG.removalOption.priceCents;
  }

  return { items, count: items.length, totalMinutes, totalCents, includesRemoval };
}

function renderSummary() {
  const visit = calculateVisit();
  const listEl = document.getElementById("drawer-selected-list");
  const clearBtn = document.getElementById("clear-services");
  const pickBtn = document.getElementById("btn-pick-services");

  document.querySelectorAll(".js-selected-count").forEach((el) => {
    el.textContent = String(visit.count);
  });

  clearBtn.hidden = visit.count === 0;
  pickBtn.hidden = visit.count > 0;

  if (visit.count === 0) {
    const empty = document.createElement("p");
    empty.className = "selected-empty";
    empty.textContent = "Ainda não escolheu nenhum serviço. Selecione no preçário.";
    listEl.replaceChildren(empty);
  } else {
    const rows = visit.items.map((item) => {
      const row = document.createElement("div");
      row.className = "selected-row";

      const left = document.createElement("div");
      const name = document.createElement("p");
      name.className = "selected-row-name";
      name.textContent = item.name;
      const meta = document.createElement("p");
      meta.className = "selected-row-meta num";
      meta.textContent = formatDuration(item.minutes);
      left.append(name, meta);

      const right = document.createElement("div");
      right.className = "selected-row-right";
      const price = document.createElement("span");
      price.className = "selected-row-price num";
      price.textContent = formatEUR(item.priceCents);
      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "btn-link";
      removeBtn.dataset.toggleService = item.id;
      removeBtn.textContent = "Remover";
      right.append(price, removeBtn);

      row.append(left, right);
      return row;
    });

    if (visit.includesRemoval) {
      const remRow = document.createElement("div");
      remRow.className = "selected-row";

      const left = document.createElement("div");
      const name = document.createElement("p");
      name.className = "selected-row-name";
      name.textContent = CONFIG.removalOption.label;
      const meta = document.createElement("p");
      meta.className = "selected-row-meta num";
      meta.textContent = `+${formatDuration(CONFIG.removalOption.minutes)}`;
      left.append(name, meta);

      const right = document.createElement("div");
      right.className = "selected-row-right";
      const price = document.createElement("span");
      price.className = "selected-row-price num";
      price.textContent = formatEUR(CONFIG.removalOption.priceCents);
      right.append(price);

      remRow.append(left, right);
      rows.push(remRow);
    }

    listEl.replaceChildren(...rows);
  }

  document.getElementById("drawer-duration").textContent = formatDuration(visit.totalMinutes);
  document.getElementById("drawer-total").textContent = formatEUR(visit.totalCents);

  const label = visit.count === 1 ? "1 serviço" : `${visit.count} serviços`;
  const ctaSummary = document.getElementById("cta-bar-summary");
  const ctaHint = document.getElementById("cta-bar-hint");
  if (visit.count === 0) {
    ctaSummary.textContent = "Nenhum serviço selecionado";
    ctaHint.textContent = "Toque em + Adicionar nos serviços pretendidos.";
  } else {
    ctaSummary.textContent = `${label} · ${formatDuration(visit.totalMinutes)} · ${formatEUR(visit.totalCents)}`;
    ctaHint.textContent = "Pronto para escolher a data e enviar por WhatsApp.";
  }

  const mobileBar = document.getElementById("mobile-bar");
  const showBar = visit.count > 0;
  mobileBar.hidden = !showBar;
  document.body.classList.toggle("has-mobile-bar", showBar);
  document.getElementById("mobile-bar-info").textContent = `${label} · ${formatDuration(visit.totalMinutes)}`;
  document.getElementById("mobile-bar-total").textContent = formatEUR(visit.totalCents);
}

/* Data e horários */
function getDateValidationMessage(iso) {
  if (!iso) return "Escolha uma data para o pedido.";
  const parsed = parseISODate(iso);
  if (!parsed) return "A data indicada não é válida.";
  if (parsed < getTodayLisbon()) return "Escolha uma data igual ou posterior ao dia de hoje.";
  if (CONFIG.closedDays.includes(parsed.getDay())) {
    return "O gabinete encerra ao domingo e à segunda-feira. Escolha entre terça e sábado.";
  }
  return "";
}

function renderTimeSlots() {
  const grid = document.getElementById("slot-grid");
  const slotHint = document.getElementById("slot-hint");
  const parsed = parseISODate(state.dateValue);
  const isSaturday = Boolean(parsed && parsed.getDay() === CONFIG.saturdayDay);
  const isClosed = Boolean(parsed && CONFIG.closedDays.includes(parsed.getDay()));

  const available = CONFIG.timeSlots.filter((s) => !isClosed && (!isSaturday || s.saturdayAvailable));
  if (available.length > 0 && !available.some((s) => s.value === state.timeSlot)) {
    state.timeSlot = available[0].value;
  }

  grid.replaceChildren(
    ...CONFIG.timeSlots.map((slot) => {
      const disabled = isClosed || (isSaturday && !slot.saturdayAvailable);
      const label = document.createElement("label");
      label.className = "slot-option";

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "timeSlot";
      radio.value = slot.value;
      radio.disabled = disabled;
      radio.checked = !disabled && state.timeSlot === slot.value;

      const span = document.createElement("span");
      span.className = "num";
      span.textContent = slot.value;

      label.append(radio, span);
      return label;
    })
  );

  if (isClosed) {
    slotHint.textContent = "Sem horários disponíveis neste dia (encerrado).";
  } else if (isSaturday) {
    slotHint.textContent = "Ao sábado o gabinete funciona apenas de manhã (09h30 e 11h00).";
  } else {
    slotHint.textContent = "Sujeita a confirmação de disponibilidade.";
  }
}

function updateDateFeedback() {
  const hint = document.getElementById("date-hint");
  const errWrap = document.getElementById("err-date-wrap");
  const errText = document.getElementById("err-date");
  const input = document.getElementById("booking-date");

  const errorMsg = getDateValidationMessage(state.dateValue);
  if (errorMsg) {
    errText.textContent = errorMsg;
    errWrap.hidden = false;
    input.setAttribute("aria-invalid", "true");
    hint.hidden = true;
  } else {
    errWrap.hidden = true;
    errText.textContent = "";
    input.removeAttribute("aria-invalid");
    const readable = formatDatePt(state.dateValue);
    hint.textContent = readable
      ? `${readable.charAt(0).toUpperCase()}${readable.slice(1)} · sujeito a confirmação.`
      : "Encerrado ao domingo e à segunda-feira.";
    hint.hidden = false;
  }

  renderTimeSlots();
}

function initDateInput() {
  const input = document.getElementById("booking-date");
  const today = getTodayLisbon();
  input.min = toISODate(today);
  state.dateValue = toISODate(findNextOpenDate(today));
  input.value = state.dateValue;
  updateDateFeedback();
}

/* Gaveta lateral */
function openDrawer(opener) {
  const drawer = document.getElementById("booking-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  state.lastFocused = opener || document.activeElement;
  drawer.classList.add("is-open");
  backdrop.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  backdrop.setAttribute("aria-hidden", "false");
  document.body.classList.add("drawer-open");
  document.getElementById("close-drawer").focus();
}

function closeDrawer() {
  const drawer = document.getElementById("booking-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  drawer.classList.remove("is-open");
  backdrop.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  backdrop.setAttribute("aria-hidden", "true");
  document.body.classList.remove("drawer-open");
  if (state.lastFocused && typeof state.lastFocused.focus === "function") {
    state.lastFocused.focus();
  }
}

/* Mensagem WhatsApp e validação */
function buildWhatsAppMessage(visit) {
  const name = document.getElementById("customer-name").value.trim() || "(por preencher)";
  const phone = document.getElementById("customer-phone").value.trim() || "(por preencher)";
  const notes = document.getElementById("booking-notes").value.trim();
  const readableDate = formatDatePt(state.dateValue) || "(por escolher)";

  const lines = [`Pedido de marcação — ${CONFIG.brandName}`, "", "Serviços:"];
  if (visit.count === 0) {
    lines.push("- (nenhum serviço selecionado)");
  } else {
    visit.items.forEach((item) => {
      lines.push(`- ${item.name} (${formatDuration(item.minutes)}) — ${formatEUR(item.priceCents)}`);
    });
  }
  if (visit.includesRemoval) {
    lines.push(`- ${CONFIG.removalOption.label} (+${formatDuration(CONFIG.removalOption.minutes)}) — ${formatEUR(CONFIG.removalOption.priceCents)}`);
  }

  lines.push(
    "",
    `Duração estimada: ${formatDuration(visit.totalMinutes)}`,
    `Valor estimado: ${formatEUR(visit.totalCents)}`,
    "",
    `Data preferida: ${readableDate} (${state.dateValue})`,
    `Hora sugerida: ${state.timeSlot} (sujeita a confirmação)`,
    `Lembrete por WhatsApp na véspera: ${state.reminder ? "Sim" : "Não"}`,
    "",
    `Nome: ${name}`,
    `Telemóvel: ${phone}`
  );
  if (notes) lines.push(`Nota: ${notes}`);
  lines.push("", "(Pedido sujeito a confirmação de disponibilidade.)");
  return lines.join("\n");
}

function updatePreviewIfOpen() {
  const panel = document.getElementById("preview-panel");
  if (!panel.hidden) {
    document.getElementById("preview-text").textContent = buildWhatsAppMessage(calculateVisit());
  }
}

function clearErrors() {
  ["err-slot", "err-name", "err-phone"].forEach((id) => {
    const el = document.getElementById(id);
    el.hidden = true;
    el.textContent = "";
  });
  ["customer-name", "customer-phone"].forEach((id) => {
    document.getElementById(id).removeAttribute("aria-invalid");
  });
  const alertEl = document.getElementById("form-alert");
  alertEl.hidden = true;
  alertEl.textContent = "";
}

function validateBooking(visit) {
  clearErrors();
  const alertEl = document.getElementById("form-alert");
  let firstInvalid = null;

  if (visit.count === 0) {
    alertEl.textContent = "Selecione pelo menos um serviço no preçário antes de enviar.";
    alertEl.hidden = false;
    return false;
  }

  if (getDateValidationMessage(state.dateValue)) {
    updateDateFeedback();
    firstInvalid = document.getElementById("booking-date");
  }

  const parsed = parseISODate(state.dateValue);
  const slotObj = CONFIG.timeSlots.find((s) => s.value === state.timeSlot);
  const isSaturday = Boolean(parsed && parsed.getDay() === CONFIG.saturdayDay);
  if (!slotObj || (isSaturday && !slotObj.saturdayAvailable)) {
    const errSlot = document.getElementById("err-slot");
    errSlot.textContent = "Escolha uma hora disponível para a data selecionada.";
    errSlot.hidden = false;
    if (!firstInvalid) firstInvalid = document.querySelector('input[name="timeSlot"]:not(:disabled)');
  }

  const nameInput = document.getElementById("customer-name");
  if (nameInput.value.trim().length < 2) {
    const errName = document.getElementById("err-name");
    errName.textContent = "Indique o seu nome.";
    errName.hidden = false;
    nameInput.setAttribute("aria-invalid", "true");
    if (!firstInvalid) firstInvalid = nameInput;
  }

  const phoneInput = document.getElementById("customer-phone");
  const cleanPhone = phoneInput.value.replace(/[\s-]/g, "").replace(/^\+351/, "");
  if (!/^\d{9}$/.test(cleanPhone)) {
    const errPhone = document.getElementById("err-phone");
    errPhone.textContent = "Indique um número de telemóvel válido com 9 dígitos.";
    errPhone.hidden = false;
    phoneInput.setAttribute("aria-invalid", "true");
    if (!firstInvalid) firstInvalid = phoneInput;
  }

  if (firstInvalid) {
    alertEl.textContent = "Verifique os campos assinalados antes de enviar o pedido.";
    alertEl.hidden = false;
    firstInvalid.focus();
    return false;
  }
  return true;
}

/* Eventos */
function toggleService(serviceId) {
  if (!getServiceById(serviceId)) return;
  if (state.selectedIds.has(serviceId)) {
    state.selectedIds.delete(serviceId);
  } else {
    state.selectedIds.add(serviceId);
  }
  renderServicesGrid();
  renderSummary();
  updatePreviewIfOpen();
}

function bindEvents() {
  ["open-drawer-header", "open-drawer-hero", "open-drawer-inline", "open-drawer-mobile"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", () => openDrawer(el));
  });

  document.getElementById("close-drawer").addEventListener("click", closeDrawer);
  document.getElementById("drawer-backdrop").addEventListener("click", closeDrawer);

  document.getElementById("btn-pick-services").addEventListener("click", () => {
    closeDrawer();
    document.getElementById("precario").scrollIntoView({ behavior: "smooth" });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && document.getElementById("booking-drawer").classList.contains("is-open")) {
      closeDrawer();
    }
  });

  document.getElementById("category-pills").addEventListener("click", (event) => {
    const pill = event.target.closest("[data-category]");
    if (!pill) return;
    state.activeCategory = pill.dataset.category;
    renderCategoryPills();
    renderServicesGrid();
  });

  document.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-toggle-service]");
    if (btn) toggleService(btn.dataset.toggleService);
  });

  document.getElementById("clear-services").addEventListener("click", () => {
    state.selectedIds.clear();
    renderServicesGrid();
    renderSummary();
    updatePreviewIfOpen();
    document.getElementById("fallback-box").hidden = true;
  });

  document.getElementById("booking-date").addEventListener("change", (event) => {
    state.dateValue = event.target.value;
    updateDateFeedback();
    updatePreviewIfOpen();
  });

  document.getElementById("btn-next-open-day").addEventListener("click", () => {
    const picked = parseISODate(state.dateValue) || getTodayLisbon();
    const base = picked < getTodayLisbon() ? getTodayLisbon() : picked;
    state.dateValue = toISODate(findNextOpenDate(base));
    document.getElementById("booking-date").value = state.dateValue;
    updateDateFeedback();
    updatePreviewIfOpen();
  });

  document.getElementById("slot-grid").addEventListener("change", (event) => {
    if (event.target.name === "timeSlot") {
      state.timeSlot = event.target.value;
      updatePreviewIfOpen();
    }
  });

  document.getElementById("removal-toggle").addEventListener("change", (event) => {
    state.needsRemoval = event.target.checked;
    renderSummary();
    updatePreviewIfOpen();
  });

  document.getElementById("reminder-toggle").addEventListener("change", (event) => {
    state.reminder = event.target.checked;
    updatePreviewIfOpen();
  });

  document.getElementById("booking-form").addEventListener("input", updatePreviewIfOpen);

  const previewToggle = document.getElementById("preview-toggle");
  const previewPanel = document.getElementById("preview-panel");
  previewToggle.addEventListener("click", () => {
    const willOpen = previewPanel.hidden;
    previewPanel.hidden = !willOpen;
    previewToggle.setAttribute("aria-expanded", String(willOpen));
    previewToggle.textContent = willOpen ? "Ocultar mensagem" : "Pré-visualizar mensagem do WhatsApp";
    if (willOpen) {
      document.getElementById("preview-text").textContent = buildWhatsAppMessage(calculateVisit());
    }
  });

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
    setTimeout(() => { copyBtn.textContent = "Copiar texto"; }, 1800);
  });

  document.getElementById("booking-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const visit = calculateVisit();
    if (!validateBooking(visit)) return;

    const message = buildWhatsAppMessage(visit);
    const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;

    document.getElementById("preview-text").textContent = message;
    document.getElementById("fallback-wa-link").href = waUrl;
    document.getElementById("fallback-box").hidden = false;

    window.location.href = waUrl;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  applyUrlBrandOverride();
  initContactsAndLinks();
  initImageFallbacks();
  updateLiveStatus();
  initDateInput();
  renderCategoryPills();
  renderServicesGrid();
  renderSummary();
  bindEvents();
  setInterval(updateLiveStatus, 60000);
});