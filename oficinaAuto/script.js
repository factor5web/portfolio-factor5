/* Auto Nogueira — Lógica de seleção, validação, WhatsApp e preparação para Webhook */
const CONFIG = {
  brandName: "Auto Nogueira",
  whatsappNumber: "351910000000",
  phoneLandlineDisplay: "+351 243 000 000",
  phoneLandlineHref: "tel:+351243000000",
  mobileDisplay: "+351 910 000 000",
  mobileHref: "tel:+351910000000",
  email: "oficina@exemplo-factor5.pt",
  address: "Rua da Ferraria, n.º 24, Pavilhão B — 2005-000 Santarém, Portugal",
  closedDays: [0], // 0 = domingo
  saturdayDay: 6,
  schedule: {
    weekday: [
      { start: 8 * 60 + 30, end: 12 * 60 + 30 },
      { start: 14 * 60, end: 18 * 60 + 30 }
    ],
    saturday: [
      { start: 8 * 60 + 30, end: 12 * 60 + 30 }
    ]
  },
  deliveryWindows: [
    { value: "08h30–09h30", afternoon: false },
    { value: "09h30–10h30", afternoon: false },
    { value: "10h30–11h30", afternoon: false },
    { value: "14h00–14h30", afternoon: true },
    { value: "15h00–16h00", afternoon: true },
    { value: "16h00–17h00", afternoon: true }
  ],
  categories: [
    { id: "revisoes", label: "Revisões e Óleo" },
    { id: "pneus", label: "Pneus e Alinhamento" },
    { id: "travoes", label: "Travões e Suspensão" },
    { id: "diagnostico", label: "Diagnóstico e Pré-IPO" },
    { id: "ac-eletricidade", label: "Ar Condicionado e Eletricidade" }
  ],
  services: [
    {
      id: "mudanca-oleo",
      code: "RO-01",
      category: "revisoes",
      name: "Mudança de óleo e filtro",
      description: "Óleo sintético conforme norma do fabricante e substituição do filtro de óleo.",
      duration: "45 min",
      priceLabel: "desde 65 €",
      priceFrom: 65
    },
    {
      id: "revisao-periodica",
      code: "RO-02",
      category: "revisoes",
      name: "Revisão periódica completa",
      description: "Mudança de óleo, filtros (óleo, ar, habitáculo e combustível quando aplicável) e inspeção de níveis e fugas.",
      duration: "2h a 3h",
      priceLabel: "desde 145 €",
      priceFrom: 145
    },
    {
      id: "kit-distribuicao",
      code: "RO-03",
      category: "revisoes",
      name: "Substituição de kit de distribuição",
      description: "Kit de correia, tensores e bomba de água quando aplicável. Inclui verificação do líquido de refrigeração.",
      duration: "1 dia útil",
      priceLabel: "sob orçamento",
      priceFrom: null
    },
    {
      id: "montagem-calibragem",
      code: "PA-01",
      category: "pneus",
      name: "Montagem e calibragem de rodas",
      description: "Substituição de válvulas e calibragem eletrónica (valor por eixo / 2 rodas; pneus à parte).",
      duration: "45 min",
      priceLabel: "desde 25 €",
      priceFrom: 25
    },
    {
      id: "alinhamento-direcao",
      code: "PA-02",
      category: "pneus",
      name: "Alinhamento de direção",
      description: "Regulação geométrica dos eixos e inspeção do padrão de desgaste dos pneus.",
      duration: "45 min",
      priceLabel: "desde 35 €",
      priceFrom: 35
    },
    {
      id: "reparacao-furo",
      code: "PA-03",
      category: "pneus",
      name: "Reparação de furo",
      description: "Desmontagem do pneu, remendo interior vulcanizado e nova calibragem da roda.",
      duration: "30 min",
      priceLabel: "desde 15 €",
      priceFrom: 15
    },
    {
      id: "pastilhas-dianteiras",
      code: "TS-01",
      category: "travoes",
      name: "Substituição de pastilhas dianteiras",
      description: "Pastilhas de qualidade equivalente à origem e verificação visual de discos e pinças.",
      duration: "1h30",
      priceLabel: "desde 70 €",
      priceFrom: 70
    },
    {
      id: "discos-pastilhas",
      code: "TS-02",
      category: "travoes",
      name: "Discos e pastilhas de travão (eixo)",
      description: "Par de discos, jogo de pastilhas e limpeza dos apoios de roda e pinças.",
      duration: "2h30",
      priceLabel: "desde 165 €",
      priceFrom: 165
    },
    {
      id: "suspensao-folgas",
      code: "TS-03",
      category: "travoes",
      name: "Suspensão, amortecedores e folgas",
      description: "Inspeção mecânica de braços, casquilhos, rótulas e fugas em amortecedores.",
      duration: "meio dia",
      priceLabel: "sob orçamento",
      priceFrom: null
    },
    {
      id: "pre-ipo",
      code: "DP-01",
      category: "diagnostico",
      name: "Inspeção Pré-IPO",
      description: "Verificação de luzes, travões, pneus, suspensão, cintos, fugas e gases antes da Inspeção Periódica Obrigatória.",
      duration: "1h",
      priceLabel: "desde 30 €",
      priceFrom: 30
    },
    {
      id: "diagnostico-obd",
      code: "DP-02",
      category: "diagnostico",
      name: "Diagnóstico eletrónico (OBD)",
      description: "Leitura e interpretação de códigos de avaria (motor, ABS, airbag) com resumo técnico.",
      duration: "45 min",
      priceLabel: "desde 35 €",
      priceFrom: 35
    },
    {
      id: "verificacao-embraiagem",
      code: "DP-03",
      category: "diagnostico",
      name: "Verificação de embraiagem e caixa",
      description: "Teste de estrada, verificação do sistema hidráulico e avaliação para orçamento de kit de embraiagem.",
      duration: "1h",
      priceLabel: "sob orçamento",
      priceFrom: null
    },
    {
      id: "carga-ac",
      code: "AE-01",
      category: "ac-eletricidade",
      name: "Carga de ar condicionado (R134a)",
      description: "Teste de vácuo, estanquidade do circuito e recarga de gás refrigerante com óleo do compressor.",
      duration: "1h",
      priceLabel: "desde 55 €",
      priceFrom: 55
    },
    {
      id: "teste-bateria",
      code: "AE-02",
      category: "ac-eletricidade",
      name: "Teste e substituição de bateria",
      description: "Teste de arranque e alternador. Montagem e registo quando aplicável (bateria à parte).",
      duration: "30 min",
      priceLabel: "sob orçamento",
      priceFrom: null
    },
    {
      id: "lampadas-escovas",
      code: "AE-03",
      category: "ac-eletricidade",
      name: "Substituição de lâmpadas e escovas",
      description: "Substituição de lâmpadas exteriores, regulação de faróis e escovas limpa-para-brisas.",
      duration: "20 min",
      priceLabel: "desde 15 €",
      priceFrom: 15
    }
  ]
};

