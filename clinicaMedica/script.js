/* Clínica da Praça — Tabela colorida, corpo clínico com dias ativos, progresso, validação e WhatsApp */
const CLINIC = {
  name: "Clínica da Praça",
  whatsappNumber: "351910000000",
  noPreferenceLabel: "Sem preferência / 1.ª disponibilidade",
  closedWeekdays: [0], // 0 = domingo
  fixedHolidays: {
    "01-01": "Dia de Ano Novo",
    "04-25": "Dia da Liberdade",
    "05-01": "Dia do Trabalhador",
    "06-10": "Dia de Portugal, de Camões e das Comunidades Portuguesas",
    "08-15": "Assunção de Nossa Senhora",
    "10-05": "Implantação da República",
    "11-01": "Dia de Todos os Santos",
    "12-01": "Restauração da Independência",
    "12-08": "Imaculada Conceição",
    "12-25": "Natal"
  },
  extraClosedDates: {
    "2026-12-24": "Encerramento na véspera de Natal (exemplo)",
    "2026-12-31": "Encerramento na véspera de Ano Novo (exemplo)",
    "2027-07-04": "Feriado Municipal de Coimbra — exemplo"
  },
  services: [
    {
      id: "mgf",
      specialty: "Medicina Geral e Familiar",
      label: "Medicina Geral e Familiar",
      description: "Avaliação clínica geral, acompanhamento de doenças crónicas, análises clínicas e renovação de receita.",
      duration: "30 min",
      priceCents: 5500
    },
    {
      id: "pediatria",
      specialty: "Pediatria",
      label: "Pediatria",
      description: "Vigilância de saúde infantil e juvenil, avaliação do desenvolvimento e acompanhamento de episódios agudos.",
      duration: "30 min",
      priceCents: 7500
    },
    {
      id: "cardiologia",
      specialty: "Cardiologia",
      label: "Cardiologia",
      description: "Avaliação cardiovascular, controlo da tensão arterial, prevenção e revisão de exames cardíacos.",
      duration: "30 min",
      priceCents: 8500
    },
    {
      id: "ortopedia",
      specialty: "Ortopedia",
      label: "Ortopedia",
      description: "Avaliação e acompanhamento de queixas articulares, musculares, coluna vertebral e recuperação pós-operatória.",
      duration: "30 min",
      priceCents: 8000
    },
    {
      id: "ginecologia",
      specialty: "Ginecologia",
      label: "Ginecologia",
      description: "Consulta ginecológica de rotina, rastreios preventivos, planeamento familiar e acompanhamento da menopausa.",
      duration: "30 min",
      priceCents: 8000
    },
    {
      id: "orl",
      specialty: "Otorrinolaringologia",
      label: "Otorrinolaringologia",
      description: "Observação clínica de ouvido, nariz e garganta, avaliação de alterações auditivas e respiração nasal.",
      duration: "25 min",
      priceCents: 7500
    },
    {
      id: "psicologia",
      specialty: "Psicologia",
      label: "Psicologia",
      description: "Consultas individuais de avaliação e acompanhamento psicológico para adultos e adolescentes.",
      duration: "50 min",
      priceCents: 5000
    },
    {
      id: "nutricao",
      specialty: "Nutrição",
      label: "Nutrição",
      description: "Avaliação alimentar e elaboração de plano nutricional ajustado a necessidades clínicas ou metabólicas.",
      duration: "45 min",
      priceCents: 4500
    },
    {
      id: "enf-penso",
      specialty: "Enfermagem",
      label: "Enfermagem — Penso simples e remoção de pontos",
      description: "Cuidados de feridas simples, substituição de penso e remoção de suturas mediante indicação médica.",
      duration: "20 min",
      priceCents: 1800
    },
    {
      id: "enf-injetavel",
      specialty: "Enfermagem",
      label: "Enfermagem — Injetável e sinais vitais",
      description: "Administração de medicação injetável com prescrição válida e medição de tensão arterial ou glicemia.",
      duration: "15 min",
      priceCents: 1200
    }
  ],
  doctors: [
    {
      name: "Dr. Rui Almeida",
      specialty: "Medicina Geral e Familiar",
      days: "Segunda, terça e quinta",
      weekdays: [1, 2, 4],
      license: "OM 00001 — exemplo demonstrativo"
    },
    {
      name: "Dra. Catarina Lopes",
      specialty: "Medicina Geral e Familiar",
      days: "Quarta e sexta",
      weekdays: [3, 5],
      license: "OM 00002 — exemplo demonstrativo"
    },
    {
      name: "Dra. Marta Ferreira",
      specialty: "Pediatria",
      days: "Segunda e quarta",
      weekdays: [1, 3],
      license: "OM 00003 — exemplo demonstrativo"
    },
    {
      name: "Dr. Vasco Nogueira",
      specialty: "Cardiologia",
      days: "Terça e sexta",
      weekdays: [2, 5],
      license: "OM 00004 — exemplo demonstrativo"
    },
    {
      name: "Dra. Ana Raquel Matos",
      specialty: "Ginecologia",
      days: "Quinta-feira",
      weekdays: [4],
      license: "OM 00005 — exemplo demonstrativo"
    },
    {
      name: "Dra. Joana Ribeiro",
      specialty: "Psicologia",
      days: "Segunda, quarta e quinta",
      weekdays: [1, 3, 4],
      license: "OPP 00006 — exemplo demonstrativo"
    }
  ]
};

