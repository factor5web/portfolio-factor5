/* Loja da Travessa — Catálogo, filtros, guia de tamanhos, seleção e WhatsApp */
const LOJA = {
  nome: "Loja da Travessa",
  whatsappNumber: "351910000000",
  portesCents: 450, // 4,50 € CTT Registado
  portesGratisDesdeCents: 6500, // Grátis a partir de 65,00 €
  categories: [
    "Casacos e Gabardinas",
    "Malhas e Camisolas",
    "Camisas e Calças",
    "Vestidos e Saias",
    "Acessórios"
  ],
  sizes: ["XS", "S", "M", "L", "XL", "Único"],
  /* Catálogo fácil de editar — true = em stock, false = esgotado */
  products: [
    {
      id: "ref-001",
      ref: "REF-001",
      name: "Gabardina curta de sarja",
      category: "Casacos e Gabardinas",
      priceCents: 11800,
      composition: "100% algodão com acabamento repelente à água",
      care: "Corte direito · limpeza a seco",
      imageFile: "peca-01.jpg",
      photoNote: "Peça em cabide de madeira sobre parede branca com luz natural.",
      sizes: { XS: true, S: true, M: false, L: true, XL: true }
    },
    {
      id: "ref-004",
      ref: "REF-004",
      name: "Casaco de lã com abotoamento simples",
      category: "Casacos e Gabardinas",
      priceCents: 12900,
      composition: "70% lã, 30% viscose",
      care: "Corte direito · escovar e arejar após uso",
      imageFile: "peca-02.jpg",
      photoNote: "Plano inteiro frontal em fundo neutro de dia.",
      sizes: { XS: false, S: true, M: true, L: false, XL: true }
    },
    {
      id: "ref-007",
      ref: "REF-007",
      name: "Camisola de gola redonda em lã merino",
      category: "Malhas e Camisolas",
      priceCents: 5800,
      composition: "80% lã merino, 20% poliamida",
      care: "Corte normal · lavar à mão a frio",
      imageFile: "peca-03.jpg",
      photoNote: "Artigo dobrado ou em cabide destacando a textura da malha.",
      sizes: { XS: true, S: true, M: true, L: true, XL: false }
    },
    {
      id: "ref-010",
      ref: "REF-010",
      name: "Casaco de malha fina com botões",
      category: "Malhas e Camisolas",
      priceCents: 6200,
      composition: "65% algodão orgânico, 35% lã",
      care: "Corte reto · lavar a 30°C em saco",
      imageFile: "peca-04.jpg",
      photoNote: "Detalhe frontal dos botões sobre fundo liso claro.",
      sizes: { XS: true, S: false, M: true, L: true, XL: true }
    },
    {
      id: "ref-014",
      ref: "REF-014",
      name: "Camisa de algodão Oxford",
      category: "Camisas e Calças",
      priceCents: 4400,
      composition: "100% algodão",
      care: "Corte direito · lavar a 30°C",
      imageFile: "peca-05.jpg",
      photoNote: "Camisa abotoada em cabide com luz lateral suave.",
      sizes: { XS: true, S: true, M: true, L: false, XL: true }
    },
    {
      id: "ref-018",
      ref: "REF-018",
      name: "Calças de ganga direitas",
      category: "Camisas e Calças",
      priceCents: 5800,
      composition: "99% algodão, 1% elastano",
      care: "Cintura média · lavar do avesso a 30°C",
      imageFile: "peca-06.jpg",
      photoNote: "Plano vertical completo sobre fundo papel ou parede clara.",
      sizes: { XS: false, S: true, M: true, L: true, XL: false }
    },
    {
      id: "ref-021",
      ref: "REF-021",
      name: "Vestido-camiseiro de linho lavado",
      category: "Vestidos e Saias",
      priceCents: 6800,
      composition: "100% linho lavado",
      care: "Corte amplo · lavar a 30°C",
      imageFile: "peca-07.jpg",
      photoNote: "Luz natural de janela destacando o caimento do linho.",
      sizes: { XS: true, S: true, M: false, L: true, XL: true }
    },
    {
      id: "ref-024",
      ref: "REF-024",
      name: "Saia midi de pregas suaves",
      category: "Vestidos e Saias",
      priceCents: 5400,
      composition: "100% algodão popelina",
      care: "Cintura subida · lavar a 30°C",
      imageFile: "peca-08.jpg",
      photoNote: "Saia suspensa em mola de madeira com fundo neutro.",
      sizes: { XS: true, S: true, M: true, L: true, XL: false }
    },
    {
      id: "ref-029",
      ref: "REF-029",
      name: "Cachecol tecido em lã",
      category: "Acessórios",
      priceCents: 2800,
      composition: "100% lã virgem",
      care: "190 × 35 cm · lavar à mão a frio",
      imageFile: "peca-09.jpg",
      photoNote: "Peça dobrada sobre mesa de madeira clara.",
      sizes: { "Único": true }
    },
    {
      id: "ref-032",
      ref: "REF-032",
      name: "Cinto estreito em pele lisa",
      category: "Acessórios",
      priceCents: 3200,
      composition: "100% pele bovina e fivela em latão",
      care: "Largura 2,5 cm · limpar com pano seco",
      imageFile: "peca-10.jpg",
      photoNote: "Detalhe da fivela e textura sobre superfície neutra.",
      sizes: { S: true, M: true, L: false }
    }
  ]
};

