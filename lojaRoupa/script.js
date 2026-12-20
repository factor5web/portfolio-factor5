/* Loja da Travessa — Catálogo compacto, filtros em linha, ficha de artigo e gaveta lateral de Seleção */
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
  // Artigo aberto na Ficha do Artigo
  produtoAbertoId: null,
  // Tamanho selecionado na Ficha do Artigo
  tamanhoAtivoFicha: "",
  // Itens adicionados à seleção: { key, productId, size, qty }
  selecao: []
};

let ultimoTriggerProduto = null;
let ultimoTriggerSelecao = null;
let ultimoTriggerGuia = null;

const formatarEuros = (centimos) => `${(centimos / 100).toFixed(2).replace(".", ",")} €`;
const obterProduto = (id) => LOJA.products.find((p) => p.id === id);

/* Sincronização de scroll do fundo quando qualquer painel/modal está aberto */
function sincronizarScrollFundo() {
  const algumAberto =
    !document.getElementById("drawer-produto").hidden ||
    !document.getElementById("drawer-selecao").hidden ||
    !document.getElementById("modal-guia").hidden;
  document.body.classList.toggle("overlay-open", algumAberto);
}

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

/* Filtros horizontais deslizáveis */
function renderizarBotoesFiltro() {
  const catWrap = document.getElementById("filtro-categorias");
  const cats = [{ value: "todas", label: "Todas" }, ...LOJA.categories.map((c) => ({ value: c, label: c }))];

  catWrap.replaceChildren(
    ...cats.map(({ value, label }) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip-btn";
      btn.dataset.filterCat = value;
      btn.textContent = label;
      const ativo = state.categoria === value;
      btn.classList.toggle("is-active", ativo);
      btn.setAttribute("aria-pressed", String(ativo));
      return btn;
    })
  );

  const tamWrap = document.getElementById("filtro-tamanhos");
  const tams = [{ value: "todos", label: "Todos" }, ...LOJA.sizes.map((t) => ({ value: t, label: t }))];

  tamWrap.replaceChildren(
    ...tams.map(({ value, label }) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip-btn";
      btn.dataset.filterSize = value;
      btn.textContent = label;
      const ativo = state.tamanho === value;
      btn.classList.toggle("is-active", ativo);
      btn.setAttribute("aria-pressed", String(ativo));
      return btn;
    })
  );
}

function obterProdutosFiltrados() {
  return LOJA.products.filter((produto) => {
    const matchCategoria = state.categoria === "todas" || produto.category === state.categoria;
    const matchTamanho = state.tamanho === "todos" || produto.sizes[state.tamanho] === true;
    return matchCategoria && matchTamanho;
  });
}

/* Grelha compacta do catálogo */
function renderizarCatalogo() {
  renderizarBotoesFiltro();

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
      const card = document.createElement("article");
      card.className = "product-card";

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "product-card-btn";
      btn.dataset.openProduct = produto.id;
      btn.setAttribute("aria-label", `Ver ficha de ${produto.name}, ${formatarEuros(produto.priceCents)}`);

      const fig = document.createElement("figure");
      fig.className = "photo-slot slot-product";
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

      const metaRow = document.createElement("div");
      metaRow.className = "card-meta-row";
      const refEl = document.createElement("span");
      refEl.className = "product-ref mono";
      refEl.textContent = produto.ref;
      const priceEl = document.createElement("span");
      priceEl.className = "product-price mono";
      priceEl.textContent = formatarEuros(produto.priceCents);
      metaRow.append(refEl, priceEl);

      const titleEl = document.createElement("h3");
      titleEl.className = "product-name";
      titleEl.textContent = produto.name;

      btn.append(fig, metaRow, titleEl);

      if (state.tamanho !== "todos") {
        const stockTag = document.createElement("span");
        stockTag.className = "card-stock-tag mono";
        stockTag.textContent = `Tam. ${state.tamanho} em stock`;
        btn.append(stockTag);
      }

      card.append(btn);
      return card;
    })
  );
}

/* Ficha do Artigo (anterior / seguinte + tamanhos + adicionar) */
function obterTamanhoInicialFicha(produto) {
  if (state.tamanho !== "todos" && produto.sizes[state.tamanho] === true) {
    return state.tamanho;
  }
  const disponiveis = Object.entries(produto.sizes).filter(([, ok]) => ok);
  if (disponiveis.length === 1) {
    return disponiveis[0][0];
  }
  return "";
}

function limparFeedbackFicha() {
  const wrap = document.getElementById("produto-feedback-wrap");
  wrap.hidden = true;
  wrap.classList.remove("is-error");
  document.getElementById("produto-feedback").textContent = "";
  document.getElementById("btn-feedback-selecao").hidden = true;
}

