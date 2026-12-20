/* ==========================================================================
   Configuração central — Auto Correia
   Preços indicativos em cêntimos (null = sob orçamento).
   ========================================================================== */
const CONFIG = {
  brandName: "Auto Correia",
  whatsappNumber: "351910000000", // Número fictício demonstrativo (sem '+' nem espaços)
  phoneDisplay: "+351 910 000 000",
  phoneHref: "tel:+351910000000",
  email: "oficina@exemplo-factor5.pt",
  addressFull: "Rua da Indústria, n.º 14 — Zona Industrial, 2000-000 Centro, Portugal",
  addressShort: "Rua da Indústria, n.º 14 — Zona Industrial, Centro",
  // Endpoint opcional para futura integração com Google Sheets Apps Script / Webhook
  webhookUrl: "",
  // Domingo encerrado (0 = domingo, 6 = sábado com horário reduzido)
  closedDays: [0],
  saturdayDay: 6,
  // Horários em minutos desde a meia-noite (fuso Europe/Lisbon)
  schedule: {
    weekday: [
      { start: 8 * 60 + 30, end: 13 * 60 },
      { start: 14 * 60, end: 18 * 60 + 30 }
    ],
    saturday: [
      { start: 8 * 60 + 30, end: 12 * 60 + 30 }
    ]
  },
  deliveryWindows: [
    { value: "08h30–09h30", saturdayAvailable: true },
    { value: "09h30–10h30", saturdayAvailable: true },
    { value: "14h00–14h30", saturdayAvailable: false },
    { value: "15h00–16h00", saturdayAvailable: false }
  ],
  categories: [
    { id: "revisoes", label: "Revisões e Óleo" },
    { id: "pneus", label: "Pneus e Alinhamento" },
    { id: "travoes", label: "Travões e Suspensão" },
    { id: "diagnostico", label: "Diagnóstico e Pré-IPO" },
    { id: "ac", label: "Ar Condicionado e Eletricidade" }
  ],
  services: [
    // Revisões e Óleo
    {
      id: "oleo-filtro",
      category: "revisoes",
      name: "Mudança de óleo e filtro",
      description: "Óleo segundo norma do fabricante, substituição do filtro e reposição de níveis.",
      eta: "45 min",
      priceFromCents: 6500
    },
    {
      id: "revisao-periodica",
      category: "revisoes",
      name: "Revisão periódica completa",
      description: "Óleo, filtros de óleo, ar, habitáculo e combustível (quando aplicável) e inspeção de 30 pontos.",
      eta: "2h",
      priceFromCents: 13500
    },
    {
      id: "kit-distribuicao",
      category: "revisoes",
      name: "Kit de distribuição e bomba de água",
      description: "Substituição de correia ou corrente, tensores, bomba de água e líquido de refrigeração.",
      eta: "1 dia útil",
      priceFromCents: null
    },
    // Pneus e Alinhamento
    {
      id: "montagem-calibragem",
      category: "pneus",
      name: "Montagem e calibragem de rodas (par)",
      description: "Montagem de dois pneus, válvulas novas e calibragem eletrónica (valor sem pneus).",
      eta: "45 min",
      priceFromCents: 2400
    },
    {
      id: "alinhamento-direcao",
      category: "pneus",
      name: "Alinhamento de direção",
      description: "Verificação e ajuste de geometria dos eixos dianteiro e traseiro.",
      eta: "45 min",
      priceFromCents: 3500
    },
    {
      id: "reparacao-furo",
      category: "pneus",
      name: "Reparação de furo",
      description: "Desmontagem do pneu, reparação interior e calibragem da roda.",
      eta: "30 min",
      priceFromCents: 1500
    },
    // Travões e Suspensão
    {
      id: "pastilhas-dianteiras",
      category: "travoes",
      name: "Pastilhas de travão dianteiras",
      description: "Substituição do jogo dianteiro, limpeza de guias e inspeção visual dos discos.",
      eta: "1h30",
      priceFromCents: 7000
    },
    {
      id: "discos-pastilhas",
      category: "travoes",
      name: "Discos e pastilhas (por eixo)",
      description: "Substituição de discos e pastilhas no eixo dianteiro ou traseiro com teste de travagem.",
      eta: "2h",
      priceFromCents: 16500
    },
    {
      id: "suspensao-embraiagem",
      category: "travoes",
      name: "Suspensão, folgas ou embraiagem",
      description: "Verificação de amortecedores, braços, rótulas ou conjunto de embraiagem.",
      eta: "1 dia útil",
      priceFromCents: null
    },
    // Diagnóstico e Pré-IPO
    {
      id: "pre-ipo",
      category: "diagnostico",
      name: "Verificação pré-IPO",
      description: "Luzes, travagem, pneus, folgas, limpa-para-brisas e emissão de gases antes da IPO.",
      eta: "45 min",
      priceFromCents: 3000
    },
    {
      id: "diagnostico-eletronico",
      category: "diagnostico",
      name: "Diagnóstico eletrónico de avarias",
      description: "Leitura e interpretação de códigos de erro da centralina e luzes avisadoras.",
      eta: "45 min",
      priceFromCents: 3500
    },
    {
      id: "teste-bateria-carga",
      category: "diagnostico",
      name: "Teste de bateria e alternador",
      description: "Medição de capacidade de arranque, carga do alternador e consumos em repouso.",
      eta: "30 min",
      priceFromCents: 1500
    },
    // Ar Condicionado e Eletricidade
    {
      id: "carregamento-ac",
      category: "ac",
      name: "Carregamento de ar condicionado",
      description: "Extração, vácuo, teste de estanquidade e carga de gás R134a (R1234yf sob consulta).",
      eta: "1h",
      priceFromCents: 5500
    },
    {
      id: "substituicao-bateria",
      category: "ac",
      name: "Substituição de bateria",
      description: "Montagem de bateria adequada à viatura e registo eletrónico quando aplicável.",
      eta: "30 min",
      priceFromCents: 8500
    },
    {
      id: "iluminacao-eletrica",
      category: "ac",
      name: "Iluminação e falhas elétricas",
      description: "Substituição de lâmpadas, focagem de faróis, fusíveis, sensores e fechos.",
      eta: "meio dia",
      priceFromCents: null
    }
  ]
};