/*
 * Ligação futura a Google Sheets / Apps Script (registo de reservas e consulta de stock).
 * Mantém-se desativada (`enabled: false`) para não gerar pedidos de rede falhados no protótipo.
 *
 * Exemplo de implementação no Google Apps Script (Web App):
 *   function doGet() {
 *     const folha = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Stock");
 *     const linhas = folha.getDataRange().getValues();
 *     return ContentService
 *       .createTextOutput(JSON.stringify({ linhas }))
 *       .setMimeType(ContentService.MimeType.JSON);
 *   }
 *
 *   function doPost(e) {
 *     const dados = JSON.parse(e.postData.contents);
 *     const folha = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Reservas");
 *     folha.appendRow([new Date(), dados.modalidade, dados.nome, dados.telemovel, dados.total, JSON.stringify(dados.artigos)]);
 *     return ContentService
 *       .createTextOutput(JSON.stringify({ ok: true }))
 *       .setMimeType(ContentService.MimeType.JSON);
 *   }
 */
const SHEETS_INTEGRATION = {
  enabled: false,
  endpointUrl: "",
  timeoutMs: 5000
};

async function consultarStockSheets() {
  if (!SHEETS_INTEGRATION.enabled || !SHEETS_INTEGRATION.endpointUrl) {
    return null;
  }
  try {
    const res = await fetch(SHEETS_INTEGRATION.endpointUrl);
    return res.ok ? res.json() : null;
  } catch {
    return null;
  }
}