function atualizarBotaoAdicionarFicha(produto) {
  const btn = document.getElementById("btn-adicionar-selecao");
  const temStock = Object.values(produto.sizes).some(Boolean);
  if (!temStock) {
    btn.disabled = true;
    btn.textContent = "Artigo esgotado";
    return;
  }
  btn.disabled = false;
  if (state.tamanhoAtivoFicha) {
    btn.textContent = `Adicionar — Tam. ${state.tamanhoAtivoFicha} · ${formatarEuros(produto.priceCents)}`;
  } else {
    btn.textContent = "Adicionar à seleção";
  }
}

function renderizarFichaArtigo(productId) {
  const produto = obterProduto(productId);
  if (!produto) return;

  const lista = obterProdutosFiltrados();
  const idx = lista.findIndex((p) => p.id === productId);
  const totalLista = lista.length;

  state.produtoAbertoId = productId;
  state.tamanhoAtivoFicha = obterTamanhoInicialFicha(produto);

  document.getElementById("produto-indice").textContent = idx >= 0 ? `${idx + 1} / ${totalLista}` : "1 / 1";
  document.getElementById("btn-prod-anterior").disabled = totalLista <= 1;
  document.getElementById("btn-prod-seguinte").disabled = totalLista <= 1;

  document.getElementById("produto-foto-ficheiro").textContent = produto.imageFile;
  document.getElementById("produto-foto-nota").textContent = `4:5 · ${produto.photoNote}`;
  document.getElementById("produto-categoria").textContent = produto.category;
  document.getElementById("produto-ref-topo").textContent = produto.ref;
  document.getElementById("produto-titulo").textContent = produto.name;
  document.getElementById("produto-preco").textContent = formatarEuros(produto.priceCents);
  document.getElementById("produto-composicao").textContent = produto.composition;
  document.getElementById("produto-cuidados").textContent = produto.care;
  document.getElementById("produto-ref-spec").textContent = produto.ref;

  document.getElementById("produto-tam-estado").textContent = state.tamanhoAtivoFicha
    ? `— ${state.tamanhoAtivoFicha}`
    : "";

  const tamanhosWrap = document.getElementById("produto-tamanhos");
  let temEsgotado = false;

  tamanhosWrap.replaceChildren(
    ...Object.entries(produto.sizes).map(([tam, disponivel]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "size-btn";
      btn.textContent = tam;
      btn.dataset.sheetSize = tam;

      if (!disponivel) {
        temEsgotado = true;
        btn.disabled = true;
        btn.setAttribute("aria-label", `Tamanho ${tam} — esgotado`);
        btn.title = "Esgotado";
      } else {
        const ativo = state.tamanhoAtivoFicha === tam;
        btn.classList.toggle("is-selected", ativo);
        btn.setAttribute("aria-pressed", String(ativo));
        btn.setAttribute("aria-label", `Tamanho ${tam} — stock disponível`);
      }
      return btn;
    })
  );

  document.getElementById("produto-legenda-esgotado").hidden = !temEsgotado;

  const msgPeca = [
    `Olá. Tenho uma dúvida sobre o artigo [${produto.ref}] ${produto.name} (${formatarEuros(produto.priceCents)}).`,
    state.tamanhoAtivoFicha ? `Tamanho em vista: ${state.tamanhoAtivoFicha}` : "Tamanho em vista: ",
    "Questão: "
  ].join("\n");
  document.getElementById("link-wa-peca").href =
    `https://wa.me/${LOJA.whatsappNumber}?text=${encodeURIComponent(msgPeca)}`;

  limparFeedbackFicha();
  atualizarBotaoAdicionarFicha(produto);
  document.getElementById("produto-scroll-body").scrollTop = 0;
}

function abrirFichaArtigo(productId, triggerEl) {
  ultimoTriggerProduto = triggerEl || document.activeElement;
  renderizarFichaArtigo(productId);
  document.getElementById("drawer-produto").hidden = false;
  sincronizarScrollFundo();
  document.getElementById("btn-fechar-produto").focus();
}

function fecharFichaArtigo(restaurarFoco = true) {
  const drawer = document.getElementById("drawer-produto");
  if (drawer.hidden) return;
  drawer.hidden = true;
  state.produtoAbertoId = null;
  sincronizarScrollFundo();
  if (restaurarFoco && ultimoTriggerProduto && typeof ultimoTriggerProduto.focus === "function") {
    ultimoTriggerProduto.focus();
  }
}