/*
 * Preparado para futura ligação a Webhook / Google Sheets Apps Script (CRM Factor 5).
 * Mantém `enabled: false` enquanto não houver URL configurada para evitar pedidos falhados.
 */
const WEBHOOK_CONFIG = {
  enabled: false,
  endpointUrl: "", // Ex.: "https://script.google.com/macros/s/ID_DA_IMPLEMENTACAO/exec"
  timeoutMs: 5000
};

async function registarPedidoWebhook(payload) {
  if (!WEBHOOK_CONFIG.enabled || !WEBHOOK_CONFIG.endpointUrl) {
    return { ok: true, skipped: true };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), WEBHOOK_CONFIG.timeoutMs);

  try {
    const response = await fetch(WEBHOOK_CONFIG.endpointUrl, {
      method: "POST",
      // text/plain evita pedidos OPTIONS de preflight CORS em Web Apps do Google Apps Script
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
  selectedIds: new Set(),
  dateValue: "",
  deliveryWindow: "08h30–09h30",
  reminder: true,
  formInView: false
};

const getCategoryLabel = (id) => CONFIG.categories.find((c) => c.id === id)?.label || "";
const getServiceById = (id) => CONFIG.services.find((s) => s.id === id);

/* Funções de data e fuso horário Europe/Lisbon */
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
  return new Intl.DateTimeFormat("pt-PT", {
    weekday: "long",
    day: "numeric",
    month: "long"
  }).format(d);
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

/* Contactos e estado ao vivo */
function initLinks() {
  const directMsg = `Olá! Gostaria de obter uma informação sobre marcação na ${CONFIG.brandName}.`;
  const directUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(directMsg)}`;

  document.getElementById("header-wa").href = directUrl;
  document.getElementById("footer-wa-link").href = directUrl;

  const rescheduleMsg = [
    `Olá! Preciso de alterar uma marcação ou saber o estado da minha viatura (${CONFIG.brandName}).`,
    "",
    "Nome: ",
    "Matrícula: ",
    "Assunto: "
  ].join("\n");
  document.getElementById("reschedule-wa-link").href = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(rescheduleMsg)}`;

  const headerPhone = document.getElementById("header-phone");
  headerPhone.textContent = CONFIG.phoneLandlineDisplay;
  headerPhone.href = CONFIG.phoneLandlineHref;

  const footerPhone = document.getElementById("footer-phone");
  footerPhone.textContent = CONFIG.phoneLandlineDisplay;
  footerPhone.href = CONFIG.phoneLandlineHref;

  const footerMobile = document.getElementById("footer-mobile");
  footerMobile.textContent = CONFIG.mobileDisplay;
  footerMobile.href = CONFIG.mobileHref;

  const footerEmail = document.getElementById("footer-email");
  footerEmail.textContent = CONFIG.email;
  footerEmail.href = `mailto:${CONFIG.email}`;
}

function initImageFallbacks() {
  const slots = [
    { imgId: "oficina-img", fallbackId: "oficina-fallback" },
    { imgId: "bancada-img", fallbackId: "bancada-fallback" }
  ];

  slots.forEach(({ imgId, fallbackId }) => {
    const img = document.getElementById(imgId);
    const fallback = document.getElementById(fallbackId);
    if (!img || !fallback) return;

    const showFallback = () => {
      img.hidden = true;
      fallback.hidden = false;
    };

    const showImage = () => {
      img.hidden = false;
      fallback.hidden = true;
    };

    img.addEventListener("error", showFallback);
    img.addEventListener("load", showImage);

    if (img.complete && img.naturalWidth === 0) {
      showFallback();
    }
  });
}

function updateLiveStatus() {
  const indicator = document.getElementById("status-indicator");
  const textEl = document.getElementById("status-text");
  const { day, minutes } = getLisbonClock();

  const isClosedDay = CONFIG.closedDays.includes(day);
  const ranges = day === CONFIG.saturdayDay ? CONFIG.schedule.saturday : CONFIG.schedule.weekday;
  const activeRange = !isClosedDay ? ranges.find((r) => minutes >= r.start && minutes < r.end) : null;

  indicator.classList.toggle("is-open", Boolean(activeRange));

  if (activeRange) {
    textEl.textContent = `Aberto agora · encerra às ${formatClock(activeRange.end)}`;
  } else if (day === 0 || day === CONFIG.saturdayDay) {
    textEl.textContent = "Encerrado · abre segunda às 08h30";
  } else if (minutes < ranges[0].start) {
    textEl.textContent = `Encerrado · abre hoje às ${formatClock(ranges[0].start)}`;
  } else if (ranges[1] && minutes < ranges[1].start) {
    textEl.textContent = `Pausa de almoço · reabre às ${formatClock(ranges[1].start)}`;
  } else if (day === 5) {
    textEl.textContent = "Encerrado · abre sábado às 08h30";
  } else {
    textEl.textContent = "Encerrado · abre amanhã às 08h30";
  }
}

/* Tabela e separadores de categorias */
function renderCategoryTabs() {
  const container = document.getElementById("category-tabs");
  const items = [{ id: "all", label: `Todas (${CONFIG.services.length})` }];

  CONFIG.categories.forEach((cat) => {
    const count = CONFIG.services.filter((s) => s.category === cat.id).length;
    items.push({ id: cat.id, label: `${cat.label} (${count})` });
  });

  container.replaceChildren(
    ...items.map((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.role = "tab";
      btn.className = "tab-btn";
      btn.dataset.category = item.id;
      const isActive = state.activeCategory === item.id;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
      btn.textContent = item.label;
      return btn;
    })
  );
}

function renderServicesTable() {
  const tbody = document.getElementById("services-tbody");
  const filtered = state.activeCategory === "all"
    ? CONFIG.services
    : CONFIG.services.filter((s) => s.category === state.activeCategory);

  tbody.replaceChildren(
    ...filtered.map((service) => {
      const isSelected = state.selectedIds.has(service.id);
      const tr = document.createElement("tr");
      tr.dataset.serviceId = service.id;
      if (isSelected) tr.classList.add("is-selected");

      const tdCheck = document.createElement("td");
      tdCheck.className = "col-check";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "service-check";
      checkbox.id = `srv-${service.id}`;
      checkbox.value = service.id;
      checkbox.checked = isSelected;
      checkbox.setAttribute("aria-label", `Selecionar ${service.name}`);
      tdCheck.append(checkbox);

      const tdCode = document.createElement("td");
      tdCode.className = "col-code mono";
      tdCode.textContent = service.code;

      const tdService = document.createElement("td");
      tdService.className = "col-service";
      const nameWrap = document.createElement("span");
      nameWrap.className = "service-name";
      nameWrap.textContent = service.name;
      if (state.activeCategory === "all") {
        const catSpan = document.createElement("span");
        catSpan.className = "service-cat-label";
        catSpan.textContent = `· ${getCategoryLabel(service.category)}`;
        nameWrap.append(catSpan);
      }
      const desc = document.createElement("span");
      desc.className = "service-desc";
      desc.textContent = service.description;
      tdService.append(nameWrap, desc);

      const tdTime = document.createElement("td");
      tdTime.className = "col-time mono";
      tdTime.textContent = service.duration;

      const tdPrice = document.createElement("td");
      tdPrice.className = "col-price mono";
      tdPrice.textContent = service.priceLabel;

      tr.append(tdCheck, tdCode, tdService, tdTime, tdPrice);
      return tr;
    })
  );
}

/* Resumo dos serviços selecionados */
function getEstimateSummary(selected) {
  if (selected.length === 0) return "Nenhum serviço selecionado.";

  let sumBase = 0;
  let hasQuoteOnly = false;
  let hasBasePrice = false;

  selected.forEach((service) => {
    if (typeof service.priceFrom === "number") {
      sumBase += service.priceFrom;
      hasBasePrice = true;
    } else {
      hasQuoteOnly = true;
    }
  });

  if (hasBasePrice && hasQuoteOnly) {
    return `Referência: desde ${sumBase} € + itens sob orçamento`;
  }
  if (hasBasePrice) {
    return `Referência: desde ${sumBase} € (valor final pela matrícula)`;
  }
  return "Referência: sob orçamento (após validação pela matrícula)";
}

function updateMobileBarVisibility() {
  const bar = document.getElementById("mobile-bar");
  const count = state.selectedIds.size;
  const shouldShow = count > 0 && !state.formInView;
  bar.hidden = !shouldShow;
  document.body.classList.toggle("has-mobile-bar", shouldShow);
}

function renderFormSummary() {
  const selected = CONFIG.services.filter((s) => state.selectedIds.has(s.id));
  const count = selected.length;
  const label = count === 1 ? "1 serviço selecionado" : `${count} serviços selecionados`;

  document.getElementById("selected-badge").textContent = String(count);
  document.getElementById("table-selection-summary").textContent = label;
  document.getElementById("mobile-bar-text").textContent = label;
  document.getElementById("clear-services-btn").hidden = count === 0;
  document.getElementById("selected-estimate").textContent = getEstimateSummary(selected);

  const list = document.getElementById("selected-services-list");
  if (count === 0) {
    const empty = document.createElement("li");
    empty.className = "selected-empty";
    empty.textContent = "Selecione um ou mais serviços na tabela acima para incluir no pedido.";
    list.replaceChildren(empty);
  } else {
    list.replaceChildren(
      ...selected.map((service) => {
        const li = document.createElement("li");
        li.className = "selected-item";

        const left = document.createElement("span");
        const code = document.createElement("span");
        code.className = "mono";
        code.textContent = `[${service.code}] `;
        left.append(code, document.createTextNode(service.name));

        const right = document.createElement("span");
        right.className = "selected-item-right";
        const price = document.createElement("span");
        price.className = "mono";
        price.textContent = service.priceLabel;
        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "btn-link";
        removeBtn.dataset.removeService = service.id;
        removeBtn.textContent = "Remover";
        right.append(price, removeBtn);

        li.append(left, right);
        return li;
      })
    );
  }

  if (count > 0) {
    const errServices = document.getElementById("err-services");
    errServices.hidden = true;
    errServices.textContent = "";
  }

  updateMobileBarVisibility();
}

/* Matrícula portuguesa */
function normalizePlate(raw) {
  const cleaned = raw.toUpperCase().replace(/[^A-Z0-9-]/g, "");
  const compact = cleaned.replace(/-/g, "");
  if (compact.length === 6) {
    return `${compact.slice(0, 2)}-${compact.slice(2, 4)}-${compact.slice(4, 6)}`;
  }
  return cleaned;
}

/* Data e janelas de entrega */
function getDateError(iso) {
  if (!iso) return "Escolha uma data preferida para entrega da viatura.";
  const parsed = parseISODate(iso);
  if (!parsed) return "A data indicada não é válida.";
  if (parsed < getTodayLisbon()) return "Escolha uma data igual ou posterior ao dia de hoje.";
  if (CONFIG.closedDays.includes(parsed.getDay())) {
    return "A oficina encerra ao domingo. Selecione de segunda a sábado.";
  }
  return "";
}

function renderDeliveryWindows() {
  const grid = document.getElementById("window-grid");
  const hint = document.getElementById("window-hint");
  const parsed = parseISODate(state.dateValue);
  const isClosed = Boolean(parsed && CONFIG.closedDays.includes(parsed.getDay()));
  const isSaturday = Boolean(parsed && parsed.getDay() === CONFIG.saturdayDay);

  const available = CONFIG.deliveryWindows.filter((w) => !isClosed && (!isSaturday || !w.afternoon));
  if (available.length > 0 && !available.some((w) => w.value === state.deliveryWindow)) {
    state.deliveryWindow = available[0].value;
  }

  grid.replaceChildren(
    ...CONFIG.deliveryWindows.map((win) => {
      const disabled = isClosed || (isSaturday && win.afternoon);
      const label = document.createElement("label");
      label.className = "window-option";

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "deliveryWindow";
      radio.value = win.value;
      radio.disabled = disabled;
      radio.checked = !disabled && state.deliveryWindow === win.value;

      const span = document.createElement("span");
      span.className = "mono";
      span.textContent = win.value;

      label.append(radio, span);
      return label;
    })
  );

  if (isClosed) {
    hint.textContent = "Sem receção de viaturas ao domingo.";
  } else if (isSaturday) {
    hint.textContent = "Ao sábado a entrega decorre apenas de manhã (08h30–12h30). Carece de confirmação.";
  } else {
    hint.textContent = "Janela sujeita a confirmação de disponibilidade da oficina.";
  }
}

function updateDateFeedback() {
  const input = document.getElementById("booking-date");
  const hint = document.getElementById("date-hint");
  const errWrap = document.getElementById("err-date-wrap");
  const errText = document.getElementById("err-date");

  const errorMsg = getDateError(state.dateValue);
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
      : "Sábados apenas de manhã. Encerrado ao domingo.";
    hint.hidden = false;
  }

  renderDeliveryWindows();
}