const SPECIALTY_META = {
  "Medicina Geral e Familiar": {
    tone: "ic-pine",
    icon: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></svg>`
  },
  "Pediatria": {
    tone: "ic-brass",
    icon: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>`
  },
  "Cardiologia": {
    tone: "ic-copper",
    icon: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19.5 12.57 12 20l-7.5-7.43A5 5 0 1 1 12 6a5 5 0 1 1 7.5 6.57Z"/><path d="M7.5 12h2l1.2-2.2 2.1 4.4 1.3-2.2h2.4"/></svg>`
  },
  "Ortopedia": {
    tone: "ic-teal",
    icon: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z"/></svg>`
  },
  "Ginecologia": {
    tone: "ic-plum",
    icon: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="9" r="5.5"/><path d="M12 14.5V22"/><path d="M9 18.5h6"/></svg>`
  },
  "Otorrinolaringologia": {
    tone: "ic-teal",
    icon: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12h2l2.5-6 4 12 3.5-8 2 4 2.5-2H22"/></svg>`
  },
  "Psicologia": {
    tone: "ic-plum",
    icon: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M12 7.5a2 2 0 0 0-3.2 1.6c0 1.4 1.6 2.6 3.2 3.9 1.6-1.3 3.2-2.5 3.2-3.9A2 2 0 0 0 12 7.5Z"/></svg>`
  },
  "Nutrição": {
    tone: "ic-olive",
    icon: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`
  },
  "Enfermagem": {
    tone: "ic-pine",
    icon: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/></svg>`
  }
};

const CLOCK_ICON_SVG = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`;
const ARROW_ICON_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`;
const DOCTOR_THEMES = ["banner-pine", "banner-copper", "banner-teal", "banner-brass"];
const WEEKDAYS_SHORT = [
  { day: 1, label: "S", title: "Segunda-feira" },
  { day: 2, label: "T", title: "Terça-feira" },
  { day: 3, label: "Q", title: "Quarta-feira" },
  { day: 4, label: "Q", title: "Quinta-feira" },
  { day: 5, label: "S", title: "Sexta-feira" }
];