function navegarFichaArtigo(direcao) {
  const lista = obterProdutosFiltrados();
  if (lista.length <= 1 || !state.produtoAbertoId) return;
  const idx = lista.findIndex((p) => p.id === state.produtoAbertoId);
  const novoIdx = idx === -1 ? 0 : (idx + direcao + lista.length) % lista.length;
  renderizarFichaArtigo(lista[novoIdx].id);
}

/* Gaveta lateral de Seleção */
function abrirGavetaSelecao(triggerEl) {
  ultimoTriggerSelecao = triggerEl || document.getElementById("btn-abrir-selecao");
  renderizarSelecao();
  document.getElementById("drawer-selecao").hidden = false;
  document.getElementById("btn-abrir-selecao").setAttribute("aria-expanded", "true");
  sincronizarScrollFundo();
  document.getElementById("btn-fechar-selecao").focus();
}

function fecharGavetaSelecao(restaurarFoco = true) {
  const drawer = document.getElementById("drawer-selecao");
  if (drawer.hidden) return;
  drawer.hidden = true;
  document.getElementById("btn-abrir-selecao").setAttribute("aria-expanded", "false");
  sincronizarScrollFundo();
  if (restaurarFoco && ultimoTriggerSelecao && typeof ultimoTriggerSelecao.focus === "function") {
    ultimoTriggerSelecao.focus();
  }
}

/* Gestão da Seleção e cálculo de portes */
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

function atualizarContadores() {
  const totalUnidades = state.selecao.reduce((acc, item) => acc + item.qty, 0);
  document.getElementById("contador-selecao-topo").textContent = String(totalUnidades);
  document.getElementById("selecao-contador-drawer").textContent = String(totalUnidades);
}

