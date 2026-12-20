/* Gabinete Tília — Direção A (acordeões + gaveta lateral de marcação) */
const CONFIG = {
  brandName: "Gabinete Tília",
  whatsappNumber: "351910000000",
  phoneDisplay: "+351 910 000 000",
  phoneHref: "tel:+351910000000",
  email: "marcacoes@exemplo-factor5.pt",
  address: "Rua de Santo António, n.º 42, r/c Esq. — 2000-000 Centro, Portugal",
  removalOption: {
    label: "Remoção de material de outro espaço",
    minutes: 15,
    priceCents: 500
  },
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
    { id: "unhas", label: "Unhas" },
    { id: "pestanas", label: "Pestanas & Sobrancelhas" },
    { id: "depilacao", label: "Depilação" },
    { id: "rosto", label: "Rosto & Cuidados" }
  ],
  services: [
    { id: "manicura-simples", category: "unhas", name: "Manicura simples", description: "Limagem, tratamento de cutículas e hidratação das mãos. Sem verniz.", minutes: 30, priceCents: 1200 },
    { id: "verniz-gel-maos", category: "unhas", name: "Verniz de gel nas mãos", description: "Preparação da unha, aplicação de verniz de gel e óleo de cutículas.", minutes: 45, priceCents: 1800 },
    { id: "manutencao-gel", category: "unhas", name: "Manutenção de unhas de gel", description: "Nivelamento, reforço e cor em verniz de gel. Não inclui remoção de outro espaço.", minutes: 75, priceCents: 2800 },
    { id: "pedicura-verniz-gel", category: "unhas", name: "Pedicura com verniz de gel", description: "Limagem, cutículas, remoção ligeira de calosidades e verniz de gel.", minutes: 60, priceCents: 2600 },
    { id: "design-sobrancelhas", category: "pestanas", name: "Design de sobrancelhas", description: "Mapeamento de simetria e depilação a pinça ou linha.", minutes: 25, priceCents: 1000 },
    { id: "design-sobrancelhas-cor", category: "pestanas", name: "Design de sobrancelhas com coloração", description: "Mapeamento, depilação a linha ou pinça e tinta adequada ao tom do cabelo.", minutes: 40, priceCents: 1600 },
    { id: "lifting-pestanas", category: "pestanas", name: "Lifting de pestanas", description: "Curvatura natural das pestanas com fixação e tinta preta.", minutes: 60, priceCents: 3800 },
    { id: "extensao-pestanas", category: "pestanas", name: "Extensão de pestanas (fio a fio)", description: "Aplicação clássica pelo a pelo para maior comprimento e definição.", minutes: 105, priceCents: 5200 },
    { id: "buco-queixo", category: "depilacao", name: "Buço ou queixo (cera)", description: "Cera quente de baixa temperatura, adequada a pele sensível.", minutes: 15, priceCents: 600 },
    { id: "axilas", category: "depilacao", name: "Axilas (cera ou linha)", description: "Depilação com produto calmante no final.", minutes: 20, priceCents: 900 },
    { id: "meia-perna", category: "depilacao", name: "Meia perna (cera)", description: "Cera morna de aplicação suave e loção hidratante.", minutes: 30, priceCents: 1400 },
    { id: "perna-inteira", category: "depilacao", name: "Perna inteira (cera)", description: "Depilação completa com cera morna e loção pós-depilação.", minutes: 45, priceCents: 2200 },
    { id: "limpeza-rosto", category: "rosto", name: "Limpeza de rosto", description: "Higienização, vapor, extração manual, máscara calmante e proteção solar.", minutes: 60, priceCents: 3800 },
    { id: "hidratacao-facial", category: "rosto", name: "Tratamento de hidratação facial", description: "Limpeza suave, esfoliação enzimática, sérum e máscara hidratante.", minutes: 50, priceCents: 4200 },
    { id: "massagem-localizada", category: "rosto", name: "Massagem relaxante localizada", description: "Costas, ombros e pescoço com óleo vegetal neutro.", minutes: 30, priceCents: 2400 }
  ]
};