async function registarReservaSheets(payload) {
  if (!SHEETS_INTEGRATION.enabled || !SHEETS_INTEGRATION.endpointUrl) {
    return { ok: true, skipped: true };
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SHEETS_INTEGRATION.timeoutMs);
  try {
    const res = await fetch(SHEETS_INTEGRATION.endpointUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    return { ok: res.ok, status: res.status };
  } catch (err) {
    return { ok: false, error: String(err) };
  } finally {
    clearTimeout(timer);
  }
}

/* Estado da aplicação */
const state = {
  categoria: "todas",
  tamanho: "todos",
  // Tamanho atualmente selecionado em cada cartão (por id de produto)
  tamanhoPorCartao: {},
  // Lista de artigos adicionados: { key, productId, size, qty }
  selecao: []
};

let ultimoTriggerGuia = null;

const formatarEuros = (centimos) => `${(centimos / 100).toFixed(2).replace(".", ",")} €`;
const obterProduto = (id) => LOJA.products.find((p) => p.id === id);

/* Ligações diretas WhatsApp */
function iniciarLigacoesWhatsApp() {
  const msgGeral = `Olá. Gostaria de colocar uma questão à ${LOJA.nome}.`;
  const urlGeral = `https://wa.me/${LOJA.whatsappNumber}?text=${encodeURIComponent(msgGeral)}`;
  document.getElementById("link-wa-topo").href = urlGeral;
  document.getElementById("link-wa-rodape").href = urlGeral;

  const msgDuvida = [
    `Olá. Gostaria de confirmar stock ou tirar uma dúvida de tamanho na ${LOJA.nome}.`,
    "",
    "Referência / Artigo: ",
    "Tamanho pretendido: ",
    "Questão: "
  ].join("\n");
  document.getElementById("link-wa-duvida").href =
    `https://wa.me/${LOJA.whatsappNumber}?text=${encodeURIComponent(msgDuvida)}`;
}

/* Filtros */
function iniciarFiltros() {
  const selectCat = document.getElementById("filtro-categoria");
  LOJA.categories.forEach((cat) => {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    selectCat.append(opt);
  });

  const selectTam = document.getElementById("filtro-tamanho");
  LOJA.sizes.forEach((tam) => {
    const opt = document.createElement("option");
    opt.value = tam;
    opt.textContent = tam;
    selectTam.append(opt);
  });
}

function obterProdutosFiltrados() {
  return LOJA.products.filter((produto) => {
    const matchCategoria = state.categoria === "todas" || produto.category === state.categoria;
    const matchTamanho =
      state.tamanho === "todos" || produto.sizes[state.tamanho] === true;
    return matchCategoria && matchTamanho;
  });
}

function obterTamanhoInicialCartao(produto) {
  // Se o filtro de tamanho estiver ativo e existir nesse artigo, pré-seleciona-o
  if (state.tamanho !== "todos" && produto.sizes[state.tamanho] === true) {
    return state.tamanho;
  }
  const escolhido = state.tamanhoPorCartao[produto.id];
  if (escolhido && produto.sizes[escolhido] === true) {
    return escolhido;
  }
  const disponiveis = Object.entries(produto.sizes).filter(([, ok]) => ok);
  if (disponiveis.length === 1) {
    return disponiveis[0][0];
  }
  return "";
}

/* Renderização do catálogo */
function renderizarCatalogo() {
  const grelha = document.getElementById("grelha-catalogo");
  const vazio = document.getElementById("catalogo-vazio");
  const contador = document.getElementById("estado-catalogo");
  const btnLimpar = document.getElementById("btn-limpar-filtros");

  const filtrados = obterProdutosFiltrados();
  const temFiltro = state.categoria !== "todas" || state.tamanho !== "todos";
  btnLimpar.hidden = !temFiltro;

  if (state.tamanho !== "todos") {
    contador.textContent = filtrados.length === 1
      ? `1 artigo com stock no tamanho ${state.tamanho}`
      : `${filtrados.length} artigos com stock no tamanho ${state.tamanho}`;
  } else {
    contador.textContent = filtrados.length === 1
      ? "1 artigo apresentado"
      : `${filtrados.length} artigos apresentados`;
  }

  if (filtrados.length === 0) {
    grelha.replaceChildren();
    vazio.hidden = false;
    return;
  }

  vazio.hidden = true;

  grelha.replaceChildren(
    ...filtrados.map((produto) => {
      const tamanhoAtivo = obterTamanhoInicialCartao(produto);
      state.tamanhoPorCartao[produto.id] = tamanhoAtivo;

      const card = document.createElement("article");
      card.className = "product-card";
      card.dataset.productId = produto.id;

      // Espaço fotográfico neutro (4:5)
      const fig = document.createElement("figure");
      fig.className = "photo-slot slot-product";
      fig.setAttribute("aria-label", `Espaço reservado para fotografia de ${produto.name}`);

      const placeholder = document.createElement("div");
      placeholder.className = "photo-placeholder";
      const fileTag = document.createElement("span");
      fileTag.className = "photo-file mono";
      fileTag.textContent = produto.imageFile;
      const caption = document.createElement("figcaption");
      caption.className = "photo-desc";
      caption.textContent = `4:5 · ${produto.photoNote}`;
      placeholder.append(fileTag, caption);
      fig.append(placeholder);

      // Referência e preço alinhado
      const topRow = document.createElement("div");
      topRow.className = "product-top-row";
      const refEl = document.createElement("span");
      refEl.className = "product-ref mono";
      refEl.textContent = produto.ref;
      const priceEl = document.createElement("span");
      priceEl.className = "product-price mono";
      priceEl.textContent = formatarEuros(produto.priceCents);
      topRow.append(refEl, priceEl);

      // Nome, composição e cuidados
      const titleEl = document.createElement("h3");
      titleEl.className = "product-name";
      titleEl.textContent = produto.name;

      const compEl = document.createElement("p");
      compEl.className = "product-composition";
      compEl.textContent = produto.composition;

      const careEl = document.createElement("p");
      careEl.className = "product-care";
      careEl.textContent = produto.care;

      // Seletor de tamanhos com indicação de esgotado
      const picker = document.createElement("div");
      picker.className = "size-picker";

      const pickerLabel = document.createElement("div");
      pickerLabel.className = "size-picker-label";
      const labelTxt = document.createElement("span");
      labelTxt.textContent = "Tamanho";
      const statusTxt = document.createElement("span");
      statusTxt.className = "mono";
      statusTxt.textContent = tamanhoAtivo ? `Selecionado: ${tamanhoAtivo}` : "Escolha um tamanho";
      pickerLabel.append(labelTxt, statusTxt);

      const btnRow = document.createElement("div");
      btnRow.className = "size-buttons";
      let temEsgotado = false;

      Object.entries(produto.sizes).forEach(([tam, disponivel]) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "size-btn";
        btn.textContent = tam;
        btn.dataset.action = "pick-size";
        btn.dataset.productId = produto.id;
        btn.dataset.size = tam;

        if (!disponivel) {
          temEsgotado = true;
          btn.disabled = true;
          btn.setAttribute("aria-label", `Tamanho ${tam} — esgotado`);
          btn.title = "Esgotado";
        } else {
          const isSelected = tamanhoAtivo === tam;
          btn.classList.toggle("is-selected", isSelected);
          btn.setAttribute("aria-pressed", String(isSelected));
          btn.setAttribute("aria-label", `Tamanho ${tam} — stock disponível`);
        }

        btnRow.append(btn);
      });

      picker.append(pickerLabel, btnRow);

      if (temEsgotado) {
        const leg = document.createElement("span");
        leg.className = "size-soldout-legend";
        leg.textContent = "Tamanhos rasurados encontram-se esgotados.";
        picker.append(leg);
      }

      // Botão adicionar à seleção + feedback discreto
      const actions = document.createElement("div");
      actions.className = "product-actions";
      const addBtn = document.createElement("button");
      addBtn.type = "button";
      addBtn.className = "btn btn-outline btn-sm";
      addBtn.dataset.action = "add-to-selection";
      addBtn.dataset.productId = produto.id;
      addBtn.textContent = "Adicionar à seleção";

      const feedback = document.createElement("p");
      feedback.className = "product-feedback";
      feedback.id = `feedback-${produto.id}`;
      feedback.setAttribute("aria-live", "polite");

      actions.append(addBtn, feedback);

      card.append(fig, topRow, titleEl, compEl, careEl, picker, actions);
      return card;
    })
  );
}