function initDateInput() {
  const input = document.getElementById("booking-date");
  const today = getTodayLisbon();
  input.min = toISODate(today);
  state.dateValue = toISODate(findNextOpenDate(today));
  input.value = state.dateValue;
  updateDateFeedback();
}

/* Mensagem e payload */
function collectFormPayload() {
  const selected = CONFIG.services.filter((s) => state.selectedIds.has(s.id));
  const mileageRaw = document.getElementById("vehicle-mileage").value.trim();

  return {
    submittedAt: new Date().toISOString(),
    office: CONFIG.brandName,
    services: selected.map((s) => ({
      code: s.code,
      name: s.name,
      duration: s.duration,
      priceLabel: s.priceLabel
    })),
    estimateSummary: getEstimateSummary(selected),
    vehicle: {
      plate: normalizePlate(document.getElementById("plate").value.trim()),
      makeModel: document.getElementById("vehicle-make").value.trim(),
      year: document.getElementById("vehicle-year").value.trim(),
      fuel: document.getElementById("vehicle-fuel").value,
      mileageKm: mileageRaw ? Number(mileageRaw) : null
    },
    schedule: {
      dateISO: state.dateValue,
      dateReadable: formatDatePt(state.dateValue),
      deliveryWindow: state.deliveryWindow,
      whatsappReminder: state.reminder
    },
    customer: {
      name: document.getElementById("customer-name").value.trim(),
      phone: document.getElementById("customer-phone").value.trim()
    },
    notes: document.getElementById("booking-notes").value.trim()
  };
}