const state = {
  activeCategory: "all",
  selectedIds: new Set(),
  dateValue: "",
  deliveryWindow: "08h30–09h30",
  reminder: true
};

/* Utilitários */
function formatEUR(cents) {
  return `${(cents / 100).toFixed(2).replace(".", ",")} €`;
}

function formatServicePrice(service) {
  return service.priceFromCents === null
    ? "sob orçamento"
    : `desde ${formatEUR(service.priceFromCents)}`;
}

function getServiceById(id) {
  return CONFIG.services.find((s) => s.id === id);
}

function toISODate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function parseISODate(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const [y, m, d] = iso.split("-").map(Number);
  const parsed = new Date(y, m - 1, d);
  if (
    parsed.getFullYear() !== y ||
    parsed.getMonth() !== m - 1 ||
    parsed.getDate() !== d
  ) {
    return null;
  }
  return parsed;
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

function getTodayLisbon() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Lisbon",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());
  const map = {};
  parts.forEach((p) => {
    map[p.type] = p.value;
  });
  return parseISODate(`${map.year}-${map.month}-${map.day}`);
}

function findNextOpenDate(fromDate) {
  const cursor = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate());
  for (let i = 0; i < 14; i += 1) {
    if (!CONFIG.closedDays.includes(cursor.getDay())) {
      return cursor;
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return cursor;
}

function formatPlateInput(raw) {
  const clean = raw.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
  const parts = clean.match(/.{1,2}/g) || [];
  return parts.join("-");
}

function isValidPortuguesePlate(plate) {
  return (
    /^[A-Z]{2}-\d{2}-\d{2}$/.test(plate) ||
    /^\d{2}-\d{2}-[A-Z]{2}$/.test(plate) ||
    /^\d{2}-[A-Z]{2}-\d{2}$/.test(plate) ||
    /^[A-Z]{2}-\d{2}-[A-Z]{2}$/.test(plate)
  );
}

/* Personalização opcional via URL (?marca=...) */
function applyUrlBrandOverride() {
  const params = new URLSearchParams(window.location.search);
  const custom = params.get("marca");
  if (!custom) return;
  const clean = custom.trim().slice(0, 40);
  if (!clean) return;
  CONFIG.brandName = clean;
  document.title = `${clean} — Oficina Automóvel`;
}

function initContactsAndLinks() {
  document.querySelectorAll(".js-brand-name").forEach((el) => {
    el.textContent = CONFIG.brandName;
  });

  const heroAddr = document.getElementById("hero-address");
  if (heroAddr) heroAddr.textContent = CONFIG.addressShort;

  const footerAddr = document.getElementById("footer-address");
  if (footerAddr) footerAddr.textContent = CONFIG.addressFull;

  ["hero-phone", "footer-phone"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.textContent = CONFIG.phoneDisplay;
      el.href = CONFIG.phoneHref;
    }
  });

  const emailEl = document.getElementById("footer-email");
  if (emailEl) emailEl.textContent = CONFIG.email;
  }