/* Gestão da Seleção e cálculo de totais */
function calcularTotais() {
  const subtotalCents = state.selecao.reduce((acc, item) => {
    const produto = obterProduto(item.productId);
    return acc + (produto ? produto.priceCents * item.qty : 0);
  }, 0);

  const modalidade = obterValorRadio("modalidade");
  let portesCents = 0;
  let portesTexto = "Gratuito";
  let labelPortes = "Reserva / levantamento em loja";
  let notaPortes = "Sem compromisso de compra durante 48 horas.";

  if (modalidade === "ctt") {
    labelPortes = "Portes (CTT Registado)";
    if (subtotalCents === 0) {
      portesCents = 0;
      portesTexto = "4,50 €";
      notaPortes = "Envio gratuito em encomendas iguais ou superiores a 65,00 €.";
    } else if (subtotalCents >= LOJA.portesGratisDesdeCents) {
      portesCents = 0;
      portesTexto = "Gratuito";
      notaPortes = "Portes gratuitos aplicados (encomenda igual ou superior a 65,00 €).";
    } else {
      portesCents = LOJA.portesCents;
      portesTexto = formatarEuros(portesCents);
      const emFalta = LOJA.portesGratisDesdeCents - subtotalCents;
      notaPortes = `Faltam ${formatarEuros(emFalta)} para envio gratuito por CTT.`;
    }
  }

  return {
    modalidade,
    subtotalCents,
    portesCents,
    totalCents: subtotalCents + portesCents,
    labelPortes,
    portesTexto,
    notaPortes
  };
}

function atualizarContadorTopo() {
  const totalUnidades = state.selecao.reduce((acc, item) => acc + item.qty, 0);
  document.getElementById("contador-selecao-topo").textContent = String(totalUnidades);
}