function formatMileage(km) {
  return `${new Intl.NumberFormat("pt-PT").format(km)} km`;
}

function buildWhatsAppMessage(payload) {
  const lines = [
    `Pedido de marcação / orçamento — ${CONFIG.brandName}`,
    "",
    "SERVIÇOS SELECIONADOS"
  ];

  if (payload.services.length === 0) {
    lines.push("- (nenhum serviço selecionado)");
  } else {
    payload.services.forEach((s) => {
      lines.push(`- [${s.code}] ${s.name} (${s.duration} | ${s.priceLabel})`);
    });
    lines.push(payload.estimateSummary);
  }

  lines.push(
    "",
    "VIATURA",
    `Matrícula: ${payload.vehicle.plate || "(por preencher)"}`,
    `Marca / Modelo: ${payload.vehicle.makeModel || "(por preencher)"}`,
    `Ano: ${payload.vehicle.year || "(por preencher)"}`,
    `Combustível: ${payload.vehicle.fuel || "(por selecionar)"}`
  );

  if (payload.vehicle.mileageKm !== null && !Number.isNaN(payload.vehicle.mileageKm)) {
    lines.push(`Quilometragem: ${formatMileage(payload.vehicle.mileageKm)}`);
  }

  lines.push(
    "",
    "PREFERÊNCIA DE ENTREGA",
    `Data: ${payload.schedule.dateReadable || "(por escolher)"} (${payload.schedule.dateISO})`,
    `Janela de entrega: ${payload.schedule.deliveryWindow} (sujeita a confirmação)`,
    `Confirmação e lembrete na véspera: ${payload.schedule.whatsappReminder ? "Sim" : "Não"}`,
    "",
    "CONTACTO",
    `Nome: ${payload.customer.name || "(por preencher)"}`,
    `Telemóvel: ${payload.customer.phone || "(por preencher)"}`
  );

  if (payload.notes) {
    lines.push(`Observações: ${payload.notes}`);
  }

  lines.push("", "(Atendimento por marcação, sem serviço de reboque. Valores finais após validação da matrícula.)");
  return lines.join("\n");
}

