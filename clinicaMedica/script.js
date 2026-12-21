/* Clínica da Praça — Tabela clínica, corpo clínico, validação e WhatsApp */
const CLINIC = {
  name: "Clínica da Praça",
  whatsappNumber: "351910000000",
  noPreferenceLabel: "Sem preferência / 1.ª disponibilidade",
  closedWeekdays: [0], // 0 = domingo
  /* Feriados nacionais fixos em Portugal (MM-DD) */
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
  /* Dias extra de encerramento (feriado municipal ou pausas definidas pela clínica: AAAA-MM-DD) */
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
      license: "OM 00001 — exemplo demonstrativo"
    },
    {
      name: "Dra. Catarina Lopes",
      specialty: "Medicina Geral e Familiar",
      days: "Quarta e sexta",
      license: "OM 00002 — exemplo demonstrativo"
    },
    {
      name: "Dra. Marta Ferreira",
      specialty: "Pediatria",
      days: "Segunda e quarta",
      license: "OM 00003 — exemplo demonstrativo"
    },
    {
      name: "Dr. Vasco Nogueira",
      specialty: "Cardiologia",
      days: "Terça e sexta",
      license: "OM 00004 — exemplo demonstrativo"
    },
    {
      name: "Dra. Ana Raquel Matos",
      specialty: "Ginecologia",
      days: "Quinta-feira",
      license: "OM 00005 — exemplo demonstrativo"
    },
    {
      name: "Dra. Joana Ribeiro",
      specialty: "Psicologia",
      days: "Segunda, quarta e quinta",
      license: "OPP 00006 — exemplo demonstrativo"
    }
  ]
};

/*
 * Ligação futura a Google Sheets / Apps Script (automação Factor 5).
 * Permanece desativada (enabled: false) para não gerar pedidos de rede em demonstração.
 * Nota RGPD: o campo livre "observacoes" não é enviado para o registo em folha.
 *
 * Exemplo de recetor no Google Apps Script (Web App):
 *   function doPost(e) {
 *     const dados = JSON.parse(e.postData.contents);
 *     const folha = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Marcacoes");
 *     folha.appendRow([
 *       new Date(),
 *       dados.especialidade,
 *       dados.profissional,
 *       dados.tipoConsulta,
 *       dados.regime,
 *       dados.seguradora,
 *       dados.data,
 *       dados.periodo,
 *       dados.nome,
 *       dados.telemovel,
 *       dados.lembrete ? "Sim" : "Não"
 *     ]);
 *     return ContentService
 *       .createTextOutput(JSON.stringify({ ok: true }))
 *       .setMimeType(ContentService.MimeType.JSON);
 *   }
 */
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

/* Cálculo de datas e feriados móveis em Portugal (fuso Europe/Lisbon) */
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
  if (data < obterHojeLisboa()) {
    return "Escolha uma data igual ou posterior ao dia de hoje.";
  }
  if (CLINIC.closedWeekdays.includes(data.getDay())) {
    return "A clínica encontra-se encerrada aos domingos. Escolha outra data.";
  }

  const mmdd = iso.slice(5);
  if (CLINIC.fixedHolidays[mmdd]) {
    return `Encerrado por feriado nacional (${CLINIC.fixedHolidays[mmdd]}).`;
  }

  const moveis = obterFeriadosMoveis(data.getFullYear());
  if (moveis[iso]) {
    return `Encerrado por feriado nacional (${moveis[iso]}).`;
  }

  if (CLINIC.extraClosedDates[iso]) {
    return `${CLINIC.extraClosedDates[iso]}.`;
  }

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

/* Fallback elegante caso os ficheiros rececao.jpg / consultorio.jpg não estejam na pasta */
function ligarFallbackImagens() {
  document.querySelectorAll(".photo-slot").forEach((figure) => {
    const img = figure.querySelector("img");
    if (!img) return;

    const ativarPlaceholder = () => {
      if (figure.classList.contains("is-placeholder")) return;
      figure.classList.add("is-placeholder");
      img.remove();
      const tag = document.createElement("span");
      tag.className = "photo-tag num";
      tag.textContent = figure.dataset.fallbackTag || "imagem.jpg";
      const caption = figure.querySelector("figcaption");
      if (caption) {
        caption.classList.remove("sr-only");
        figure.insertBefore(tag, caption);
      } else {
        figure.append(tag);
      }
    };

    img.addEventListener("error", ativarPlaceholder, { once: true });
    if (img.complete && img.naturalWidth === 0) {
      ativarPlaceholder();
    }
  });
}

/* Inicialização de ligações diretas de WhatsApp */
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