function renderizarSelecao() {
  atualizarContadorTopo();

  const lista = document.getElementById("lista-selecao");
  const vazia = document.getElementById("selecao-vazia");

  if (state.selecao.length === 0) {
    lista.replaceChildren();
    vazia.hidden = false;
  } else {
    vazia.hidden = true;
    lista.replaceChildren(
      ...state.selecao.map((item) => {
        const produto = obterProduto(item.productId);
        const li = document.createElement("li");
        li.className = "selection-item";
        li.dataset.key = item.key;

        const top = document.createElement("div");
        top.className = "item-top";

        const info = document.createElement("div");
        const title = document.createElement("p");
        title.className = "item-title";
        title.textContent = produto.name;
        const meta = document.createElement("p");
        meta.className = "item-meta mono";
        meta.textContent = `${produto.ref} · Tamanho ${item.size} · ${formatarEuros(produto.priceCents)}`;
        info.append(title, meta);

        const sub = document.createElement("span");
        sub.className = "item-subtotal mono";
        sub.textContent = formatarEuros(produto.priceCents * item.qty);
        top.append(info, sub);

        const controls = document.createElement("div");
        controls.className = "item-controls";

        const qtyBox = document.createElement("div");
        qtyBox.className = "qty-control";

        const btnMinus = document.createElement("button");
        btnMinus.type = "button";
        btnMinus.className = "qty-btn";
        btnMinus.dataset.action = "qty-dec";
        btnMinus.dataset.key = item.key;
        btnMinus.setAttribute("aria-label", `Diminuir quantidade de ${produto.name} tamanho ${item.size}`);
        btnMinus.textContent = "−";

        const qtyVal = document.createElement("span");
        qtyVal.className = "qty-val mono";
        qtyVal.textContent = String(item.qty);

        const btnPlus = document.createElement("button");
        btnPlus.type = "button";
        btnPlus.className = "qty-btn";
        btnPlus.dataset.action = "qty-inc";
        btnPlus.dataset.key = item.key;
        btnPlus.setAttribute("aria-label", `Aumentar quantidade de ${produto.name} tamanho ${item.size}`);
        btnPlus.textContent = "+";

        qtyBox.append(btnMinus, qtyVal, btnPlus);

        const btnRem = document.createElement("button");
        btnRem.type = "button";
        btnRem.className = "btn-remove";
        btnRem.dataset.action = "remove-item";
        btnRem.dataset.key = item.key;
        btnRem.textContent = "Remover";

        controls.append(qtyBox, btnRem);
        li.append(top, controls);
        return li;
      })
    );
  }

  const totais = calcularTotais();
  document.getElementById("valor-subtotal").textContent = formatarEuros(totais.subtotalCents);
  document.getElementById("label-portes").textContent = totais.labelPortes;
  document.getElementById("valor-portes").textContent = totais.portesTexto;
  document.getElementById("valor-total").textContent = formatarEuros(totais.totalCents);
  document.getElementById("nota-portes").textContent = totais.notaPortes;

  atualizarPrevisualizacaoSeAberta();
}

function adicionarArtigoASelecao(productId) {
  const produto = obterProduto(productId);
  if (!produto) return;

  const tamanho = state.tamanhoPorCartao[productId];
  const feedback = document.getElementById(`feedback-${productId}`);

  if (!tamanho || produto.sizes[tamanho] !== true) {
    if (feedback) {
      feedback.textContent = "Selecione primeiro um tamanho disponível.";
    }
    return;
  }

  const key = `${productId}__${tamanho}`;
  const existente = state.selecao.find((item) => item.key === key);
  if (existente) {
    existente.qty += 1;
  } else {
    state.selecao.push({ key, productId, size: tamanho, qty: 1 });
  }

  limparErroGenerico("erro-selecao");
  renderizarSelecao();

  if (feedback) {
    feedback.textContent = `Adicionado (${tamanho}) à seleção.`;
    setTimeout(() => {
      if (feedback.textContent === `Adicionado (${tamanho}) à seleção.`) {
        feedback.textContent = "";
      }
    }, 2400);
  }
}

/* Modal: Guia de tamanhos */
function abrirGuiaTamanhos(triggerEl) {
  ultimoTriggerGuia = triggerEl || document.activeElement;
  const modal = document.getElementById("modal-guia");
  modal.hidden = false;
  document.body.classList.add("modal-open");
  document.getElementById("btn-fechar-guia").focus();
}

