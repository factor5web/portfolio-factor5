/* ==========================================================================
   Configuração central da Lavandaria Factor 5
   Edite apenas este objeto para adaptar marca, contactos ou preços.
   Todos os valores monetários estão em cêntimos para evitar erros de arredondamento.
   ========================================================================== */
const CONFIG = {
  brandName: "Factor 5",
  whatsappNumber: "351910000000", // Número fictício demonstrativo (sem '+' nem espaços)
  phoneDisplay: "+351 910 000 000",
  phoneHref: "tel:+351910000000",
  email: "geral@exemplo-factor5.pt",
  address: "Rua do Comércio, n.º 123 — Centro da Vila (raio de recolha: 10 km)",
  pickupFeeCents: 400,
  freePickupThresholdCents: 5000,
  restauracaoItems: [
    { id: "panos", label: "Panos de cozinha", lavar: 45, secar: 15, engomar: 10 },
    { id: "toalhas", label: "Toalhas de mesa", lavar: 180, secar: 40, engomar: 90 },
    { id: "guardanapos", label: "Guardanapos de tecido", lavar: 35, secar: 10, engomar: 20 },
    { id: "aventais", label: "Aventais / Jalecas", lavar: 120, secar: 30, engomar: 70 },
    { id: "lencois", label: "Lençóis / Capas (AL)", lavar: 220, secar: 50, engomar: 120 }
  ],
  kgRatesCents: {
    lavar: 220,
    secar: 90,
    engomar: 150
  },
  largeItems: [
    { id: "edredao_solteiro", label: "Edredão solteiro", price: 1200 },
    { id: "edredao_casal", label: "Edredão casal", price: 1600 },
    { id: "cobertor", label: "Cobertor / Manta", price: 900 }
  ]
};

const SERVICE_LABELS = {
  lavar: "Lavar",
  secar: "Secar",
  engomar: "Engomar"
};

/* Estado do simulador */
const state = {
  activeTab: "restauracao",
  services: {
    lavar: true,
    secar: false,
    engomar: false
  },
  restauracaoQty: {
    panos: 40,
    toalhas: 15,
    guardanapos: 50,
    aventais: 0,
    lencois: 0
  },
  kg: 6,
  largeQty: {
    edredao_solteiro: 0,
    edredao_casal: 0,
    cobertor: 0
  },
  pickup: false
};

/* Utilitários */
function formatEUR(cents) {
  return `${(cents / 100).toFixed(2).replace(".", ",")} €`;
}

function getSelectedServices() {
  return Object.keys(state.services).filter((key) => state.services[key]);
}

function applyUrlBrandOverride() {
  const params = new URLSearchParams(window.location.search);
  const customBrand = params.get("marca");
  if (!customBrand) return;

  const clean = customBrand.trim().slice(0, 40);
  if (!clean) return;

  CONFIG.brandName = clean;
  document.title = `Lavandaria ${clean} — Simulador de Orçamento Online`;
  document.querySelectorAll(".js-brand-name").forEach((el) => {
    el.textContent = clean;
  });
}