function obterIniciais(nomeCompleto) {
  const partes = nomeCompleto
    .replace(/^(Dr\.|Dra\.|Enf\.|Prof\.)\s*/i, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (partes.length === 0) return "CP";
  if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase();
  return `${partes[0][0]}${partes[partes.length - 1][0]}`.toUpperCase();
}

const SHEETS_INTEGRATION = {
  enabled: false,
  endpointUrl: ""
};

function enviarRegistoSheets(payload) {
  if (!SHEETS_INTEGRATION.enabled || !SHEETS_INTEGRATION.endpointUrl) return;
  try {
    fetch(SHEETS_INTEGRATION.endpointUrl, {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    }).catch(() => {});
  } catch {
    /* Mantém a abertura imediata do WhatsApp mesmo em falha de rede */
  }
}

const state = {
  filtroEspecialidade: "todas",
  servicoSelecionadoId: "",
  data: ""
};

const formatarEuros = (centimos) => `${(centimos / 100).toFixed(2).replace(".", ",")} €`;
const obterServico = (id) => CLINIC.services.find((s) => s.id === id);
const obterEspecialidadesUnicas = () => [...new Set(CLINIC.services.map((s) => s.specialty))];
const capitalizar = (txt) => (txt ? txt.charAt(0).toUpperCase() + txt.slice(1) : "");

function paraISODate(data) {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const dia = String(data.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

function lerISODate(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const [a, m, d] = iso.split("-").map(Number);
  const dt = new Date(a, m - 1, d);
  return dt.getFullYear() === a && dt.getMonth() === m - 1 && dt.getDate() === d ? dt : null;
}

function obterHojeLisboa() {
  const partes = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Lisbon",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());
  const mapa = Object.fromEntries(partes.map((p) => [p.type, p.value]));
  return lerISODate(`${mapa.year}-${mapa.month}-${mapa.day}`);
}

function calcularDomingoPascoa(ano) {
  const a = ano % 19;
  const b = Math.floor(ano / 100);
  const c = ano % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mes = Math.floor((h + l - 7 * m + 114) / 31);
  const dia = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(ano, mes - 1, dia);
}

function obterFeriadosMoveis(ano) {
  const pascoa = calcularDomingoPascoa(ano);
  const sextaSanta = new Date(pascoa.getFullYear(), pascoa.getMonth(), pascoa.getDate() - 2);
  const corpoDeus = new Date(pascoa.getFullYear(), pascoa.getMonth(), pascoa.getDate() + 60);
  return {
    [paraISODate(sextaSanta)]: "Sexta-Feira Santa",
    [paraISODate(pascoa)]: "Domingo de Páscoa",
    [paraISODate(corpoDeus)]: "Corpo de Deus"
  };
}

function obterMotivoEncerramento(iso) {
  const data = lerISODate(iso);
  if (!data) return "Indique uma data válida.";
  if (data < obterHojeLisboa()) return "Escolha uma data igual ou posterior ao dia de hoje.";
  if (CLINIC.closedWeekdays.includes(data.getDay())) {
    return "A clínica encontra-se encerrada aos domingos. Escolha outra data.";
  }
  const mmdd = iso.slice(5);
  if (CLINIC.fixedHolidays[mmdd]) return `Encerrado por feriado nacional (${CLINIC.fixedHolidays[mmdd]}).`;
  const moveis = obterFeriadosMoveis(data.getFullYear());
  if (moveis[iso]) return `Encerrado por feriado nacional (${moveis[iso]}).`;
  if (CLINIC.extraClosedDates[iso]) return `${CLINIC.extraClosedDates[iso]}.`;
  return "";
}

function encontrarProximoDiaAberto(dataBase) {
  const cursor = new Date(dataBase.getFullYear(), dataBase.getMonth(), dataBase.getDate());
  for (let i = 0; i < 45; i += 1) {
    const iso = paraISODate(cursor);
    if (!obterMotivoEncerramento(iso)) return iso;
    cursor.setDate(cursor.getDate() + 1);
  }
  return paraISODate(dataBase);
}

function formatarDataPt(iso) {
  const data = lerISODate(iso);
  if (!data) return "";
  return capitalizar(
    new Intl.DateTimeFormat("pt-PT", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(data)
  );
}

/* Troca automática para a ilustração editorial caso rececao.jpg / consultorio.jpg ainda não existam */
function ligarFallbackImagens() {
  document.querySelectorAll(".photo-slot").forEach((figure) => {
    const img = figure.querySelector("img");
    if (!img) return;
    const ativarIlustracao = () => figure.classList.add("is-placeholder");
    img.addEventListener("error", ativarIlustracao, { once: true });
    if (img.complete && img.naturalWidth === 0) ativarIlustracao();
  });
}

function iniciarLigacoesDiretas() {
  const msgGeral = `Olá. Gostaria de obter uma informação junto da secretaria da ${CLINIC.name}.`;
  const urlGeral = `https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(msgGeral)}`;
  document.getElementById("top-wa-link").href = urlGeral;
  document.getElementById("footer-wa-link").href = urlGeral;
  document.getElementById("dock-wa-link").href = urlGeral;

  const msgAlterar = [
    `Olá. Preciso de desmarcar ou remarcar uma consulta na ${CLINIC.name}.`,
    "",
    "Nome do utente: ",
    "Especialidade: ",
    "Data e hora marcadas: ",
    "Pedido: desmarcar / remarcar para "
  ].join("\n");
  document.getElementById("link-remarcar").href =
    `https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(msgAlterar)}`;
}

function iniciarControlosEspecialidade() {
  const filtro = document.getElementById("filtro-especialidade");
  const chipsContainer = document.getElementById("filtro-chips");
  const especialidades = obterEspecialidadesUnicas();

  especialidades.forEach((esp) => {
    const opt = document.createElement("option");
    opt.value = esp;
    opt.textContent = esp;
    filtro.append(opt);
  });

  const opcoesChips = [{ valor: "todas", rotulo: "Todas" }].concat(
    especialidades.map((esp) => ({ valor: esp, rotulo: esp }))
  );

  chipsContainer.replaceChildren(
    ...opcoesChips.map(({ valor, rotulo }) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip-btn";
      btn.dataset.filterValue = valor;
      btn.textContent = rotulo;
      const ativo = valor === state.filtroEspecialidade;
      btn.classList.toggle("is-active", ativo);
      btn.setAttribute("aria-pressed", String(ativo));
      return btn;
    })
  );

  const selectMarcacao = document.getElementById("campo-especialidade");
  CLINIC.services.forEach((s) => {
    const opt = document.createElement("option");
    opt.value = s.id;
    opt.textContent = `${s.label} (${formatarEuros(s.priceCents)} · ${s.duration})`;
    selectMarcacao.append(opt);
  });
}

function aplicarFiltro(valor) {
  state.filtroEspecialidade = valor;
  document.getElementById("filtro-especialidade").value = valor;
  document.querySelectorAll("#filtro-chips .chip-btn").forEach((btn) => {
    const ativo = btn.dataset.filterValue === valor;
    btn.classList.toggle("is-active", ativo);
    btn.setAttribute("aria-pressed", String(ativo));
  });
  renderizarTabela();
  renderizarCorpoClinico();
}

function renderizarTabela() {
  const tbody = document.getElementById("tabela-especialidades");
  const lista = state.filtroEspecialidade === "todas"
    ? CLINIC.services
    : CLINIC.services.filter((s) => s.specialty === state.filtroEspecialidade);

  document.getElementById("contagem-resultados").textContent = lista.length === 1
    ? "1 consulta ou ato"
    : `${lista.length} consultas ou atos`;

  tbody.replaceChildren(
    ...lista.map((servico) => {
      const tr = document.createElement("tr");
      tr.dataset.serviceId = servico.id;
      const selecionado = state.servicoSelecionadoId === servico.id;
      tr.classList.toggle("is-selected", selecionado);

      const meta = SPECIALTY_META[servico.specialty] || SPECIALTY_META["Enfermagem"];

      const tdAto = document.createElement("td");
      tdAto.className = "col-ato";
      const wrap = document.createElement("div");
      wrap.className = "ato-wrap";

      const iconeBox = document.createElement("span");
      iconeBox.className = `specialty-icon ${meta.tone}`;
      iconeBox.innerHTML = meta.icon;

      const textoBox = document.createElement("div");
      const nome = document.createElement("span");
      nome.className = "ato-nome";
      nome.textContent = servico.label;
      const desc = document.createElement("span");
      desc.className = "ato-desc";
      desc.textContent = servico.description;
      textoBox.append(nome, desc);
      wrap.append(iconeBox, textoBox);
      tdAto.append(wrap);

      const tdDuracao = document.createElement("td");
      tdDuracao.className = "col-duracao num";
      const pillDuracao = document.createElement("span");
      pillDuracao.className = "duration-pill";
      pillDuracao.innerHTML = `${CLOCK_ICON_SVG}<span>${servico.duration}</span>`;
      tdDuracao.append(pillDuracao);

      const tdValor = document.createElement("td");
      tdValor.className = "col-valor num";
      const preco = document.createElement("span");
      preco.className = "price-amount";
      preco.textContent = formatarEuros(servico.priceCents);
      const iva = document.createElement("span");
      iva.className = "iva-note";
      iva.textContent = "Isento de IVA";
      tdValor.append(preco, iva);

      const tdAcao = document.createElement("td");
      tdAcao.className = "col-acao";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-row";
      btn.setAttribute("aria-pressed", String(selecionado));
      btn.textContent = selecionado ? "Selecionado" : "Selecionar";
      tdAcao.append(btn);

      tr.append(tdAto, tdDuracao, tdValor, tdAcao);
      return tr;
    })
  );
}

function renderizarCorpoClinico() {
  const listaEl = document.getElementById("lista-medicos");
  const vazioEl = document.getElementById("medicos-vazio");

  const filtrados = state.filtroEspecialidade === "todas"
    ? CLINIC.doctors
    : CLINIC.doctors.filter((d) => d.specialty === state.filtroEspecialidade);

  if (filtrados.length === 0) {
    listaEl.replaceChildren();
    vazioEl.hidden = false;
    return;
  }

  vazioEl.hidden = true;
  listaEl.replaceChildren(
    ...filtrados.map((medico, idx) => {
      const theme = DOCTOR_THEMES[idx % DOCTOR_THEMES.length];

      const li = document.createElement("li");
      li.className = "doctor-card";

      const banner = document.createElement("div");
      banner.className = `doctor-banner ${theme}`;
      banner.setAttribute("aria-hidden", "true");

      const body = document.createElement("div");
      body.className = "doctor-body";

      const top = document.createElement("div");
      top.className = "doctor-top";

      const avatar = document.createElement("span");
      avatar.className = `doctor-avatar ${theme}`;
      avatar.setAttribute("aria-hidden", "true");
      avatar.textContent = obterIniciais(medico.name);

      const identidade = document.createElement("div");
      identidade.className = "doctor-identity";
      const nome = document.createElement("p");
      nome.className = "doctor-name";
      nome.textContent = medico.name;
      const cedula = document.createElement("p");
      cedula.className = "doctor-license num";
      cedula.textContent = medico.license;
      identidade.append(nome, cedula);
      top.append(avatar, identidade);

      const espPill = document.createElement("span");
      espPill.className = "doctor-specialty-pill";
      espPill.textContent = medico.specialty;

      const daysBlock = document.createElement("div");
      daysBlock.className = "doctor-days-block";
      const pillsRow = document.createElement("div");
      pillsRow.className = "weekday-pills";
      pillsRow.setAttribute("aria-hidden", "true");
      WEEKDAYS_SHORT.forEach(({ day, label, title }) => {
        const pill = document.createElement("span");
        pill.className = `day-pill${medico.weekdays.includes(day) ? " is-on" : ""}`;
        pill.title = title;
        pill.textContent = label;
        pillsRow.append(pill);
      });
      const daysText = document.createElement("p");
      daysText.className = "doctor-schedule-text";
      daysText.textContent = `Em escala: ${medico.days}`;
      daysBlock.append(pillsRow, daysText);

      const ctaWrap = document.createElement("div");
      ctaWrap.className = "doctor-cta-wrap";
      const servicoAssociado = CLINIC.services.find((s) => s.specialty === medico.specialty);
      if (servicoAssociado) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn-team";
        btn.dataset.serviceId = servicoAssociado.id;
        btn.dataset.doctorValue = `${medico.name} (${medico.license})`;
        btn.innerHTML = `<span>Pedir consulta</span>${ARROW_ICON_SVG}`;
        btn.setAttribute("aria-label", `Pedir consulta de ${medico.specialty} com ${medico.name}`);
        ctaWrap.append(btn);
      }

      body.append(top, espPill, daysBlock, ctaWrap);
      li.append(banner, body);
      return li;
    })
  );
}

function atualizarProfissionaisPorEspecialidade(serviceId, doctorValueForcado = "") {
  const selectProf = document.getElementById("campo-profissional");
  const dica = document.getElementById("dica-profissional");
  const valorAnterior = doctorValueForcado || selectProf.value;

  const servico = obterServico(serviceId);
  const disponiveis = servico
    ? CLINIC.doctors.filter((d) => d.specialty === servico.specialty)
    : [];

  const opcaoSemPref = document.createElement("option");
  opcaoSemPref.value = CLINIC.noPreferenceLabel;
  opcaoSemPref.textContent = CLINIC.noPreferenceLabel;
  const opcoes = [opcaoSemPref];

  disponiveis.forEach((doc) => {
    const opt = document.createElement("option");
    opt.value = `${doc.name} (${doc.license})`;
    opt.textContent = `${doc.name} — ${doc.days}`;
    opcoes.push(opt);
  });

  selectProf.replaceChildren(...opcoes);

  if (disponiveis.some((d) => `${d.name} (${d.license})` === valorAnterior)) {
    selectProf.value = valorAnterior;
  } else {
    selectProf.value = CLINIC.noPreferenceLabel;
  }

  if (!servico) dica.textContent = "Lista atualizada consoante a especialidade escolhida.";
  else if (disponiveis.length === 0) dica.textContent = "A escala desta especialidade é confirmada diretamente pela secretaria.";
  else dica.textContent = disponiveis.length === 1
    ? "1 profissional na escala habitual de exemplo."
    : `${disponiveis.length} profissionais na escala habitual de exemplo.`;
}

function atualizarTeleconsultaPorEspecialidade() {
  const servico = obterServico(state.servicoSelecionadoId);
  const eEnfermagem = Boolean(servico && servico.specialty === "Enfermagem");
  const radioTele = document.getElementById("tipo-teleconsulta");
  const textoTele = document.getElementById("texto-teleconsulta");
  const aviso = document.getElementById("aviso-teleconsulta");

  radioTele.disabled = eEnfermagem;
  textoTele.textContent = eEnfermagem ? "Teleconsulta (indisponível)" : "Teleconsulta";
  aviso.hidden = !eEnfermagem;
  if (eEnfermagem && radioTele.checked) document.getElementById("tipo-primeira").checked = true;
}

function atualizarBannerSelecao() {
  const banner = document.getElementById("resumo-selecao");
  const servico = obterServico(state.servicoSelecionadoId);
  if (!servico) { banner.hidden = true; return; }
  document.getElementById("resumo-selecao-nome").textContent = servico.label;
  document.getElementById("resumo-selecao-detalhe").textContent =
    `${servico.duration} · ${formatarEuros(servico.priceCents)} (isento de IVA)`;
  banner.hidden = false;
}

function atualizarProgresso() {
  const passoEspecialidade = Boolean(state.servicoSelecionadoId && obterServico(state.servicoSelecionadoId));
  const passoData = Boolean(state.data && !obterMotivoEncerramento(state.data));
  const nome = document.getElementById("campo-nome").value.trim();
  const tel = document.getElementById("campo-telemovel").value.trim();
  const passoUtente = nome.length >= 2 && telemovelPortuguesValido(tel);

  const feitos = [passoEspecialidade, passoData, passoUtente].filter(Boolean).length;
  const percentagem = Math.round((feitos / 3) * 100);
  document.getElementById("progress-bar-fill").style.width = `${percentagem}%`;
  document.getElementById("progress-label").textContent = feitos === 3
    ? "Pronto para enviar (3/3)"
    : `${feitos} de 3 passos essenciais`;
}

function atualizarResumoLive() {
  const servico = obterServico(state.servicoSelecionadoId);
  const profissional = document.getElementById("campo-profissional").value || CLINIC.noPreferenceLabel;
  const profCurto = profissional.includes(" (") ? profissional.split(" (")[0] : profissional;
  const tipo = obterValorRadio("tipoConsulta");
  const regime = obterValorRadio("regime");
  const seguradora = document.getElementById("campo-seguradora").value.trim();
  const periodo = obterValorRadio("periodo");
  const nome = document.getElementById("campo-nome").value.trim();
  const lembrete = document.getElementById("campo-lembrete").checked;

  document.getElementById("sum-especialidade").textContent = servico ? servico.label : "Por selecionar";
  document.getElementById("sum-detalhe").textContent = servico
    ? `${servico.duration} · ${formatarEuros(servico.priceCents)} (isento de IVA)`
    : "Escolha uma especialidade ou ato na tabela ou no formulário.";
  document.getElementById("sum-profissional").textContent = profCurto;
  document.getElementById("sum-tipo").textContent = tipo || "—";
  document.getElementById("sum-regime").textContent =
    regime === "Seguro / Subsistema de saúde" && seguradora ? `${regime} (${seguradora})` : regime;
  document.getElementById("sum-data").textContent = state.data ? formatarDataPt(state.data) : "—";
  document.getElementById("sum-periodo").textContent = periodo || "—";
  document.getElementById("sum-utente").textContent = nome || "Por preencher";
  document.getElementById("sum-lembrete").textContent = lembrete ? "Sim" : "Não";

  atualizarProgresso();

  const painel = document.getElementById("painel-previsualizacao");
  if (!painel.hidden) {
    document.getElementById("texto-previsualizacao").textContent = construirMensagemWhatsApp();
  }
}

function selecionarServicoParaMarcacao(serviceId, fazerScroll, doctorValueForcado = "") {
  state.servicoSelecionadoId = serviceId;
  document.getElementById("campo-especialidade").value = serviceId;
  limparErro("campo-especialidade", "erro-especialidade");
  atualizarProfissionaisPorEspecialidade(serviceId, doctorValueForcado);
  atualizarTeleconsultaPorEspecialidade();
  atualizarBannerSelecao();
  renderizarTabela();
  atualizarResumoLive();

  if (fazerScroll) {
    document.getElementById("marcacao").scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => {
      const destino = doctorValueForcado
        ? document.getElementById("campo-data")
        : document.getElementById("campo-profissional");
      destino.focus({ preventScroll: true });
    }, 320);
  }
}

function ajustarPeriodoParaData(iso) {
  const data = lerISODate(iso);
  const eSabado = Boolean(data && data.getDay() === 6);
  const radioManha = document.getElementById("periodo-manha");
  const textoManha = document.getElementById("texto-manha");
  const radioTarde = document.getElementById("periodo-tarde");
  const textoTarde = document.getElementById("texto-tarde");
  const dicaPeriodo = document.getElementById("dica-periodo");

  if (eSabado) {
    radioManha.value = "Manhã (09h00–13h00)";
    textoManha.textContent = "Manhã: 09h00–13h00 (sábado)";
    radioTarde.disabled = true;
    textoTarde.textContent = "Tarde: encerrado ao sábado";
    if (radioTarde.checked) radioManha.checked = true;
    dicaPeriodo.textContent = "Ao sábado o funcionamento decorre apenas da parte da manhã.";
  } else {
    radioManha.value = "Manhã (08h30–13h00)";
    textoManha.textContent = "Manhã: 08h30–13h00";
    radioTarde.disabled = false;
    textoTarde.textContent = "Tarde: 14h00–19h00";
    dicaPeriodo.textContent = "Pedido sujeito a confirmação telefónica ou por WhatsApp.";
  }
}

function validarData(iso) {
  const input = document.getElementById("campo-data");
  const dica = document.getElementById("dica-data");
  const grupoErro = document.getElementById("grupo-erro-data");
  const textoErro = document.getElementById("erro-data");

  const motivo = iso ? obterMotivoEncerramento(iso) : "Selecione a data preferida.";
  ajustarPeriodoParaData(iso);

  if (motivo) {
    textoErro.textContent = motivo;
    grupoErro.hidden = false;
    dica.hidden = true;
    input.setAttribute("aria-invalid", "true");
    return false;
  }

  textoErro.textContent = "";
  grupoErro.hidden = true;
  dica.textContent = `${formatarDataPt(iso)}.`;
  dica.hidden = false;
  input.removeAttribute("aria-invalid");
  return true;
}

function iniciarCampoData() {
  const hoje = obterHojeLisboa();
  const minIso = paraISODate(hoje);
  const inicial = encontrarProximoDiaAberto(hoje);
  const campo = document.getElementById("campo-data");
  campo.min = minIso;
  campo.value = inicial;
  state.data = inicial;
  validarData(inicial);
}

function definirErro(inputId, errId, mensagem) {
  const campo = document.getElementById(inputId);
  const erro = document.getElementById(errId);
  erro.textContent = mensagem;
  erro.hidden = !mensagem;
  if (mensagem) campo.setAttribute("aria-invalid", "true");
  else campo.removeAttribute("aria-invalid");
}

function limparErro(inputId, errId) { definirErro(inputId, errId, ""); }

function telemovelPortuguesValido(valor) {
  const limpo = valor.replace(/[\s\-()]/g, "").replace(/^(?:\+351|00351)/, "");
  return /^9\d{8}$/.test(limpo);
}

function validarFormulario() {
  limparErro("campo-especialidade", "erro-especialidade");
  limparErro("campo-nome", "erro-nome");
  limparErro("campo-telemovel", "erro-telemovel");
  const alerta = document.getElementById("alerta-formulario");
  alerta.hidden = true;

  let primeiroInvalido = null;

  if (!state.servicoSelecionadoId || !obterServico(state.servicoSelecionadoId)) {
    definirErro("campo-especialidade", "erro-especialidade", "Selecione a especialidade ou ato pretendido.");
    primeiroInvalido = document.getElementById("campo-especialidade");
  }
  if (!validarData(state.data) && !primeiroInvalido) {
    primeiroInvalido = document.getElementById("campo-data");
  }
  const nome = document.getElementById("campo-nome").value.trim();
  if (nome.length < 2) {
    definirErro("campo-nome", "erro-nome", "Indique o nome do utente.");
    if (!primeiroInvalido) primeiroInvalido = document.getElementById("campo-nome");
  }
  const telemovel = document.getElementById("campo-telemovel").value.trim();
  if (!telemovelPortuguesValido(telemovel)) {
    definirErro(
      "campo-telemovel",
      "erro-telemovel",
      "Indique um número de telemóvel português válido (9 dígitos, iniciado por 9)."
    );
    if (!primeiroInvalido) primeiroInvalido = document.getElementById("campo-telemovel");
  }

  if (primeiroInvalido) {
    alerta.textContent = "Por favor, corrija os campos assinalados antes de abrir o WhatsApp.";
    alerta.hidden = false;
    primeiroInvalido.focus();
    return false;
  }
  return true;
}

function obterValorRadio(nome) {
  const checked = document.querySelector(`input[name="${nome}"]:checked`);
  return checked ? checked.value : "";
}

function construirMensagemWhatsApp() {
  const servico = obterServico(state.servicoSelecionadoId);
  const profissional = document.getElementById("campo-profissional").value || CLINIC.noPreferenceLabel;
  const tipoConsulta = obterValorRadio("tipoConsulta");
  const regime = obterValorRadio("regime");
  const seguradora = document.getElementById("campo-seguradora").value.trim();
  const periodo = obterValorRadio("periodo");
  const nome = document.getElementById("campo-nome").value.trim() || "(por preencher)";
  const telemovel = document.getElementById("campo-telemovel").value.trim() || "(por preencher)";
  const lembrete = document.getElementById("campo-lembrete").checked;
  const observacoes = document.getElementById("campo-observacoes").value.trim();

  const linhas = [
    `Pedido de marcação — ${CLINIC.name}`,
    "",
    `Especialidade / Ato: ${servico ? `${servico.label} (${formatarEuros(servico.priceCents)}, isento de IVA)` : "(por selecionar)"}`,
    `Profissional: ${profissional}`,
    `Tipo de consulta: ${tipoConsulta}`,
    `Regime: ${regime}`
  ];

  if (regime === "Seguro / Subsistema de saúde") {
    linhas.push(`Seguradora / Subsistema: ${seguradora || "a indicar"} (cobertura sujeita a confirmação prévia)`);
  }

  linhas.push(
    `Data preferida: ${state.data ? `${formatarDataPt(state.data)} (${state.data})` : "(por selecionar)"}`,
    `Período horário: ${periodo}`,
    "",
    `Utente: ${nome}`,
    `Telemóvel: ${telemovel}`,
    `Lembrete por WhatsApp na véspera: ${lembrete ? "Sim" : "Não"}`
  );
  if (observacoes) linhas.push(`Observações: ${observacoes}`);
  linhas.push("", "(Pedido sujeito a confirmação telefónica ou por WhatsApp pela secretaria.)");
  return linhas.join("\n");
}

async function copiarTexto(texto, botao) {
  try {
    await navigator.clipboard.writeText(texto);
  } catch {
    const area = document.createElement("textarea");
    area.value = texto;
    document.body.append(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  }
  if (!botao) return;
  const rotuloOriginal = botao.dataset.labelOriginal || botao.textContent;
  botao.dataset.labelOriginal = rotuloOriginal;
  botao.textContent = "Resumo copiado";
  setTimeout(() => { botao.textContent = rotuloOriginal; }, 1800);
}

/* Observadores: navegação ativa, ocultação da barra mobile e entrada suave das secções */
function iniciarObservadores() {
  if (!("IntersectionObserver" in window)) return;

  const navLinks = [...document.querySelectorAll(".topnav a[href^='#']")];
  const secoes = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (secoes.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const alvo = `#${entry.target.id}`;
          navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === alvo));
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    secoes.forEach((sec) => navObserver.observe(sec));
  }

  const dock = document.getElementById("mobile-dock");
  const secaoMarcacao = document.getElementById("marcacao");
  if (dock && secaoMarcacao) {
    const dockObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => dock.classList.toggle("is-hidden", entry.isIntersecting));
      },
      { threshold: 0.12 }
    );
    dockObserver.observe(secaoMarcacao);
  }

  document.documentElement.classList.add("js-reveal");
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
}