function fecharGuiaTamanhos() {
  const modal = document.getElementById("modal-guia");
  if (modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  if (ultimoTriggerGuia && typeof ultimoTriggerGuia.focus === "function") {
    ultimoTriggerGuia.focus();
  }
}

/* Regras dinâmicas entre modalidade e pagamento */
function obterValorRadio(nome) {
  const el = document.querySelector(`input[name="${nome}"]:checked`);
  return el ? el.value : "";
}

function sincronizarModalidade() {
  const modalidade = obterValorRadio("modalidade");
  const isEnvio = modalidade === "ctt";
  document.getElementById("painel-envio").hidden = !isEnvio;

  const radioMultibanco = document.getElementById("pag-multibanco");
  const radioDinheiro = document.getElementById("pag-dinheiro");
  const radioMbway = document.getElementById("pag-mbway");
  const notaPagamento = document.getElementById("nota-pagamento");

  radioMultibanco.disabled = isEnvio;
  radioDinheiro.disabled = isEnvio;

  if (isEnvio) {
    if (radioMultibanco.checked || radioDinheiro.checked) {
      radioMbway.checked = true;
    }
    notaPagamento.textContent = "Para envio por CTT, o pagamento é confirmado por MB WAY ou Transferência bancária antes da expedição.";
  } else {
    notaPagamento.textContent = "Para reservas em loja, o pagamento só é efetuado se decidir levar os artigos.";
  }

  renderizarSelecao();
}

/* Validação inline */
function definirErroCampo(inputId, errId, mensagem) {
  const input = document.getElementById(inputId);
  const err = document.getElementById(errId);
  err.textContent = mensagem;
  err.hidden = !mensagem;
  if (mensagem) input.setAttribute("aria-invalid", "true");
  else input.removeAttribute("aria-invalid");
}

function limparErroGenerico(errId) {
  const err = document.getElementById(errId);
  err.textContent = "";
  err.hidden = true;
}

function telemovelPortuguesValido(valor) {
  const limpo = valor.replace(/[\s\-()]/g, "").replace(/^(?:\+351|00351)/, "");
  return /^9\d{8}$/.test(limpo);
}

function codigoPostalValido(valor) {
  return /^\d{4}-\d{3}$/.test(valor.trim());
}

function validarFormulario() {
  limparErroGenerico("erro-selecao");
  definirErroCampo("campo-nome", "erro-nome", "");
  definirErroCampo("campo-telemovel", "erro-telemovel", "");
  definirErroCampo("campo-morada", "erro-morada", "");
  definirErroCampo("campo-cp", "erro-cp", "");
  definirErroCampo("campo-localidade", "erro-localidade", "");

  const alerta = document.getElementById("alerta-form");
  alerta.hidden = true;

  let primeiroFoco = null;

  if (state.selecao.length === 0) {
    const errSel = document.getElementById("erro-selecao");
    errSel.textContent = "Adicione pelo menos um artigo do catálogo antes de enviar o pedido.";
    errSel.hidden = false;
    alerta.textContent = "A seleção ainda não contém artigos.";
    alerta.hidden = false;
    document.getElementById("catalogo").scrollIntoView({ behavior: "smooth", block: "start" });
    return false;
  }

  const modalidade = obterValorRadio("modalidade");
  if (modalidade === "ctt") {
    const morada = document.getElementById("campo-morada").value.trim();
    const cp = document.getElementById("campo-cp").value.trim();
    const localidade = document.getElementById("campo-localidade").value.trim();

    if (morada.length < 5) {
      definirErroCampo("campo-morada", "erro-morada", "Indique a morada completa para o envio.");
      primeiroFoco = document.getElementById("campo-morada");
    }
    if (!codigoPostalValido(cp)) {
      definirErroCampo("campo-cp", "erro-cp", "Utilize o formato 0000-000.");
      if (!primeiroFoco) primeiroFoco = document.getElementById("campo-cp");
    }
    if (localidade.length < 2) {
      definirErroCampo("campo-localidade", "erro-localidade", "Indique a localidade.");
      if (!primeiroFoco) primeiroFoco = document.getElementById("campo-localidade");
    }
  }

  const nome = document.getElementById("campo-nome").value.trim();
  if (nome.length < 2) {
    definirErroCampo("campo-nome", "erro-nome", "Indique o seu nome.");
    if (!primeiroFoco) primeiroFoco = document.getElementById("campo-nome");
  }

  const telemovel = document.getElementById("campo-telemovel").value.trim();
  if (!telemovelPortuguesValido(telemovel)) {
    definirErroCampo("campo-telemovel", "erro-telemovel", "Indique um telemóvel português válido (9 dígitos, iniciado por 9).");
    if (!primeiroFoco) primeiroFoco = document.getElementById("campo-telemovel");
  }

  if (primeiroFoco) {
    alerta.textContent = "Verifique os campos assinalados antes de abrir o WhatsApp.";
    alerta.hidden = false;
    primeiroFoco.focus();
    return false;
  }

  return true;
}

/* Mensagem estruturada para WhatsApp */
function construirMensagemWhatsApp() {
  const totais = calcularTotais();
  const isEnvio = totais.modalidade === "ctt";
  const embrulho = document.getElementById("campo-embrulho").checked;
  const pagamento = obterValorRadio("pagamento");
  const nome = document.getElementById("campo-nome").value.trim() || "(por preencher)";
  const telemovel = document.getElementById("campo-telemovel").value.trim() || "(por preencher)";
  const duvida = document.getElementById("campo-duvida").value.trim();

  const linhas = [
    isEnvio
      ? `Pedido de encomenda (CTT) — ${LOJA.nome}`
      : `Pedido de reserva em loja (48h) — ${LOJA.nome}`,
    ""
  ];

  if (state.selecao.length === 0) {
    linhas.push("Artigos: (nenhum selecionado)");
  } else {
    linhas.push("Artigos:");
    state.selecao.forEach((item) => {
      const produto = obterProduto(item.productId);
      const linhaValor = formatarEuros(produto.priceCents * item.qty);
      linhas.push(`- ${item.qty}× [${produto.ref}] ${produto.name} (Tam. ${item.size}) — ${linhaValor}`);
    });
  }

  linhas.push("", `Subtotal: ${formatarEuros(totais.subtotalCents)}`);

  if (isEnvio) {
    linhas.push(`Portes (CTT Registado): ${totais.portesTexto}`);
  } else {
    linhas.push("Modalidade: Reservar para experimentar / levantar em loja (48h, sem compromisso)");
  }

  linhas.push(`Total estimado: ${formatarEuros(totais.totalCents)}`, "");

  if (isEnvio) {
    const morada = document.getElementById("campo-morada").value.trim();
    const cp = document.getElementById("campo-cp").value.trim();
    const localidade = document.getElementById("campo-localidade").value.trim();
    linhas.push(
      `Morada de envio: ${morada || "(por indicar)"}`,
      `Código postal / Localidade: ${cp || "0000-000"} ${localidade || ""}`.trim()
    );
  }

  linhas.push(
    `Embrulho de oferta e talão de troca (sem preço): ${embrulho ? "Sim" : "Não"}`,
    `Pagamento preferido: ${pagamento}`,
    "",
    `Nome: ${nome}`,
    `Telemóvel: ${telemovel}`
  );

  if (duvida) {
    linhas.push(`Dúvida rápida: ${duvida}`);
  }

  linhas.push("", "(Stock e disponibilidade confirmados pela loja em resposta a esta mensagem.)");
  return linhas.join("\n");
}

function atualizarPrevisualizacaoSeAberta() {
  const painel = document.getElementById("painel-previsualizacao");
  if (!painel.hidden) {
    document.getElementById("texto-previsualizacao").textContent = construirMensagemWhatsApp();
  }
}

async function copiarTexto(botao) {
  const texto = document.getElementById("texto-previsualizacao").textContent;
  try {
    await navigator.clipboard.writeText(texto);
  } catch {
    const temp = document.createElement("textarea");
    temp.value = texto;
    document.body.append(temp);
    temp.select();
    document.execCommand("copy");
    temp.remove();
  }
  botao.textContent = "Resumo copiado";
  setTimeout(() => { botao.textContent = "Copiar resumo"; }, 1800);
}

/* Eventos */
function ligarEventos() {
  // Filtros do catálogo
  document.getElementById("filtro-categoria").addEventListener("change", (e) => {
    state.categoria = e.target.value;
    renderizarCatalogo();
  });

  document.getElementById("filtro-tamanho").addEventListener("change", (e) => {
    state.tamanho = e.target.value;
    renderizarCatalogo();
  });

  const limparFiltros = () => {
    state.categoria = "todas";
    state.tamanho = "todos";
    document.getElementById("filtro-categoria").value = "todas";
    document.getElementById("filtro-tamanho").value = "todos";
    renderizarCatalogo();
  };

  document.getElementById("btn-limpar-filtros").addEventListener("click", limparFiltros);
  document.getElementById("btn-reset-vazio").addEventListener("click", limparFiltros);

  // Interações nos cartões do catálogo
  document.getElementById("grelha-catalogo").addEventListener("click", (e) => {
    const sizeBtn = e.target.closest('button[data-action="pick-size"]');
    if (sizeBtn && !sizeBtn.disabled) {
      const { productId, size } = sizeBtn.dataset;
      state.tamanhoPorCartao[productId] = size;

      const card = sizeBtn.closest(".product-card");
      card.querySelectorAll('button[data-action="pick-size"]').forEach((btn) => {
        const ativo = btn.dataset.size === size;
        btn.classList.toggle("is-selected", ativo);
        btn.setAttribute("aria-pressed", String(ativo));
      });
      const labelStatus = card.querySelector(".size-picker-label .mono");
      if (labelStatus) labelStatus.textContent = `Selecionado: ${size}`;

      const feedback = document.getElementById(`feedback-${productId}`);
      if (feedback) feedback.textContent = "";
      return;
    }

    const addBtn = e.target.closest('button[data-action="add-to-selection"]');
    if (addBtn) {
      adicionarArtigoASelecao(addBtn.dataset.productId);
    }
  });

  // Controlos da lista de seleção
  document.getElementById("lista-selecao").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const { action, key } = btn.dataset;
    const index = state.selecao.findIndex((item) => item.key === key);
    if (index === -1) return;

    if (action === "qty-inc") {
      state.selecao[index].qty += 1;
    } else if (action === "qty-dec") {
      if (state.selecao[index].qty > 1) {
        state.selecao[index].qty -= 1;
      } else {
        state.selecao.splice(index, 1);
      }
    } else if (action === "remove-item") {
      state.selecao.splice(index, 1);
    }

    renderizarSelecao();
  });

  // Guia de tamanhos (modal)
  document.querySelectorAll("[data-open-size-guide]").forEach((btn) => {
    btn.addEventListener("click", () => abrirGuiaTamanhos(btn));
  });
  document.getElementById("btn-fechar-guia").addEventListener("click", fecharGuiaTamanhos);
  document.getElementById("modal-guia").addEventListener("click", (e) => {
    if (e.target.id === "modal-guia") fecharGuiaTamanhos();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") fecharGuiaTamanhos();
  });

  // Formulário
  document.querySelectorAll('input[name="modalidade"]').forEach((radio) => {
    radio.addEventListener("change", sincronizarModalidade);
  });

  document.getElementById("campo-nome").addEventListener("input", () => definirErroCampo("campo-nome", "erro-nome", ""));
  document.getElementById("campo-telemovel").addEventListener("input", () => definirErroCampo("campo-telemovel", "erro-telemovel", ""));
  document.getElementById("campo-morada").addEventListener("input", () => definirErroCampo("campo-morada", "erro-morada", ""));
  document.getElementById("campo-cp").addEventListener("input", () => definirErroCampo("campo-cp", "erro-cp", ""));
  document.getElementById("campo-localidade").addEventListener("input", () => definirErroCampo("campo-localidade", "erro-localidade", ""));

  document.getElementById("form-encomenda").addEventListener("input", atualizarPrevisualizacaoSeAberta);
  document.getElementById("form-encomenda").addEventListener("change", atualizarPrevisualizacaoSeAberta);

  document.getElementById("btn-previsualizar").addEventListener("click", (e) => {
    const painel = document.getElementById("painel-previsualizacao");
    const abrir = painel.hidden;
    painel.hidden = !abrir;
    e.currentTarget.setAttribute("aria-expanded", String(abrir));
    e.currentTarget.textContent = abrir ? "Ocultar pré-visualização" : "Pré-visualizar mensagem";
    if (abrir) {
      document.getElementById("texto-previsualizacao").textContent = construirMensagemWhatsApp();
    }
  });

  document.getElementById("btn-copiar").addEventListener("click", (e) => {
    copiarTexto(e.currentTarget);
  });

  document.getElementById("form-encomenda").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!validarFormulario()) return;

    const totais = calcularTotais();
    const mensagem = construirMensagemWhatsApp();
    const urlWa = `https://wa.me/${LOJA.whatsappNumber}?text=${encodeURIComponent(mensagem)}`;

    document.getElementById("texto-previsualizacao").textContent = mensagem;
    document.getElementById("link-wa-pedido").href = urlWa;
    document.getElementById("caixa-fallback").hidden = false;

    await registarReservaSheets({
      submetidoEm: new Date().toISOString(),
      modalidade: totais.modalidade,
      nome: document.getElementById("campo-nome").value.trim(),
      telemovel: document.getElementById("campo-telemovel").value.trim(),
      embrulho: document.getElementById("campo-embrulho").checked,
      pagamento: obterValorRadio("pagamento"),
      subtotal: totais.subtotalCents / 100,
      portes: totais.portesCents / 100,
      total: totais.totalCents / 100,
      artigos: state.selecao.map((item) => {
        const p = obterProduto(item.productId);
        return { ref: p.ref, nome: p.name, tamanho: item.size, qty: item.qty };
      })
    });

    window.open(urlWa, "_blank", "noopener,noreferrer");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  iniciarLigacoesWhatsApp();
  iniciarFiltros();
  renderizarCatalogo();
  sincronizarModalidade();
  ligarEventos();
});