function updatePreviewIfOpen() {
  const panel = document.getElementById("preview-panel");
  if (!panel.hidden) {
    document.getElementById("preview-text").textContent = buildWhatsAppMessage(collectFormPayload());
  }
}

/* Validação */
function clearErrors() {
  [
    "err-services", "err-plate", "err-make", "err-year",
    "err-fuel", "err-window", "err-name", "err-phone"
  ].forEach((id) => {
    const el = document.getElementById(id);
    el.hidden = true;
    el.textContent = "";
  });

  ["plate", "vehicle-make", "vehicle-year", "vehicle-fuel", "customer-name", "customer-phone"].forEach((id) => {
    document.getElementById(id).removeAttribute("aria-invalid");
  });

  const alertEl = document.getElementById("form-alert");
  alertEl.hidden = true;
  alertEl.textContent = "";
}

function showFieldError(inputId, errorId, message) {
  const errEl = document.getElementById(errorId);
  errEl.textContent = message;
  errEl.hidden = false;
  if (inputId) {
    const input = document.getElementById(inputId);
    input.setAttribute("aria-invalid", "true");
    return input;
  }
  return null;
}

function validateForm(payload) {
  clearErrors();
  let firstInvalid = null;

  if (payload.services.length === 0) {
    showFieldError(null, "err-services", "Selecione pelo menos um serviço na tabela acima.");
    firstInvalid = document.getElementById("servicos");
  }

  const plateInput = document.getElementById("plate");
  plateInput.value = payload.vehicle.plate;
  if (!/^[A-Z0-9]{2}-[A-Z0-9]{2}-[A-Z0-9]{2}$/.test(payload.vehicle.plate)) {
    const el = showFieldError("plate", "err-plate", "Indique uma matrícula válida (ex.: AA-00-AA).");
    if (!firstInvalid) firstInvalid = el;
  }

  if (payload.vehicle.makeModel.length < 2) {
    const el = showFieldError("vehicle-make", "err-make", "Indique a marca e modelo da viatura.");
    if (!firstInvalid) firstInvalid = el;
  }

  const maxYear = new Date().getFullYear() + 1;
  const yearNum = Number(payload.vehicle.year);
  if (!payload.vehicle.year || !Number.isInteger(yearNum) || yearNum < 1950 || yearNum > maxYear) {
    const el = showFieldError("vehicle-year", "err-year", `Indique um ano entre 1950 e ${maxYear}.`);
    if (!firstInvalid) firstInvalid = el;
  }

  if (!payload.vehicle.fuel) {
    const el = showFieldError("vehicle-fuel", "err-fuel", "Selecione o tipo de combustível.");
    if (!firstInvalid) firstInvalid = el;
  }

  if (getDateError(state.dateValue)) {
    updateDateFeedback();
    if (!firstInvalid) firstInvalid = document.getElementById("booking-date");
  } else {
    const parsed = parseISODate(state.dateValue);
    const winObj = CONFIG.deliveryWindows.find((w) => w.value === state.deliveryWindow);
    const isSaturday = Boolean(parsed && parsed.getDay() === CONFIG.saturdayDay);
    if (!winObj || (isSaturday && winObj.afternoon)) {
      showFieldError(null, "err-window", "Escolha uma janela de entrega disponível para a data indicada.");
      if (!firstInvalid) firstInvalid = document.querySelector('input[name="deliveryWindow"]:not(:disabled)');
    }
  }

  if (payload.customer.name.length < 2) {
    const el = showFieldError("customer-name", "err-name", "Indique o seu nome.");
    if (!firstInvalid) firstInvalid = el;
  }

  const cleanPhone = payload.customer.phone.replace(/[\s-]/g, "").replace(/^\+351/, "");
  if (!/^\d{9}$/.test(cleanPhone)) {
    const el = showFieldError("customer-phone", "err-phone", "Indique um número de telemóvel válido com 9 dígitos.");
    if (!firstInvalid) firstInvalid = el;
  }

  if (firstInvalid) {
    const alertEl = document.getElementById("form-alert");
    alertEl.textContent = "Verifique os campos assinalados antes de abrir o WhatsApp.";
    alertEl.hidden = false;
    if (firstInvalid.id === "servicos") {
      firstInvalid.scrollIntoView({ behavior: "smooth" });
    } else {
      firstInvalid.focus();
    }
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
  renderServicesTable();
  renderFormSummary();
  updatePreviewIfOpen();
}

function bindEvents() {
  document.getElementById("category-tabs").addEventListener("click", (event) => {
    const btn = event.target.closest("[data-category]");
    if (!btn) return;
    state.activeCategory = btn.dataset.category;
    renderCategoryTabs();
    renderServicesTable();
  });

  const tbody = document.getElementById("services-tbody");
  tbody.addEventListener("change", (event) => {
    if (event.target.matches(".service-check")) {
      toggleService(event.target.value);
    }
  });

  tbody.addEventListener("click", (event) => {
    if (event.target.closest("input, label, a, button")) return;
    const row = event.target.closest("tr[data-service-id]");
    if (row) toggleService(row.dataset.serviceId);
  });

  document.getElementById("selected-services-list").addEventListener("click", (event) => {
    const btn = event.target.closest("[data-remove-service]");
    if (btn) toggleService(btn.dataset.removeService);
  });

  document.getElementById("clear-services-btn").addEventListener("click", () => {
    state.selectedIds.clear();
    renderServicesTable();
    renderFormSummary();
    updatePreviewIfOpen();
    document.getElementById("fallback-box").hidden = true;
  });

  const plateInput = document.getElementById("plate");
  plateInput.addEventListener("input", () => {
    plateInput.value = plateInput.value.toUpperCase().replace(/[^A-Z0-9-]/g, "");
    updatePreviewIfOpen();
  });
  plateInput.addEventListener("blur", () => {
    plateInput.value = normalizePlate(plateInput.value);
    updatePreviewIfOpen();
  });

  document.getElementById("booking-date").addEventListener("change", (event) => {
    state.dateValue = event.target.value;
    updateDateFeedback();
    updatePreviewIfOpen();
  });

  document.getElementById("next-open-day-btn").addEventListener("click", () => {
    const picked = parseISODate(state.dateValue) || getTodayLisbon();
    const base = picked < getTodayLisbon() ? getTodayLisbon() : picked;
    state.dateValue = toISODate(findNextOpenDate(base));
    document.getElementById("booking-date").value = state.dateValue;
    updateDateFeedback();
    updatePreviewIfOpen();
  });

  document.getElementById("window-grid").addEventListener("change", (event) => {
    if (event.target.name === "deliveryWindow") {
      state.deliveryWindow = event.target.value;
      updatePreviewIfOpen();
    }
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
    previewToggle.textContent = willOpen ? "Ocultar resumo" : "Pré-visualizar resumo";
    if (willOpen) {
      document.getElementById("preview-text").textContent = buildWhatsAppMessage(collectFormPayload());
    }
  });

  const copyBtn = document.getElementById("copy-preview-btn");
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

  document.getElementById("booking-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const payload = collectFormPayload();
    if (!validateForm(payload)) return;

    const message = buildWhatsAppMessage(payload);
    const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;

    document.getElementById("preview-text").textContent = message;
    document.getElementById("fallback-wa-link").href = waUrl;
    document.getElementById("fallback-box").hidden = false;

    // Mantido desativado enquanto WEBHOOK_CONFIG.endpointUrl estiver vazio.
    await registarPedidoWebhook(payload);

    window.location.href = waUrl;
  });

  // Ocultar a barra fixa móvel quando o utilizador já está na secção do formulário
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        state.formInView = entries[0]?.isIntersecting ?? false;
        updateMobileBarVisibility();
      },
      { threshold: 0.12 }
    );
    observer.observe(document.getElementById("marcacao"));
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initLinks();
  initImageFallbacks();
  updateLiveStatus();
  initDateInput();
  renderCategoryTabs();
  renderServicesTable();
  renderFormSummary();
  bindEvents();
  setInterval(updateLiveStatus, 60000);
});