/* Filtros (select mobile + chips desktop sincronizados) */
function iniciarControlosEspecialidade() {
  const filtro = document.getElementById("filtro-especialidade");
  const chipsContainer = document.getElementById("filtro-chips");
  const especialidades = obterEspecialidadesUnicas();

  especialidades.forEach((especialidade) => {
    const opt = document.createElement("option");
    opt.value = especialidade;
    opt.textContent = especialidade;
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
  CLINIC.services.forEach((servico) => {
    const opt = document.createElement("option");
    opt.value = servico.id;
    opt.textContent = `${servico.label} (${formatarEuros(servico.priceCents)} · ${servico.duration})`;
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

  const estadoContagem = document.getElementById("contagem-resultados");
  estadoContagem.textContent = lista.length === 1
    ? "1 consulta ou ato"
    : `${lista.length} consultas ou atos`;

  tbody.replaceChildren(
    ...lista.map((servico) => {
      const tr = document.createElement("tr");
      tr.dataset.serviceId = servico.id;
      const selecionado = state.servicoSelecionadoId === servico.id;
      tr.classList.toggle("is-selected", selecionado);

      const tdAto = document.createElement("td");
      tdAto.className = "col-ato";
      const nome = document.createElement("span");
      nome.className = "ato-nome";
      nome.textContent = servico.label;
      const desc = document.createElement("span");
      desc.className = "ato-desc";
      desc.textContent = servico.description;
      tdAto.append(nome, desc);

      const tdDuracao = document.createElement("td");
      tdDuracao.className = "col-duracao num";
      tdDuracao.textContent = servico.duration;

      const tdValor = document.createElement("td");
      tdValor.className = "col-valor num";
      tdValor.textContent = formatarEuros(servico.priceCents);
      const iva = document.createElement("span");
      iva.className = "iva-note";
      iva.textContent = "Isento de IVA";
      tdValor.append(iva);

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
    ...filtrados.map((medico) => {
      const li = document.createElement("li");
      li.className = "team-row";

      const identidade = document.createElement("div");
      const nome = document.createElement("p");
      nome.className = "doctor-name";
      nome.textContent = medico.name;
      const cedula = document.createElement("p");
      cedula.className = "doctor-license num";
      cedula.textContent = medico.license;
      identidade.append(nome, cedula);

      const especialidade = document.createElement("p");
      especialidade.className = "doctor-specialty";
      especialidade.textContent = medico.specialty;

      const dias = document.createElement("p");
      dias.className = "doctor-schedule";
      dias.textContent = medico.days;

      const ctaWrap = document.createElement("div");
      ctaWrap.className = "doctor-cta-wrap";
      const servicoAssociado = CLINIC.services.find((s) => s.specialty === medico.specialty);
      if (servicoAssociado) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn-team";
        btn.dataset.serviceId = servicoAssociado.id;
        btn.dataset.doctorValue = `${medico.name} (${medico.license})`;
        btn.textContent = "Pedir consulta";
        btn.setAttribute("aria-label", `Pedir consulta de ${medico.specialty} com ${medico.name}`);
        ctaWrap.append(btn);
      }

      li.append(identidade, especialidade, dias, ctaWrap);
      return li;
    })
  );
}

/* Sincronização entre especialidade, médicos, teleconsulta e resumo */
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

  if (!servico) {
    dica.textContent = "Lista atualizada consoante a especialidade escolhida.";
  } else if (disponiveis.length === 0) {
    dica.textContent = "A escala desta especialidade é confirmada diretamente pela secretaria.";
  } else {
    dica.textContent = disponiveis.length === 1
      ? "1 profissional na escala habitual de exemplo."
      : `${disponiveis.length} profissionais na escala habitual de exemplo.`;
  }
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

  if (eEnfermagem && radioTele.checked) {
    document.getElementById("tipo-primeira").checked = true;
  }
}

function atualizarBannerSelecao() {
  const banner = document.getElementById("resumo-selecao");
  const servico = obterServico(state.servicoSelecionadoId);
  if (!servico) {
    banner.hidden = true;
    return;
  }
  document.getElementById("resumo-selecao-nome").textContent = servico.label;
  document.getElementById("resumo-selecao-detalhe").textContent =
    `${servico.duration} · ${formatarEuros(servico.priceCents)} (isento de IVA)`;
  banner.hidden = false;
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
    regime === "Seguro / Subsistema de saúde" && seguradora
      ? `${regime} (${seguradora})`
      : regime;
  document.getElementById("sum-data").textContent = state.data ? formatarDataPt(state.data) : "—";
  document.getElementById("sum-periodo").textContent = periodo || "—";
  document.getElementById("sum-utente").textContent = nome || "Por preencher";
  document.getElementById("sum-lembrete").textContent = lembrete ? "Sim" : "Não";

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

/* Datas e ajuste automático do horário de sábado */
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

/* Validação inline */
function definirErro(inputId, errId, mensagem) {
  const campo = document.getElementById(inputId);
  const erro = document.getElementById(errId);
  erro.textContent = mensagem;
  erro.hidden = !mensagem;
  if (mensagem) campo.setAttribute("aria-invalid", "true");
  else campo.removeAttribute("aria-invalid");
}

function limparErro(inputId, errId) {
  definirErro(inputId, errId, "");
}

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

/* Mensagem estruturada para WhatsApp */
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

  if (observacoes) {
    linhas.push(`Observações: ${observacoes}`);
  }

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

/* Observação de secção ativa no topo e ocultação inteligente da barra mobile */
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
        entries.forEach((entry) => {
          dock.classList.toggle("is-hidden", entry.isIntersecting);
        });
      },
      { threshold: 0.15 }
    );
    dockObserver.observe(secaoMarcacao);
  }
}

/* Eventos */
function ligarEventos() {
  document.getElementById("filtro-especialidade").addEventListener("change", (e) => {
    aplicarFiltro(e.target.value);
  });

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
    if (abrir) {
      document.getElementById("texto-previsualizacao").textContent = construirMensagemWhatsApp();
    }
  });

  document.getElementById("btn-copiar").addEventListener("click", (e) => {
    copiarTexto(construirMensagemWhatsApp(), e.currentTarget);
  });

  document.getElementById("btn-copiar-resumo").addEventListener("click", (e) => {
    copiarTexto(construirMensagemWhatsApp(), e.currentTarget);
  });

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