/* Inicialização de contactos e ano */
function initBrandAndContacts() {
  document.querySelectorAll(".js-brand-name").forEach((el) => {
    el.textContent = CONFIG.brandName;
  });

  const phoneEl = document.getElementById("contact-phone");
  if (phoneEl) {
    phoneEl.textContent = CONFIG.phoneDisplay;
    phoneEl.href = CONFIG.phoneHref;
  }

  const emailEl = document.getElementById("contact-email");
  if (emailEl) {
    emailEl.textContent = CONFIG.email;
    emailEl.href = `mailto:${CONFIG.email}`;
  }

  const addressEl = document.getElementById("contact-address");
  if (addressEl) {
    addressEl.textContent = CONFIG.address;
  }

  const contactWa = document.getElementById("contact-wa");
  if (contactWa) {
    const quickText = `Olá! Gostaria de obter informações sobre os serviços da Lavandaria ${CONFIG.brandName}.`;
    contactWa.href = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(quickText)}`;
  }

  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* Renderização dos cartões do simulador */
function createStepperCard({ group, item, subtitle, qty }) {
  const card = document.createElement("div");
  card.className = "item-card";

  const meta = document.createElement("div");
  meta.className = "item-meta";

  const title = document.createElement("span");
  title.className = "item-title";
  title.textContent = item.label;

  const unit = document.createElement("span");
  unit.className = "item-unit";
  unit.dataset.unitDisplay = `${group}:${item.id}`;
  unit.textContent = subtitle;

  meta.append(title, unit);

  const stepper = document.createElement("div");
  stepper.className = "stepper";

  const decBtn = document.createElement("button");
  decBtn.type = "button";
  decBtn.className = "step-btn";
  decBtn.textContent = "−";
  decBtn.dataset.group = group;
  decBtn.dataset.id = item.id;
  decBtn.dataset.action = "dec";
  decBtn.setAttribute("aria-label", `Diminuir ${item.label}`);

  const valOut = document.createElement("output");
  valOut.className = "step-value";
  valOut.dataset.qtyDisplay = `${group}:${item.id}`;
  valOut.textContent = String(qty);

  const incBtn = document.createElement("button");
  incBtn.type = "button";
  incBtn.className = "step-btn";
  incBtn.textContent = "+";
  incBtn.dataset.group = group;
  incBtn.dataset.id = item.id;
  incBtn.dataset.action = "inc";
  incBtn.setAttribute("aria-label", `Aumentar ${item.label}`);

  stepper.append(decBtn, valOut, incBtn);
  card.append(meta, stepper);
  return card;
}

function renderSimulatorItems() {
  const restContainer = document.getElementById("restauracao-items");
  if (restContainer) {
    restContainer.replaceChildren(
      ...CONFIG.restauracaoItems.map((item) =>
        createStepperCard({
          group: "restauracao",
          item,
          subtitle: `${formatEUR(getRestauracaoUnitPrice(item))} / un.`,
          qty: state.restauracaoQty[item.id] || 0
        })
      )
    );
  }

  const largeContainer = document.getElementById("particulares-large-items");
  if (largeContainer) {
    largeContainer.replaceChildren(
      ...CONFIG.largeItems.map((item) =>
        createStepperCard({
          group: "large",
          item,
          subtitle: `${formatEUR(item.price)} / un.`,
          qty: state.largeQty[item.id] || 0
        })
      )
    );
  }
}

/* Preçário dinâmico (fonte única de verdade em CONFIG) */
function renderPriceTables() {
  const restBody = document.getElementById("pricing-restauracao-body");
  if (restBody) {
    restBody.replaceChildren(
      ...CONFIG.restauracaoItems.map((item) => {
        const tr = document.createElement("tr");
        const full = item.lavar + item.secar + item.engomar;
        const cells = [
          item.label,
          formatEUR(item.lavar),
          `+${formatEUR(item.secar)}`,
          `+${formatEUR(item.engomar)}`,
          formatEUR(full)
        ];
        cells.forEach((value, idx) => {
          const td = document.createElement("td");
          if (idx === 4) {
            const strong = document.createElement("strong");
            strong.textContent = value;
            td.append(strong);
          } else {
            td.textContent = value;
          }
          tr.append(td);
        });
        return tr;
      })
    );
  }

  const kgBody = document.getElementById("pricing-kg-body");
  if (kgBody) {
    const kgRows = [
      ["Lavar", `${formatEUR(CONFIG.kgRatesCents.lavar)} / kg`],
      ["+ Secar", `+${formatEUR(CONFIG.kgRatesCents.secar)} / kg`],
      ["+ Engomar", `+${formatEUR(CONFIG.kgRatesCents.engomar)} / kg`]
    ];
    kgBody.replaceChildren(
      ...kgRows.map(([label, val]) => {
        const tr = document.createElement("tr");
        const td1 = document.createElement("td");
        td1.textContent = label;
        const td2 = document.createElement("td");
        td2.textContent = val;
        tr.append(td1, td2);
        return tr;
      })
    );
  }

  const largeBody = document.getElementById("pricing-large-body");
  if (largeBody) {
    largeBody.replaceChildren(
      ...CONFIG.largeItems.map((item) => {
        const tr = document.createElement("tr");
        const td1 = document.createElement("td");
        td1.textContent = item.label;
        const td2 = document.createElement("td");
        td2.textContent = formatEUR(item.price);
        tr.append(td1, td2);
        return tr;
      })
    );
  }
}

/* Cálculos */
function getRestauracaoUnitPrice(item) {
  let cents = 0;
  if (state.services.lavar) cents += item.lavar;
  if (state.services.secar) cents += item.secar;
  if (state.services.engomar) cents += item.engomar;
  return cents;
}

function getKgUnitPrice() {
  let cents = 0;
  if (state.services.lavar) cents += CONFIG.kgRatesCents.lavar;
  if (state.services.secar) cents += CONFIG.kgRatesCents.secar;
  if (state.services.engomar) cents += CONFIG.kgRatesCents.engomar;
  return cents;
}

function calculateQuote() {
  const selectedServices = getSelectedServices();
  const lines = [];
  let subtotalCents = 0;
  let needsServiceWarning = false;

  if (state.activeTab === "restauracao") {
    let totalUnits = 0;
    CONFIG.restauracaoItems.forEach((item) => {
      const qty = state.restauracaoQty[item.id] || 0;
      if (qty <= 0) return;
      totalUnits += qty;
      const unitCents = getRestauracaoUnitPrice(item);
      const lineCents = qty * unitCents;
      subtotalCents += lineCents;
      lines.push({
        label: `${qty}× ${item.label}`,
        valueCents: lineCents
      });
    });

    if (totalUnits > 0 && selectedServices.length === 0) {
      needsServiceWarning = true;
    }
  } else {
    const kgRate = getKgUnitPrice();
    if (state.kg > 0) {
      if (selectedServices.length === 0) {
        needsServiceWarning = true;
      }
      const kgCents = state.kg * kgRate;
      subtotalCents += kgCents;
      lines.push({
        label: `${state.kg} kg de roupa (${formatEUR(kgRate)}/kg)`,
        valueCents: kgCents
      });
    }

    CONFIG.largeItems.forEach((item) => {
      const qty = state.largeQty[item.id] || 0;
      if (qty <= 0) return;
      const lineCents = qty * item.price;
      subtotalCents += lineCents;
      lines.push({
        label: `${qty}× ${item.label}`,
        valueCents: lineCents
      });
    });
  }

  let pickupCents = 0;
  let pickupIsFree = false;
  if (state.pickup && subtotalCents > 0) {
    if (subtotalCents >= CONFIG.freePickupThresholdCents) {
      pickupIsFree = true;
      pickupCents = 0;
    } else {
      pickupCents = CONFIG.pickupFeeCents;
    }
  }

  const totalCents = subtotalCents + pickupCents;

  return {
    selectedServices,
    lines,
    subtotalCents,
    pickupCents,
    pickupIsFree,
    totalCents,
    needsServiceWarning
  };
}

function buildWhatsAppMessage(quote) {
  const modeLabel =
    state.activeTab === "restauracao" ? "Restauração / Empresas" : "Particulares (Por Peso)";
  const servicesText =
    quote.selectedServices.length > 0
      ? quote.selectedServices.map((s) => SERVICE_LABELS[s]).join(" + ")
      : "Apenas peças grandes (serviço completo incluído)";

  const itemLines = quote.lines.map(
    (line) => `- ${line.label}: ${formatEUR(line.valueCents)}`
  );

  let pickupText = "Não (entrega na loja)";
  if (state.pickup) {
    pickupText = quote.pickupIsFree
      ? "Sim — Grátis (≥ 50,00 €)"
      : `Sim (+${formatEUR(CONFIG.pickupFeeCents)})`;
  }

  return [
    `Olá! Gostaria de pedir um orçamento na Lavandaria ${CONFIG.brandName}:`,
    "",
    `• Modalidade: ${modeLabel}`,
    `• Serviços: ${servicesText}`,
    "• Artigos:",
    ...itemLines,
    `• Recolha e entrega: ${pickupText}`,
    `• Total estimado: ${formatEUR(quote.totalCents)}`,
    "",
    "(Valor indicativo sujeito a confirmação.)"
  ].join("\n");
}

/* Atualização da interface */
function updateUI() {
  // Atualiza separadores
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    const isActive = btn.dataset.tab === state.activeTab;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });

  document.getElementById("panel-restauracao").hidden = state.activeTab !== "restauracao";
  document.getElementById("panel-particulares").hidden = state.activeTab !== "particulares";

  // Atualiza serviços
  document.querySelectorAll(".service-btn").forEach((btn) => {
    const active = Boolean(state.services[btn.dataset.service]);
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  // Atualiza valores por unidade e quantidades
  CONFIG.restauracaoItems.forEach((item) => {
    const qtyEl = document.querySelector(`[data-qty-display="restauracao:${item.id}"]`);
    if (qtyEl) qtyEl.textContent = String(state.restauracaoQty[item.id] || 0);

    const unitEl = document.querySelector(`[data-unit-display="restauracao:${item.id}"]`);
    if (unitEl) unitEl.textContent = `${formatEUR(getRestauracaoUnitPrice(item))} / un.`;
  });

  CONFIG.largeItems.forEach((item) => {
    const qtyEl = document.querySelector(`[data-qty-display="large:${item.id}"]`);
    if (qtyEl) qtyEl.textContent = String(state.largeQty[item.id] || 0);
  });

  const kgOut = document.getElementById("kg-value");
  if (kgOut) kgOut.textContent = `${state.kg} kg`;

  const quote = calculateQuote();

  // Estado da recolha
  const pickupStatus = document.getElementById("pickup-status");
  if (pickupStatus) {
    pickupStatus.classList.remove("is-free");
    if (!state.pickup) {
      pickupStatus.textContent = `Opcional: +${formatEUR(CONFIG.pickupFeeCents)} (grátis em pedidos ≥ ${formatEUR(CONFIG.freePickupThresholdCents)})`;
    } else if (quote.subtotalCents === 0) {
      pickupStatus.textContent = "Adicione artigos para calcular a recolha.";
    } else if (quote.pickupIsFree) {
      pickupStatus.textContent = `Grátis! Pedido igual ou superior a ${formatEUR(CONFIG.freePickupThresholdCents)}.`;
      pickupStatus.classList.add("is-free");
    } else {
      const remaining = CONFIG.freePickupThresholdCents - quote.subtotalCents;
      pickupStatus.textContent = `Adicionado: +${formatEUR(CONFIG.pickupFeeCents)} (faltam ${formatEUR(remaining)} para oferta)`;
    }
  }

  // Totais
  document.getElementById("summary-total").textContent = formatEUR(quote.totalCents);
  document.getElementById("mobile-total").textContent = formatEUR(quote.totalCents);

  // Detalhe do resumo
  const breakdown = document.getElementById("summary-breakdown");
  const breakdownRows = [...quote.lines];
  if (state.pickup && quote.subtotalCents > 0) {
    breakdownRows.push({
      label: "Recolha e entrega",
      valueCents: quote.pickupCents,
      isFree: quote.pickupIsFree
    });
  }

  if (breakdownRows.length === 0) {
    const emptyLi = document.createElement("li");
    emptyLi.textContent = "Nenhum artigo selecionado.";
    breakdown.replaceChildren(emptyLi);
  } else {
    breakdown.replaceChildren(
      ...breakdownRows.map((row) => {
        const li = document.createElement("li");
        const span = document.createElement("span");
        span.textContent = row.label;
        const strong = document.createElement("strong");
        strong.textContent = row.isFree ? "Grátis" : formatEUR(row.valueCents);
        li.append(span, strong);
        return li;
      })
    );
  }

  // Avisos
  const notice = document.getElementById("sim-notice");
  if (quote.needsServiceWarning) {
    notice.textContent = "Selecione pelo menos um serviço: Lavar, Secar ou Engomar.";
    notice.hidden = false;
  } else {
    notice.hidden = true;
    notice.textContent = "";
  }

  // Links do WhatsApp e pré-visualização
  const canSend = quote.totalCents > 0;
  const waBtn = document.getElementById("wa-btn");
  const mobileWaBtn = document.getElementById("mobile-wa-btn");
  const previewText = document.getElementById("preview-text");

  if (canSend) {
    const message = buildWhatsAppMessage(quote);
    const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
    [waBtn, mobileWaBtn].forEach((btn) => {
      btn.href = waUrl;
      btn.classList.remove("is-disabled");
      btn.removeAttribute("aria-disabled");
    });
    previewText.textContent = message;
  } else {
    [waBtn, mobileWaBtn].forEach((btn) => {
      btn.href = "#simulador";
      btn.classList.add("is-disabled");
      btn.setAttribute("aria-disabled", "true");
    });
    previewText.textContent = "Adicione pelo menos um artigo e um serviço para gerar a mensagem.";
  }
}

/* Atalhos */
function applyPreset(name) {
  if (name === "restaurante") {
    state.activeTab = "restauracao";
    state.services = { lavar: true, secar: true, engomar: true };
    state.restauracaoQty = { panos: 40, toalhas: 15, guardanapos: 50, aventais: 6, lencois: 0 };
  } else if (name === "al") {
    state.activeTab = "restauracao";
    state.services = { lavar: true, secar: true, engomar: false };
    state.restauracaoQty = { panos: 10, toalhas: 0, guardanapos: 0, aventais: 0, lencois: 16 };
  } else if (name === "clear") {
    if (state.activeTab === "restauracao") {
      Object.keys(state.restauracaoQty).forEach((k) => {
        state.restauracaoQty[k] = 0;
      });
    } else {
      state.kg = 0;
      Object.keys(state.largeQty).forEach((k) => {
        state.largeQty[k] = 0;
      });
    }
    state.pickup = false;
    document.getElementById("pickup-toggle").checked = false;
  }
  updateUI();
}

/* Eventos */
function bindEvents() {
  // Menu mobile
  const menuToggle = document.getElementById("menu-toggle");
  const siteNav = document.getElementById("site-nav");
  if (menuToggle && siteNav) {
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
  }

  // Separadores
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeTab = btn.dataset.tab;
      updateUI();
    });
  });

  // Serviços
  document.querySelectorAll(".service-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.service;
      state.services[key] = !state.services[key];
      updateUI();
    });
  });

  // Delegação nos botões + / − dos artigos
  document.getElementById("simulador").addEventListener("click", (event) => {
    const btn = event.target.closest("[data-group][data-id][data-action]");
    if (!btn) return;

    const { group, id, action } = btn.dataset;
    const delta = action === "inc" ? 1 : -1;

    if (group === "restauracao") {
      state.restauracaoQty[id] = Math.max(0, Math.min(999, (state.restauracaoQty[id] || 0) + delta));
    } else if (group === "large") {
      state.largeQty[id] = Math.max(0, Math.min(50, (state.largeQty[id] || 0) + delta));
    }
    updateUI();
  });

  // Quilos
  document.getElementById("kg-minus").addEventListener("click", () => {
    state.kg = Math.max(0, state.kg - 1);
    updateUI();
  });

  document.getElementById("kg-plus").addEventListener("click", () => {
    state.kg = Math.min(100, state.kg + 1);
    updateUI();
  });

  // Recolha
  document.getElementById("pickup-toggle").addEventListener("change", (event) => {
    state.pickup = event.target.checked;
    updateUI();
  });

  // Atalhos
  document.getElementById("preset-restaurante").addEventListener("click", () => applyPreset("restaurante"));
  document.getElementById("preset-al").addEventListener("click", () => applyPreset("al"));
  document.getElementById("preset-clear").addEventListener("click", () => applyPreset("clear"));

  // Botão B2B
  document.getElementById("btn-b2b-simulate").addEventListener("click", () => {
    applyPreset("restaurante");
    document.getElementById("simulador").scrollIntoView({ behavior: "smooth" });
  });

  // Pré-visualizar mensagem
  const previewToggle = document.getElementById("preview-toggle");
  const previewBox = document.getElementById("preview-box");
  previewToggle.addEventListener("click", () => {
    const isHidden = previewBox.hidden;
    previewBox.hidden = !isHidden;
    previewToggle.setAttribute("aria-expanded", String(isHidden));
    previewToggle.textContent = isHidden ? "Ocultar mensagem" : "Pré-visualizar mensagem";
  });

  // Copiar mensagem
  const copyBtn = document.getElementById("copy-btn");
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
    copyBtn.textContent = "Mensagem copiada!";
    setTimeout(() => {
      copyBtn.textContent = "Copiar mensagem";
    }, 1800);
  });

  // Protege cliques quando o orçamento está a 0,00 €
  ["wa-btn", "mobile-wa-btn"].forEach((id) => {
    document.getElementById(id).addEventListener("click", (event) => {
      if (calculateQuote().totalCents === 0) {
        event.preventDefault();
        const notice = document.getElementById("sim-notice");
        notice.textContent = "Adicione pelo menos um artigo (e serviço) para pedir orçamento.";
        notice.hidden = false;
        document.getElementById("simulador").scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

/* Arranque */
document.addEventListener("DOMContentLoaded", () => {
  applyUrlBrandOverride();
  initBrandAndContacts();
  renderSimulatorItems();
  renderPriceTables();
  bindEvents();
  updateUI();
});