function ligarEventos() {
  document.getElementById("filtro-especialidade").addEventListener("change", (e) => aplicarFiltro(e.target.value));
  document.getElementById("filtro-chips").addEventListener("click", (e) => {
    const btn = e.target.closest(".chip-btn[data-filter-value]");
    if (!btn) return;
    aplicarFiltro(btn.dataset.filterValue);
  });
  document.getElementById("tabela-especialidades").addEventListener("click", (e) => {
    const linha = e.target.closest("tr[data-service-id]");
    if (!linha) return;
    selecionarServicoParaMarcacao(linha.dataset.serviceId, true);
  });
  document.getElementById("lista-medicos").addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-team[data-service-id]");
    if (!btn) return;
    selecionarServicoParaMarcacao(btn.dataset.serviceId, true, btn.dataset.doctorValue);
  });
  document.getElementById("campo-especialidade").addEventListener("change", (e) => {
    selecionarServicoParaMarcacao(e.target.value, false);
  });
  document.querySelectorAll('input[name="regime"]').forEach((radio) => {
    radio.addEventListener("change", (e) => {
      document.getElementById("painel-seguro").hidden = e.target.value !== "Seguro / Subsistema de saúde";
      atualizarResumoLive();
    });
  });
  document.getElementById("campo-data").addEventListener("change", (e) => {
    state.data = e.target.value;
    validarData(state.data);
    atualizarResumoLive();
  });
  document.getElementById("btn-proximo-dia").addEventListener("click", () => {
    const selecionada = lerISODate(state.data);
    const hoje = obterHojeLisboa();
    const base = selecionada && selecionada >= hoje ? selecionada : hoje;
    state.data = encontrarProximoDiaAberto(base);
    document.getElementById("campo-data").value = state.data;
    validarData(state.data);
    atualizarResumoLive();
  });
  document.getElementById("campo-nome").addEventListener("input", () => limparErro("campo-nome", "erro-nome"));
  document.getElementById("campo-telemovel").addEventListener("input", () => limparErro("campo-telemovel", "erro-telemovel"));
  document.getElementById("form-marcacao").addEventListener("input", atualizarResumoLive);
  document.getElementById("form-marcacao").addEventListener("change", atualizarResumoLive);

  document.getElementById("btn-previsualizar").addEventListener("click", (e) => {
    const painel = document.getElementById("painel-previsualizacao");
    const abrir = painel.hidden;
    painel.hidden = !abrir;
    e.currentTarget.setAttribute("aria-expanded", String(abrir));
    e.currentTarget.textContent = abrir ? "Ocultar mensagem" : "Ver mensagem antes de enviar";
    if (abrir) document.getElementById("texto-previsualizacao").textContent = construirMensagemWhatsApp();
  });
  document.getElementById("btn-copiar").addEventListener("click", (e) => copiarTexto(construirMensagemWhatsApp(), e.currentTarget));
  document.getElementById("btn-copiar-resumo").addEventListener("click", (e) => copiarTexto(construirMensagemWhatsApp(), e.currentTarget));

  document.getElementById("form-marcacao").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validarFormulario()) return;

    const mensagem = construirMensagemWhatsApp();
    const urlWa = `https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(mensagem)}`;

    document.getElementById("texto-previsualizacao").textContent = mensagem;
    document.getElementById("link-wa-direto").href = urlWa;
    document.getElementById("caixa-fallback").hidden = false;

    const servico = obterServico(state.servicoSelecionadoId);
    enviarRegistoSheets({
      submetidoEm: new Date().toISOString(),
      especialidade: servico ? servico.label : "",
      profissional: document.getElementById("campo-profissional").value,
      tipoConsulta: obterValorRadio("tipoConsulta"),
      regime: obterValorRadio("regime"),
      seguradora: document.getElementById("campo-seguradora").value.trim(),
      data: state.data,
      periodo: obterValorRadio("periodo"),
      nome: document.getElementById("campo-nome").value.trim(),
      telemovel: document.getElementById("campo-telemovel").value.trim(),
      lembrete: document.getElementById("campo-lembrete").checked
    });

    window.open(urlWa, "_blank", "noopener,noreferrer");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  ligarFallbackImagens();
  iniciarLigacoesDiretas();
  iniciarControlosEspecialidade();
  renderizarTabela();
  renderizarCorpoClinico();
  iniciarCampoData();
  atualizarResumoLive();
  ligarEventos();
  iniciarObservadores();
});