function renderizarSelecao() {
  atualizarContadores();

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

        const top = document.createElement("div");
        top.className = "item-top";

        const info = document.createElement("div");
        const title = document.createElement("p");
        title.className = "item-title";
        title.textContent = produto.name;
        const meta = document.createElement("p");
        meta.className = "item-meta mono";
        meta.textContent = `${produto.ref} · Tam. ${item.size} · ${formatarEuros(produto.priceCents)}`;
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

function adicionarDaFicha() {
  const produto = obterProduto(state.produtoAbertoId);
  if (!produto) return;

  const wrap = document.getElementById("produto-feedback-wrap");
  const msg = document.getElementById("produto-feedback");
  const btnVer = document.getElementById("btn-feedback-selecao");
  const tamanho = state.tamanhoAtivoFicha;

  if (!tamanho || produto.sizes[tamanho] !== true) {
    wrap.hidden = false;
    wrap.classList.add("is-error");
    msg.textContent = "Selecione primeiro um tamanho disponível.";
    btnVer.hidden = true;
    return;
  }

  const key = `${produto.id}__${tamanho}`;
  const existente = state.selecao.find((item) => item.key === key);
  if (existente) {
    existente.qty += 1;
  } else {
    state.selecao.push({ key, productId: produto.id, size: tamanho, qty: 1 });
  }

  limparErroGenerico("erro-selecao");
  renderizarSelecao();

  wrap.hidden = false;
  wrap.classList.remove("is-error");
  msg.textContent = `Adicionado (${tamanho}) à seleção.`;
  btnVer.hidden = false;
  btnVer.textContent = `Ver seleção (${state.selecao.reduce((acc, i) => acc + i.qty, 0)})`;
}

/* Modal: Guia de tamanhos */
function abrirGuiaTamanhos(triggerEl) {
  ultimoTriggerGuia = triggerEl || document.activeElement;
  document.getElementById("modal-guia").hidden = false;
  sincronizarScrollFundo();
  document.getElementById("btn-fechar-guia").focus();
}

function fecharGuiaTamanhos() {
  const modal = document.getElementById("modal-guia");
  if (modal.hidden) return;
  modal.hidden = true;
  sincronizarScrollFundo();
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
    document.getElementById("btn-explorar-vazio").focus();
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
  // Filtros horizontais
  document.getElementById("filtro-categorias").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-filter-cat]");
    if (!btn) return;
    state.categoria = btn.dataset.filterCat;
    renderizarCatalogo();
  });

  document.getElementById("filtro-tamanhos").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-filter-size]");
    if (!btn) return;
    state.tamanho = btn.dataset.filterSize;
    renderizarCatalogo();
  });

  const limparFiltros = () => {
    state.categoria = "todas";
    state.tamanho = "todos";
    renderizarCatalogo();
  };

  document.getElementById("btn-limpar-filtros").addEventListener("click", limparFiltros);
  document.getElementById("btn-reset-vazio").addEventListener("click", limparFiltros);

  // Abrir ficha a partir do cartão compacto
  document.getElementById("grelha-catalogo").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-open-product]");
    if (!btn) return;
    abrirFichaArtigo(btn.dataset.openProduct, btn);
  });

  // Controlos da Ficha do Artigo
  document.getElementById("btn-prod-anterior").addEventListener("click", () => navegarFichaArtigo(-1));
  document.getElementById("btn-prod-seguinte").addEventListener("click", () => navegarFichaArtigo(1));
  document.getElementById("btn-fechar-produto").addEventListener("click", () => fecharFichaArtigo(true));
  document.getElementById("drawer-produto").addEventListener("click", (e) => {
    if (e.target.id === "drawer-produto") fecharFichaArtigo(true);
  });

  document.getElementById("produto-tamanhos").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-sheet-size]");
    if (!btn || btn.disabled) return;

    const produto = obterProduto(state.produtoAbertoId);
    if (!produto) return;

    state.tamanhoAtivoFicha = btn.dataset.sheetSize;
    document.getElementById("produto-tam-estado").textContent = `— ${state.tamanhoAtivoFicha}`;

    document.querySelectorAll("#produto-tamanhos .size-btn").forEach((b) => {
      const ativo = b.dataset.sheetSize === state.tamanhoAtivoFicha;
      b.classList.toggle("is-selected", ativo);
      b.setAttribute("aria-pressed", String(ativo));
    });

    const msgPeca = [
      `Olá. Tenho uma dúvida sobre o artigo [${produto.ref}] ${produto.name} (${formatarEuros(produto.priceCents)}).`,
      `Tamanho em vista: ${state.tamanhoAtivoFicha}`,
      "Questão: "
    ].join("\n");
    document.getElementById("link-wa-peca").href =
      `https://wa.me/${LOJA.whatsappNumber}?text=${encodeURIComponent(msgPeca)}`;

    limparFeedbackFicha();
    atualizarBotaoAdicionarFicha(produto);
  });

  document.getElementById("btn-adicionar-selecao").addEventListener("click", adicionarDaFicha);
  document.getElementById("btn-feedback-selecao").addEventListener("click", () => {
    fecharFichaArtigo(false);
    abrirGavetaSelecao(document.getElementById("btn-abrir-selecao"));
  });

  // Gaveta de Seleção
  document.getElementById("btn-abrir-selecao").addEventListener("click", (e) => abrirGavetaSelecao(e.currentTarget));
  document.getElementById("btn-fechar-selecao").addEventListener("click", () => fecharGavetaSelecao(true));
  document.getElementById("drawer-selecao").addEventListener("click", (e) => {
    if (e.target.id === "drawer-selecao") fecharGavetaSelecao(true);
  });
  document.getElementById("btn-explorar-vazio").addEventListener("click", () => {
    fecharGavetaSelecao(false);
    document.getElementById("catalogo").scrollIntoView({ behavior: "smooth", block: "start" });
  });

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

  // Guia de tamanhos (modal sobreposto)
  document.querySelectorAll("[data-open-size-guide]").forEach((btn) => {
    btn.addEventListener("click", () => abrirGuiaTamanhos(btn));
  });
  document.getElementById("btn-fechar-guia").addEventListener("click", fecharGuiaTamanhos);
  document.getElementById("modal-guia").addEventListener("click", (e) => {
    if (e.target.id === "modal-guia") fecharGuiaTamanhos();
  });

  // Atalhos de teclado: Escape fecha a camada superior; setas navegam artigos na ficha
  document.addEventListener("keydown", (e) => {
    const modalGuia = document.getElementById("modal-guia");
    const gavetaSelecao = document.getElementById("drawer-selecao");
    const fichaProduto = document.getElementById("drawer-produto");

    if (e.key === "Escape") {
      if (!modalGuia.hidden) fecharGuiaTamanhos();
      else if (!gavetaSelecao.hidden) fecharGavetaSelecao(true);
      else if (!fichaProduto.hidden) fecharFichaArtigo(true);
      return;
    }

    const focoEmCampo = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName);
    if (!fichaProduto.hidden && modalGuia.hidden && gavetaSelecao.hidden && !focoEmCampo) {
      if (e.key === "ArrowLeft") navegarFichaArtigo(-1);
      if (e.key === "ArrowRight") navegarFichaArtigo(1);
    }
  });

  // Formulário de reserva / encomenda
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
  renderizarCatalogo();
  sincronizarModalidade();
  ligarEventos();
});