const state = {
  openCategories: new Set(["unhas"]),
  selectedIds: new Set(),
  needsRemoval: false,
  dateValue: "",
  timeSlot: "09h30",
  reminder: true,
  lastFocused: null
};

/* Utilitários */
const formatEUR = (cents) => `${(cents / 100).toFixed(2).replace(".", ",")} €`;

function formatDuration(totalMinutes) {
  if (totalMinutes <= 0) return "0 min";
  if (totalMinutes < 60) return `${totalMinutes} min`;
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return `${hours}h${String(mins).padStart(2, "0")}`;
}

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

const getServiceById = (id) => CONFIG.services.find((s) => s.id === id);

/* Marca via URL (?marca=...) e contactos */
function applyUrlBrandOverride() {
  const custom = new URLSearchParams(window.location.search).get("marca");
  if (!custom) return;
  const clean = custom.trim().slice(0, 40);
  if (!clean) return;
  CONFIG.brandName = clean;
  document.title = `${clean} — Centro de Estética`;
}

function initContactsAndLinks() {
  document.querySelectorAll(".js-brand-name").forEach((el) => { el.textContent = CONFIG.brandName; });

  const footerAddress = document.getElementById("footer-address");
  if (footerAddress) footerAddress.textContent = CONFIG.address;

  ["sidebar-phone", "footer-phone"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.textContent = CONFIG.phoneDisplay;
      el.href = CONFIG.phoneHref;
    }
  });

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
  const rescheduleUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(rescheduleMsg)}`;

  ["sidebar-reschedule", "reschedule-wa"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.href = rescheduleUrl;
  });
}

/* Estado de funcionamento (hora de Lisboa) */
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
    textEl.textContent = "Encerrado · abre terça-feira às 09h30";
  } else if (minutes < ranges[0].start) {
    textEl.textContent = `Encerrado · abre hoje às ${formatClock(ranges[0].start)}`;
  } else if (ranges[1] && minutes < ranges[1].start) {
    textEl.textContent = `Pausa de almoço · reabre às ${formatClock(ranges[1].start)}`;
  } else if (day === CONFIG.saturdayDay) {
    textEl.textContent = "Encerrado · abre terça-feira às 09h30";
  } else {
    textEl.textContent = "Encerrado · abre amanhã às 09h30";
  }
}

/* Acordeões de serviços */
function updateToggleAllLabel() {
  const btn = document.getElementById("toggle-all-accordions");
  if (!btn) return;
  const allOpen = CONFIG.categories.every((c) => state.openCategories.has(c.id));
  btn.textContent = allOpen ? "Recolher todas" : "Expandir todas";
}

function createServiceRow(service) {
  const selected = state.selectedIds.has(service.id);
  const row = document.createElement("article");
  row.className = selected ? "service-row is-selected" : "service-row";

  const left = document.createElement("div");
  const heading = document.createElement("div");
  heading.className = "service-heading";

  const name = document.createElement("h4");
  name.className = "service-name";
  name.textContent = service.name;

  const duration = document.createElement("span");
  duration.className = "service-duration num";
  duration.textContent = formatDuration(service.minutes);
  heading.append(name, duration);

  const desc = document.createElement("p");
  desc.className = "service-desc";
  desc.textContent = service.description;
  left.append(heading, desc);

  const right = document.createElement("div");
  right.className = "service-right";

  const price = document.createElement("span");
  price.className = "service-price num";
  price.textContent = formatEUR(service.priceCents);

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = selected ? "btn-select is-selected" : "btn-select";
  btn.dataset.toggleService = service.id;
  btn.setAttribute("aria-pressed", String(selected));
  btn.setAttribute("aria-label", selected ? `Remover ${service.name}` : `Selecionar ${service.name}`);
  btn.textContent = selected ? "Selecionado" : "Selecionar";

  right.append(price, btn);
  row.append(left, right);
  return row;
}

function renderAccordions() {
  const container = document.getElementById("accordions-container");
  if (!container) return;

  container.replaceChildren(
    ...CONFIG.categories.map((cat) => {
      const items = CONFIG.services.filter((s) => s.category === cat.id);
      const selectedCount = items.filter((s) => state.selectedIds.has(s.id)).length;
      const isOpen = state.openCategories.has(cat.id);

      const wrapper = document.createElement("div");
      wrapper.className = isOpen ? "accordion-item is-open" : "accordion-item";

      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "accordion-trigger";
      trigger.dataset.toggleCategory = cat.id;
      trigger.setAttribute("aria-expanded", String(isOpen));
      trigger.setAttribute("aria-controls", `panel-${cat.id}`);

      const titleWrap = document.createElement("div");
      titleWrap.className = "accordion-title-wrap";

      const title = document.createElement("h3");
      title.className = "accordion-title";
      title.textContent = cat.label;

      const meta = document.createElement("span");
      meta.className = "accordion-meta num";
      const countText = document.createElement("span");
      countText.textContent = items.length === 1 ? "1 serviço" : `${items.length} serviços`;
      meta.append(countText);

      if (selectedCount > 0) {
        const badge = document.createElement("span");
        badge.className = "accordion-badge";
        badge.textContent = selectedCount === 1 ? "· 1 selecionado" : `· ${selectedCount} selecionados`;
        meta.append(badge);
      }

      titleWrap.append(title, meta);

      const icon = document.createElement("span");
      icon.className = "accordion-icon";
      icon.setAttribute("aria-hidden", "true");

      trigger.append(titleWrap, icon);

      const panel = document.createElement("div");
      panel.className = "accordion-panel";
      panel.id = `panel-${cat.id}`;

      const inner = document.createElement("div");
      inner.className = "accordion-inner";
      items.forEach((service) => inner.append(createServiceRow(service)));

      panel.append(inner);
      wrapper.append(trigger, panel);
      return wrapper;
    })
  );

  updateToggleAllLabel();
}

/* Cálculos e resumo da gaveta */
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
    empty.textContent = "Ainda não selecionou serviços. Escolha uma ou mais opções no preçário.";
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
      removeBtn.className = "btn-remove";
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

  const mobileBar = document.getElementById("mobile-bar");
  const showBar = visit.count > 0;
  mobileBar.hidden = !showBar;
  document.body.classList.toggle("has-mobile-bar", showBar);

  const label = visit.count === 1 ? "1 serviço" : `${visit.count} serviços`;
  document.getElementById("mobile-bar-info").textContent = `${label} · ${formatDuration(visit.totalMinutes)}`;
  document.getElementById("mobile-bar-total").textContent = formatEUR(visit.totalCents);
}

/* Data e horários */
function getDateValidationMessage(iso) {
  if (!iso) return "Escolha uma data para o pedido de marcação.";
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
    alertEl.textContent = "Selecione pelo menos um serviço no preçário antes de enviar o pedido.";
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
  renderAccordions();
  renderSummary();
  updatePreviewIfOpen();
}

function bindEvents() {
  ["open-drawer-header", "open-drawer-sidebar", "open-drawer-nav", "open-drawer-mobile"].forEach((id) => {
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
    const drawer = document.getElementById("booking-drawer");
    if (event.key === "Escape" && drawer.classList.contains("is-open")) {
      closeDrawer();
    }
  });

  document.getElementById("toggle-all-accordions").addEventListener("click", () => {
    const allOpen = CONFIG.categories.every((c) => state.openCategories.has(c.id));
    if (allOpen) {
      state.openCategories.clear();
    } else {
      CONFIG.categories.forEach((c) => state.openCategories.add(c.id));
    }
    renderAccordions();
  });

  document.addEventListener("click", (event) => {
    const catBtn = event.target.closest("[data-toggle-category]");
    if (catBtn) {
      const id = catBtn.dataset.toggleCategory;
      if (state.openCategories.has(id)) {
        state.openCategories.delete(id);
      } else {
        state.openCategories.add(id);
      }
      renderAccordions();
      return;
    }

    const svcBtn = event.target.closest("[data-toggle-service]");
    if (svcBtn) toggleService(svcBtn.dataset.toggleService);
  });

  document.getElementById("clear-services").addEventListener("click", () => {
    state.selectedIds.clear();
    renderAccordions();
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
  updateLiveStatus();
  initDateInput();
  renderAccordions();
  renderSummary();
  bindEvents();
  setInterval(updateLiveStatus, 60000);
});