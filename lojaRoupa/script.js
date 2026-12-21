(() => {
  "use strict";

  /* -----------------------------------------------------------
   * 1. CONFIGURAÇÃO (ajusta com os dados reais da loja)
   * ----------------------------------------------------------- */
  const CONFIG = {
    pastaImagens: "images_webp/",
    whatsappNumero: "351900000000", // formato internacional sem "+" nem espaços
    webhookUrl: "",                 // opcional: URL do Google Apps Script Web App
    portesValor: 4.9,
    portesGratisAPartir: 120,
    chaveStorage: "urdume_selecao_v1",
  };

  /* -----------------------------------------------------------
   * 2. AMBIENTE (Hero switcher) E FAMÍLIAS DE COR
   * ----------------------------------------------------------- */
  const HERO_SLIDES = [
    {
      imagem: "ambiente/loja-01.webp",
      alt: "Charriot com peças neutras no espaço Urdume em Guimarães",
      legenda: "Espaço Urdume · Seleção da estação",
    },
    {
      imagem: "ambiente/loja-03.webp",
      alt: "Interior luminoso e arara de seleção sazonal",
      legenda: "Interior · Curadoria outono/inverno",
    },
    {
      imagem: "ambiente/loja-04.webp",
      alt: "Paleta de sobretudos e malhas em tons neutros",
      legenda: "Paleta · Lã, algodão e tons sóbrios",
    },
  ];

  const CORES_FILTRO = [
    { id: "beringela", label: "Beringela", hex: "#47272e" },
    { id: "oliva", label: "Oliva", hex: "#4e5347" },
    { id: "cacau", label: "Cacau", hex: "#5a4a3f" },
    { id: "taupe", label: "Taupe & Cinza", hex: "#8a857b" },
    { id: "aveia", label: "Aveia & Claros", hex: "#e2d8c8" },
  ];

  const LABEL_COR = Object.fromEntries(CORES_FILTRO.map((c) => [c.id, c]));

  /* -----------------------------------------------------------
   * 3. CATEGORIAS
   * ----------------------------------------------------------- */
  const CATEGORIAS = [
    { id: "todos", label: "Todos" },
    { id: "gabardina", label: "Gabardina" },
    { id: "casaco-la", label: "Casaco de lã" },
    { id: "casaco-curto", label: "Casaco curto" },
    { id: "camisola", label: "Camisola" },
    { id: "camisa", label: "Camisa" },
    { id: "calcas", label: "Calças" },
    { id: "saia", label: "Saia plissada" },
    { id: "cachecol", label: "Cachecol" },
    { id: "cinto", label: "Cinto" },
  ];

  const LABEL_CATEGORIA = Object.fromEntries(CATEGORIAS.map((c) => [c.id, c.label]));

  /* -----------------------------------------------------------
   * 4. CATÁLOGO (40 fotografias mapeadas a partir de images_webp/)
   * ----------------------------------------------------------- */
  const CATALOGO = [
    // --- Gabardinas ---
    {
      id: "URD-001", nome: "Gabardina Clássica Taupe", categoria: "gabardina", corGrupo: "taupe",
      imagem: "sobretudo-03.webp", cor: "#8a857b", corNome: "Taupe pedra", preco: 148,
      etiqueta: "Destaque", corte: "Corte direito com cinto ajustável",
      composicao: "65% algodão, 35% poliéster repelente à água", cuidados: "Limpeza a seco recomendada",
      descricao: "Gabardina comprida de trespasse duplo com lapela ampla e presilhas nos punhos.",
      stock: { XS: 1, S: 2, M: 3, L: 2, XL: 1 }
    },
    {
      id: "URD-002", nome: "Gabardina Longa Areia", categoria: "gabardina", corGrupo: "aveia",
      imagem: "sobretudo-05.webp", cor: "#cfc4b0", corNome: "Bege areia", preco: 152,
      etiqueta: "", corte: "Ligeiramente ampla",
      composicao: "68% algodão orgânico, 32% poliamida", cuidados: "Limpeza a seco recomendada",
      descricao: "Silhueta leve e luminosa em sarja bege com fecho de botões em contraste.",
      stock: { XS: 1, S: 3, M: 2, L: 2, XL: 0 }
    },
    {
      id: "URD-003", nome: "Gabardina Cruzada Camel", categoria: "gabardina", corGrupo: "aveia",
      imagem: "sobretudo-06.webp", cor: "#c2b399", corNome: "Camel suave", preco: 156,
      etiqueta: "Novidade", corte: "Fluido com cinto na cintura",
      composicao: "70% algodão, 30% poliéster técnico", cuidados: "Limpeza a seco recomendada",
      descricao: "Gabardina de meia-estação em tom camel quente com forro acetinado.",
      stock: { XS: 0, S: 2, M: 3, L: 2, XL: 1 }
    },

    // --- Casacos de lã / Sobretudos ---
    {
      id: "URD-004", nome: "Sobretudo de Lã Café", categoria: "casaco-la", corGrupo: "beringela",
      imagem: "sobretudo-01.webp", cor: "#463336", corNome: "Café beringela", preco: 185,
      etiqueta: "", corte: "Estruturado de ombro limpo",
      composicao: "70% lã virgem, 30% poliamida", cuidados: "Limpeza a seco",
      descricao: "Sobretudo de inverno com bolsos embutidos e comprimento abaixo do joelho.",
      stock: { XS: 1, S: 2, M: 2, L: 1, XL: 1 }
    },
    {
      id: "URD-005", nome: "Sobretudo de Lã Beringela", categoria: "casaco-la", corGrupo: "beringela",
      imagem: "sobretudo-02.webp", cor: "#47272e", corNome: "Beringela profundo", preco: 189,
      etiqueta: "Destaque", corte: "Direito de trespasse simples",
      composicao: "75% lã, 25% poliamida reciclada", cuidados: "Limpeza a seco",
      descricao: "Peça assinatura da coleção em lã densa beringela, quente e intemporal.",
      stock: { XS: 1, S: 2, M: 3, L: 2, XL: 1 }
    },
    {
      id: "URD-006", nome: "Sobretudo de Lã Oliva", categoria: "casaco-la", corGrupo: "oliva",
      imagem: "sobretudo-04.webp", cor: "#42403a", corNome: "Oliva escuro", preco: 179,
      etiqueta: "", corte: "Direito",
      composicao: "65% lã, 35% poliéster", cuidados: "Limpeza a seco",
      descricao: "Acabamento escovado discreto e abertura traseira para maior mobilidade.",
      stock: { XS: 0, S: 2, M: 2, L: 2, XL: 1 }
    },
    {
      id: "URD-007", nome: "Sobretudo de Lã Cacau", categoria: "casaco-la", corGrupo: "cacau",
      imagem: "sobretudo-07.webp", cor: "#5a5048", corNome: "Cacau taupe", preco: 182,
      etiqueta: "", corte: "Descontraído",
      composicao: "70% lã, 30% poliamida", cuidados: "Limpeza a seco",
      descricao: "Sobretudo leve de linha vertical, pensado para sobrepor malhas grossas.",
      stock: { XS: 1, S: 2, M: 2, L: 1, XL: 0 }
    },

    // --- Casacos curtos ---
    {
      id: "URD-008", nome: "Casaco Curto com Cinto", categoria: "casaco-curto", corGrupo: "oliva",
      imagem: "casaco-01.webp", cor: "#787266", corNome: "Verde-taupe", preco: 118,
      etiqueta: "Novidade", corte: "Cintura marcada",
      composicao: "62% algodão, 38% nylon", cuidados: "Lavar a frio ou limpeza a seco",
      descricao: "Versão curta da gabardina clássica, prática para uso diário.",
      stock: { XS: 1, S: 3, M: 2, L: 2, XL: 1 }
    },
    {
      id: "URD-009", nome: "Casaco Estruturado Antracite", categoria: "casaco-curto", corGrupo: "taupe",
      imagem: "casaco-02.webp", cor: "#484846", corNome: "Cinzento antracite", preco: 124,
      etiqueta: "", corte: "Boxy estruturado",
      composicao: "58% lã, 42% poliéster", cuidados: "Limpeza a seco",
      descricao: "Gola subida e fecho oculto em tecido encorpado de textura subtil.",
      stock: { XS: 1, S: 2, M: 3, L: 1, XL: 1 }
    },

    // --- Camisolas ---
    {
      id: "URD-010", nome: "Camisola Malha Fina Noite", categoria: "camisola", corGrupo: "azul",
      imagem: "camisola-01.webp", cor: "#25303c", corNome: "Azul-noite", preco: 64,
      etiqueta: "", corte: "Regular",
      composicao: "80% lã merino, 20% poliamida", cuidados: "Lavar à mão em água fria",
      descricao: "Malha suave de gola redonda com acabamento canelado nos punhos.",
      stock: { XS: 2, S: 3, M: 4, L: 2, XL: 1 }
    },
    {
      id: "URD-011", nome: "Camisola Expresso", categoria: "camisola", corGrupo: "cacau",
      imagem: "camisola-02.webp", cor: "#3a2e2c", corNome: "Castanho expresso", preco: 68,
      etiqueta: "", corte: "Regular",
      composicao: "100% lã merino extrafina", cuidados: "Lavar à mão, secar na horizontal",
      descricao: "Textura macia e colarinho confortável para uso direto sobre a pele ou camisa.",
      stock: { XS: 1, S: 2, M: 3, L: 2, XL: 1 }
    },
    {
      id: "URD-012", nome: "Camisola Aveia", categoria: "camisola", corGrupo: "aveia",
      imagem: "camisola-03.webp", cor: "#e2d8c8", corNome: "Bege aveia", preco: 66,
      etiqueta: "Destaque", corte: "Ligeiramente ampla",
      composicao: "70% algodão, 30% lã", cuidados: "Programa delicado a 30 °C",
      descricao: "Tom neutro luminoso com ponto liso e queda descontraída.",
      stock: { XS: 2, S: 3, M: 3, L: 2, XL: 0 }
    },
    {
      id: "URD-013", nome: "Camisola Canelada Marfim", categoria: "camisola", corGrupo: "aveia",
      imagem: "camisola-04.webp", cor: "#ede6da", corNome: "Marfim cru", preco: 69,
      etiqueta: "", corte: "Regular",
      composicao: "60% algodão orgânico, 40% lã", cuidados: "Lavar a frio",
      descricao: "Malha de textura fina em cru natural com decote limpo.",
      stock: { XS: 1, S: 3, M: 2, L: 2, XL: 1 }
    },
    {
      id: "URD-014", nome: "Camisola Pedra", categoria: "camisola", corGrupo: "taupe",
      imagem: "camisola-05.webp", cor: "#85756b", corNome: "Pedra taupe", preco: 65,
      etiqueta: "", corte: "Regular",
      composicao: "80% lã, 20% nylon", cuidados: "Lavar à mão",
      descricao: "Tom cinzento-acastanhado versátil, ideal para combinar com antracite ou ganga.",
      stock: { XS: 1, S: 2, M: 3, L: 3, XL: 1 }
    },
    {
      id: "URD-015", nome: "Camisola Caxemira Rosada", categoria: "camisola", corGrupo: "taupe",
      imagem: "camisola-06.webp", cor: "#9a817c", corNome: "Taupe rosado", preco: 78,
      etiqueta: "", corte: "Regular suave",
      composicao: "85% lã merino, 15% caxemira", cuidados: "Lavar à mão em água fria",
      descricao: "Mistura leve com toque aveludado e matiz rosado discreto.",
      stock: { XS: 1, S: 2, M: 2, L: 1, XL: 0 }
    },
    {
      id: "URD-016", nome: "Camisola Camel Claro", categoria: "camisola", corGrupo: "aveia",
      imagem: "camisola-07.webp", cor: "#c1b19e", corNome: "Camel claro", preco: 66,
      etiqueta: "", corte: "Regular",
      composicao: "75% lã merino, 25% poliamida", cuidados: "Lavar à mão",
      descricao: "Essencial de meia-estação com ombro descaído subtil.",
      stock: { XS: 1, S: 2, M: 3, L: 2, XL: 1 }
    },
    {
      id: "URD-017", nome: "Camisola Malha Vinho", categoria: "camisola", corGrupo: "beringela",
      imagem: "camisola-08.webp", cor: "#4f2c36", corNome: "Bordô vinho", preco: 69,
      etiqueta: "", corte: "Regular",
      composicao: "80% lã, 20% poliamida", cuidados: "Lavar à mão",
      descricao: "Tom vinho profundo para contrastar com calças claras ou saia cinzenta.",
      stock: { XS: 1, S: 2, M: 3, L: 2, XL: 1 }
    },
    {
      id: "URD-018", nome: "Camisola Beringela", categoria: "camisola", corGrupo: "beringela",
      imagem: "camisola-09.webp", cor: "#3b242c", corNome: "Beringela escuro", preco: 72,
      etiqueta: "Novidade", corte: "Regular",
      composicao: "100% lã merino", cuidados: "Lavar à mão, secar na horizontal",
      descricao: "Acabamento mate em beringela fechado, peça-chave de camadas de inverno.",
      stock: { XS: 1, S: 3, M: 3, L: 2, XL: 1 }
    },

    // --- Camisas ---
    {
      id: "URD-019", nome: "Camisa Popelina Antracite", categoria: "camisa", corGrupo: "taupe",
      imagem: "camisa-01.webp", cor: "#373a3d", corNome: "Antracite", preco: 54,
      etiqueta: "", corte: "Direito",
      composicao: "100% algodão popelina", cuidados: "Lavar a 30 °C",
      descricao: "Camisa de abotoamento frontal discreto e punhos estruturados.",
      stock: { XS: 2, S: 3, M: 3, L: 2, XL: 1 }
    },
    {
      id: "URD-020", nome: "Camisa Algodão Cru", categoria: "camisa", corGrupo: "aveia",
      imagem: "camisa-02.webp", cor: "#e7e1d6", corNome: "Cru natural", preco: 52,
      etiqueta: "", corte: "Fluido",
      composicao: "100% algodão orgânico", cuidados: "Lavar a 30 °C",
      descricao: "Tom quente natural, fácil de usar por dentro ou solta.",
      stock: { XS: 2, S: 3, M: 4, L: 2, XL: 1 }
    },
    {
      id: "URD-021", nome: "Camisa Oxford Pedra Clara", categoria: "camisa", corGrupo: "aveia",
      imagem: "camisa-03.webp", cor: "#dedcd6", corNome: "Branco gelo", preco: 54,
      etiqueta: "", corte: "Regular",
      composicao: "100% algodão oxford", cuidados: "Lavar a 30 °C",
      descricao: "Tecido com leve textura mate e colarinho clássico.",
      stock: { XS: 1, S: 2, M: 3, L: 2, XL: 1 }
    },
    {
      id: "URD-022", nome: "Camisa Branca Essencial", categoria: "camisa", corGrupo: "aveia",
      imagem: "camisa-04.webp", cor: "#f1eee8", corNome: "Branco suave", preco: 49,
      etiqueta: "Destaque", corte: "Regular clássico",
      composicao: "100% algodão popelina", cuidados: "Lavar a 30 °C",
      descricao: "A base de qualquer coordenado, com botões de nácar sintético.",
      stock: { XS: 2, S: 4, M: 4, L: 3, XL: 2 }
    },
    {
      id: "URD-023", nome: "Camisa Sálvia", categoria: "camisa", corGrupo: "oliva",
      imagem: "camisa-05.webp", cor: "#6f7265", corNome: "Verde sálvia", preco: 56,
      etiqueta: "", corte: "Ligeiramente ampla",
      composicao: "55% algodão, 45% liocel", cuidados: "Lavar a frio",
      descricao: "Toque fresco com caimento suave em tom verde-acinzentado.",
      stock: { XS: 1, S: 2, M: 3, L: 2, XL: 0 }
    },
    {
      id: "URD-024", nome: "Camisa Ardósia", categoria: "camisa", corGrupo: "azul",
      imagem: "camisa-06.webp", cor: "#3a4149", corNome: "Azul ardósia", preco: 56,
      etiqueta: "", corte: "Regular",
      composicao: "100% algodão", cuidados: "Lavar a 30 °C",
      descricao: "Tom escuro sóbrio com acabamento fosco de fácil engomagem.",
      stock: { XS: 1, S: 2, M: 2, L: 2, XL: 1 }
    },
    {
      id: "URD-025", nome: "Camisa Azul Celeste", categoria: "camisa", corGrupo: "azul",
      imagem: "camisa-07.webp", cor: "#a6bfd1", corNome: "Azul celeste", preco: 52,
      etiqueta: "", corte: "Direito",
      composicao: "100% algodão popelina", cuidados: "Lavar a 30 °C",
      descricao: "Clássico luminoso para iluminar blazers e casacos escuros.",
      stock: { XS: 1, S: 3, M: 3, L: 2, XL: 1 }
    },
    {
      id: "URD-026", nome: "Camisa Taupe", categoria: "camisa", corGrupo: "cacau",
      imagem: "camisa-08.webp", cor: "#7e6f63", corNome: "Taupe quente", preco: 56,
      etiqueta: "", corte: "Fluido",
      composicao: "60% algodão, 40% viscose", cuidados: "Lavar a frio",
      descricao: "Caimento macio em castanho médio neutro.",
      stock: { XS: 1, S: 2, M: 2, L: 2, XL: 1 }
    },
    {
      id: "URD-027", nome: "Camisa Ameixa", categoria: "camisa", corGrupo: "beringela",
      imagem: "camisa-09.webp", cor: "#4b333a", corNome: "Ameixa escura", preco: 58,
      etiqueta: "Novidade", corte: "Regular",
      composicao: "100% algodão acetinado", cuidados: "Lavar a 30 °C",
      descricao: "Cor profunda da paleta Urdume com brilho natural discreto.",
      stock: { XS: 1, S: 2, M: 3, L: 1, XL: 1 }
    },

    // --- Calças ---
    {
      id: "URD-028", nome: "Calças de Perna Reta Carvão", categoria: "calcas", corGrupo: "taupe",
      imagem: "calcas-01.webp", cor: "#2f3235", corNome: "Cinzento carvão", preco: 74,
      etiqueta: "", corte: "Cintura média-alta, perna reta",
      composicao: "98% algodão sarja, 2% elastano", cuidados: "Lavar a 30 °C do avesso",
      descricao: "Corte direito versátil com bolsos laterais limpos.",
      stock: { XS: 1, S: 2, M: 3, L: 2, XL: 1 }
    },
    {
      id: "URD-029", nome: "Calças Alfaiataria Noite", categoria: "calcas", corGrupo: "azul",
      imagem: "calcas-02.webp", cor: "#262930", corNome: "Azul-noite escuro", preco: 79,
      etiqueta: "", corte: "Direito de vinco leve",
      composicao: "64% poliéster reciclado, 33% viscose, 3% elastano", cuidados: "Lavar a frio",
      descricao: "Queda estruturada para coordenar com camisas ou malhas finas.",
      stock: { XS: 1, S: 2, M: 2, L: 2, XL: 1 }
    },
    {
      id: "URD-030", nome: "Calças de Ganga Índigo", categoria: "calcas", corGrupo: "azul",
      imagem: "calcas-03.webp", cor: "#314c6e", corNome: "Índigo médio", preco: 72,
      etiqueta: "Destaque", corte: "Perna reta clássica",
      composicao: "99% algodão, 1% elastano", cuidados: "Lavar a frio do avesso",
      descricao: "Ganga de gramagem média sem rasgões e lavagem uniforme.",
      stock: { XS: 1, S: 3, M: 3, L: 2, XL: 1 }
    },

    // --- Saias plissadas ---
    {
      id: "URD-031", nome: "Saia Plissada Grafite", categoria: "saia", corGrupo: "taupe",
      imagem: "saia-01.webp", cor: "#454346", corNome: "Grafite", preco: 68,
      etiqueta: "", corte: "Midi plissada, cintura elástica oculta",
      composicao: "65% poliéster reciclado, 35% viscose", cuidados: "Lavar a frio, não passar as pregas",
      descricao: "Pregas definidas de movimento fluido e comprimento midi.",
      stock: { XS: 1, S: 2, M: 3, L: 1, XL: 0 }
    },
    {
      id: "URD-032", nome: "Saia Plissada Taupe", categoria: "saia", corGrupo: "taupe",
      imagem: "saia-02.webp", cor: "#6e5d58", corNome: "Taupe castanho", preco: 68,
      etiqueta: "", corte: "Midi plissada",
      composicao: "65% poliéster reciclado, 35% viscose", cuidados: "Lavar a frio",
      descricao: "Tom quente terroso pensado para botas e casacos em lã.",
      stock: { XS: 1, S: 2, M: 2, L: 2, XL: 0 }
    },
    {
      id: "URD-033", nome: "Saia Plissada Marinho", categoria: "saia", corGrupo: "azul",
      imagem: "saia-03.webp", cor: "#29313d", corNome: "Azul-marinho", preco: 68,
      etiqueta: "Novidade", corte: "Midi plissada",
      composicao: "65% poliéster reciclado, 35% viscose", cuidados: "Lavar a frio",
      descricao: "Pregas regulares em marinho profundo, fácil de vestir todo o ano.",
      stock: { XS: 1, S: 2, M: 3, L: 2, XL: 1 }
    },

    // --- Cachecóis ---
    {
      id: "URD-034", nome: "Cachecol Ameixa", categoria: "cachecol", corGrupo: "beringela",
      imagem: "cachecol-01.webp", cor: "#4e3c42", corNome: "Ameixa escuro", preco: 38,
      etiqueta: "", corte: "35 × 190 cm com franjas",
      composicao: "80% lã, 20% poliamida", cuidados: "Lavar à mão",
      descricao: "Toque macio e encorpado com franjas curtas.",
      stock: { "Único": 5 }
    },
    {
      id: "URD-035", nome: "Cachecol Malva", categoria: "cachecol", corGrupo: "taupe",
      imagem: "cachecol-02.webp", cor: "#8e6f72", corNome: "Malva taupe", preco: 38,
      etiqueta: "", corte: "35 × 190 cm com franjas",
      composicao: "80% lã, 20% poliamida", cuidados: "Lavar à mão",
      descricao: "Tom malva suave que aquece looks em cinzento ou preto.",
      stock: { "Único": 4 }
    },
    {
      id: "URD-036", nome: "Cachecol Beringela", categoria: "cachecol", corGrupo: "beringela",
      imagem: "cachecol-03.webp", cor: "#4b2e37", corNome: "Beringela", preco: 42,
      etiqueta: "Destaque", corte: "40 × 200 cm",
      composicao: "100% lã cardada", cuidados: "Lavar à mão",
      descricao: "Comprimento generoso na cor emblemática da casa.",
      stock: { "Único": 6 }
    },
    {
      id: "URD-037", nome: "Cachecol Vinho", categoria: "cachecol", corGrupo: "beringela",
      imagem: "cachecol-04.webp", cor: "#5d3039", corNome: "Vinho bordô", preco: 39,
      etiqueta: "", corte: "35 × 190 cm",
      composicao: "80% lã, 20% poliamida", cuidados: "Lavar à mão",
      descricao: "Acabamento escovado leve e queda estruturada.",
      stock: { "Único": 3 }
    },

    // --- Cintos ---
    {
      id: "URD-038", nome: "Cinto em Pele Expresso", categoria: "cinto", corGrupo: "cacau",
      imagem: "cinto-01.webp", cor: "#3a2a24", corNome: "Castanho expresso", preco: 34,
      etiqueta: "", corte: "Largura 3 cm, fivela mate",
      composicao: "100% pele bovina", cuidados: "Limpar com pano seco",
      descricao: "Cinto liso de acabamento discreto para calças ou sobrepor em sobretudos.",
      stock: { S: 2, M: 3, L: 2 }
    },
    {
      id: "URD-039", nome: "Cinto em Pele Bordô", categoria: "cinto", corGrupo: "beringela",
      imagem: "cinto-02.webp", cor: "#4f262a", corNome: "Bordô escuro", preco: 36,
      etiqueta: "", corte: "Largura 2,8 cm, fivela clássica",
      composicao: "100% pele bovina", cuidados: "Limpar com pano seco",
      descricao: "Pele encorpada em bordô profundo, subtil mas marcante.",
      stock: { S: 2, M: 2, L: 1 }
    },
    {
      id: "URD-040", nome: "Cinto em Pele Chocolate", categoria: "cinto", corGrupo: "cacau",
      imagem: "cinto-03.webp", cor: "#2c2320", corNome: "Chocolate escuro", preco: 34,
      etiqueta: "", corte: "Largura 3 cm",
      composicao: "100% pele bovina", cuidados: "Limpar com pano seco",
      descricao: "Tom escuro polivalente com fivela arredondada minimalista.",
      stock: { S: 2, M: 3, L: 2 }
    },
  ];

  /* -----------------------------------------------------------
   * 5. ESTADO E UTILITÁRIOS
   * ----------------------------------------------------------- */
  const estado = {
    categoria: "todos",
    cor: "todos",
    tamanho: "todos",
    ordenacao: "padrao",
    heroSlide: 0,
    filtrados: [...CATALOGO],
    detalheIndex: -1,
    tamanhoDetalhe: "",
    selecao: carregarSelecao(),
  };

  const $ = (sel) => document.querySelector(sel);
  const moedaFmt = new Intl.NumberFormat("pt-PT", { style: "currency", currency: "EUR" });
  const fmtPreco = (valor) => moedaFmt.format(valor);

  function esc(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[ch]));
  }

  function caminhoImg(nomeFicheiro) {
    return CONFIG.pastaImagens + nomeFicheiro;
  }

  function tamanhosDisponiveis(produto) {
    return Object.entries(produto.stock)
      .filter(([, qtd]) => qtd > 0)
      .map(([tam]) => tam);
  }

  function carregarSelecao() {
    try {
      const guardado = JSON.parse(localStorage.getItem(CONFIG.chaveStorage) || "[]");
      return Array.isArray(guardado) ? guardado : [];
    } catch {
      return [];
    }
  }

  function guardarSelecao() {
    try {
      localStorage.setItem(CONFIG.chaveStorage, JSON.stringify(estado.selecao));
    } catch {
      /* Sem suporte a armazenamento local */
    }
  }

  let toastTimer = null;
  function mostrarToast(texto) {
    const toast = $("#toast");
    toast.textContent = texto;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  /* -----------------------------------------------------------
   * 6. HERO: SLIDES DE AMBIENTE E FILTRO RÁPIDO DE COR
   * ----------------------------------------------------------- */
  function trocarHeroSlide(idx) {
    const slide = HERO_SLIDES[idx];
    if (!slide || idx === estado.heroSlide) return;
    estado.heroSlide = idx;

    const img = $("#heroImg");
    img.classList.add("is-switching");
    setTimeout(() => {
      img.src = caminhoImg(slide.imagem);
      img.alt = slide.alt;
      $("#heroLegenda").textContent = slide.legenda;
      img.classList.remove("is-switching");
    }, 120);

    document.querySelectorAll("[data-hero-slide]").forEach((btn) => {
      const ativo = Number(btn.dataset.heroSlide) === idx;
      btn.classList.toggle("is-active", ativo);
      btn.setAttribute("aria-pressed", String(ativo));
    });
  }

  function renderPaletaHero() {
    const contentor = $("#heroPalette");
    contentor.innerHTML = CORES_FILTRO.map((cor) => {
      const ativo = estado.cor === cor.id;
      return `<button type="button" class="swatch-filter-btn${ativo ? " is-active" : ""}" data-cor-filtro="${esc(cor.id)}" style="background-color:${esc(cor.hex)}" title="Filtrar por ${esc(cor.label)}" aria-label="Filtrar catálogo por ${esc(cor.label)}" aria-pressed="${ativo}"></button>`;
    }).join("");
  }

  function renderPillCorAtiva() {
    const pill = $("#filtroCorAtivo");
    if (estado.cor === "todos" || !LABEL_COR[estado.cor]) {
      pill.hidden = true;
      pill.innerHTML = "";
      return;
    }
    const info = LABEL_COR[estado.cor];
    pill.hidden = false;
    pill.innerHTML = `<i style="background-color:${esc(info.hex)}" aria-hidden="true"></i><span>Tom: ${esc(info.label)}</span><button type="button" id="btnRemoverCor" aria-label="Remover filtro de cor">×</button>`;
    $("#btnRemoverCor").addEventListener("click", () => {
      estado.cor = "todos";
      renderPaletaHero();
      aplicarFiltros();
    });
  }

  /* -----------------------------------------------------------
   * 7. RENDERIZAÇÃO DO CATÁLOGO E FILTROS
   * ----------------------------------------------------------- */
  function renderFiltrosCategoria() {
    const contentor = $("#filtrosCategoria");
    contentor.innerHTML = CATEGORIAS.map((cat) => {
      const ativo = estado.categoria === cat.id;
      return `<button type="button" class="chip${ativo ? " is-active" : ""}" role="tab" aria-selected="${ativo}" data-categoria="${esc(cat.id)}">${esc(cat.label)}</button>`;
    }).join("");
  }

  function aplicarFiltros() {
    let lista = CATALOGO.filter((p) => {
      const bateCat = estado.categoria === "todos" || p.categoria === estado.categoria;
      const bateCor = estado.cor === "todos" || p.corGrupo === estado.cor;
      const bateTam = estado.tamanho === "todos" || (p.stock[estado.tamanho] || 0) > 0;
      return bateCat && bateCor && bateTam;
    });

    if (estado.ordenacao === "preco-asc") {
      lista = [...lista].sort((a, b) => a.preco - b.preco);
    } else if (estado.ordenacao === "preco-desc") {
      lista = [...lista].sort((a, b) => b.preco - a.preco);
    } else if (estado.ordenacao === "nome") {
      lista = [...lista].sort((a, b) => a.nome.localeCompare(b.nome, "pt"));
    }

    estado.filtrados = lista;
    renderPillCorAtiva();
    renderCatalogo();
  }

  function renderCatalogo() {
    const grelha = $("#grelhaCatalogo");
    const vazio = $("#estadoVazio");
    const meta = $("#contagemResultados");

    const total = estado.filtrados.length;
    meta.textContent = total === 1 ? "1 artigo apresentado" : `${total} artigos apresentados`;

    if (total === 0) {
      grelha.innerHTML = "";
      vazio.hidden = false;
      return;
    }

    vazio.hidden = true;
    grelha.innerHTML = estado.filtrados.map((p, idx) => {
      const tamanhos = tamanhosDisponiveis(p).join(" · ");
      const badge = p.etiqueta ? `<span class="product-badge">${esc(p.etiqueta)}</span>` : "";
      const src = caminhoImg(p.imagem);
      return `
        <article class="product-card">
          <button type="button" class="product-card-trigger" data-abrir-detalhe="${idx}" aria-label="Ver ficha técnica de ${esc(p.nome)}">
            <div class="product-media" data-file="${esc(p.imagem)}">
              ${badge}
              <img src="${esc(src)}" alt="${esc(p.nome)} — ${esc(p.corNome)}" loading="lazy" decoding="async" />
              <span class="product-swatch" style="background-color:${esc(p.cor)}" title="Cor: ${esc(p.corNome)}" aria-hidden="true"></span>
            </div>
            <div class="product-info">
              <div class="product-meta-row">
                <span class="product-cat">${esc(LABEL_CATEGORIA[p.categoria] || p.categoria)}</span>
                <span class="product-ref">${esc(p.id)}</span>
              </div>
              <h3 class="product-title">${esc(p.nome)}</h3>
              <div class="product-footer">
                <span class="product-price">${fmtPreco(p.preco)}</span>
                <span class="product-sizes">${esc(tamanhos || "Esgotado")}</span>
              </div>
            </div>
          </button>
        </article>`;
    }).join("");

    grelha.querySelectorAll("img").forEach((img) => {
      img.addEventListener("error", () => {
        img.parentElement?.classList.add("is-missing");
      }, { once: true });
    });
  }

  /* -----------------------------------------------------------
   * 8. OVERLAYS, MODAL DE DETALHE E GUIA DE TAMANHOS
   * ----------------------------------------------------------- */
  function atualizarBackdrop() {
    const aberto =
      !$("#modalDetalhe").hidden ||
      !$("#modalGuia").hidden ||
      !$("#gavetaSelecao").hidden;
    $("#backdrop").hidden = !aberto;
    document.body.classList.toggle("no-scroll", aberto);
    $("#btnAbrirSelecao").setAttribute("aria-expanded", String(!$("#gavetaSelecao").hidden));
  }

  function fecharTudo() {
    $("#modalDetalhe").hidden = true;
    $("#modalGuia").hidden = true;
    $("#gavetaSelecao").hidden = true;
    atualizarBackdrop();
  }

  function abrirModalGuia() {
    $("#modalGuia").hidden = false;
    atualizarBackdrop();
  }

  function abrirDetalhePorIndice(idx) {
    if (!estado.filtrados.length) return;
    const seguro = (idx + estado.filtrados.length) % estado.filtrados.length;
    estado.detalheIndex = seguro;
    const p = estado.filtrados[seguro];

    $("#detalheRef").textContent = p.id;
    $("#detalheCategoria").textContent = LABEL_CATEGORIA[p.categoria] || p.categoria;
    $("#detalheTitulo").textContent = p.nome;
    $("#detalhePreco").textContent = fmtPreco(p.preco);
    $("#detalheSwatch").style.backgroundColor = p.cor;
    $("#detalheCorNome").textContent = p.corNome;
    $("#detalheDescricao").textContent = p.descricao;
    $("#detalheComposicao").textContent = p.composicao;
    $("#detalheCuidados").textContent = p.cuidados;
    $("#detalheCorte").textContent = p.corte;

    const img = $("#detalheImg");
    img.src = caminhoImg(p.imagem);
    img.alt = `${p.nome} — ${p.corNome}`;

    const disponiveis = tamanhosDisponiveis(p);
    estado.tamanhoDetalhe = disponiveis.includes(estado.tamanho)
      ? estado.tamanho
      : (disponiveis[0] || "");

    renderTamanhosDetalhe(p);

    const unica = estado.filtrados.length <= 1;
    $("#btnPecaAnterior").disabled = unica;
    $("#btnPecaSeguinte").disabled = unica;

    $("#modalDetalhe").hidden = false;
    atualizarBackdrop();
  }

  function renderTamanhosDetalhe(produto) {
    const contentor = $("#detalheTamanhos");
    contentor.innerHTML = Object.entries(produto.stock).map(([tam, qtd]) => {
      const ativo = tam === estado.tamanhoDetalhe;
      return `<button type="button" class="size-btn${ativo ? " is-selected" : ""}" role="radio" aria-checked="${ativo}" data-tam="${esc(tam)}"${qtd <= 0 ? " disabled" : ""}>${esc(tam)}</button>`;
    }).join("");

    const stockSel = produto.stock[estado.tamanhoDetalhe] || 0;
    const nota = $("#detalheStock");
    const btnAdd = $("#btnAdicionarSelecao");

    if (!estado.tamanhoDetalhe || stockSel <= 0) {
      nota.textContent = "Sem stock disponível neste tamanho.";
      nota.classList.add("is-low");
      btnAdd.disabled = true;
    } else if (stockSel === 1) {
      nota.textContent = "Última unidade disponível em loja.";
      nota.classList.add("is-low");
      btnAdd.disabled = false;
    } else {
      nota.textContent = `${stockSel} unidades disponíveis em loja.`;
      nota.classList.remove("is-low");
      btnAdd.disabled = false;
    }
  }

  /* -----------------------------------------------------------
   * 9. GAVETA DE SELEÇÃO, PORTES E WHATSAPP
   * ----------------------------------------------------------- */
  function abrirGaveta() {
    $("#modalDetalhe").hidden = true;
    $("#modalGuia").hidden = true;
    renderSelecao();
    $("#gavetaSelecao").hidden = false;
    atualizarBackdrop();
  }

  function obterProduto(id) {
    return CATALOGO.find((p) => p.id === id);
  }

  function adicionarASelecao(id, tamanho) {
    const p = obterProduto(id);
    if (!p) return;
    const maxStock = p.stock[tamanho] || 0;
    if (maxStock <= 0) return;

    const existente = estado.selecao.find((item) => item.id === id && item.tamanho === tamanho);
    if (existente) {
      if (existente.qtd >= maxStock) {
        mostrarToast(`Limite de stock atingido para ${p.nome} (${tamanho}).`);
        return;
      }
      existente.qtd += 1;
    } else {
      estado.selecao.push({ id, tamanho, qtd: 1 });
    }

    guardarSelecao();
    atualizarContador();
    mostrarToast(`Adicionado: ${p.nome} (${tamanho})`);
  }

  function atualizarContador() {
    const totalQtd = estado.selecao.reduce((acc, item) => acc + item.qtd, 0);
    $("#contadorSelecao").textContent = String(totalQtd);
  }

  function obterEntregaSelecionada() {
    const checked = document.querySelector('input[name="entrega"]:checked');
    return checked ? checked.value : "levantamento";
  }

  function calcularTotais() {
    const subtotal = estado.selecao.reduce((acc, item) => {
      const p = obterProduto(item.id);
      return p ? acc + p.preco * item.qtd : acc;
    }, 0);

    const modo = obterEntregaSelecionada();
    const portes = modo === "envio" && subtotal > 0 && subtotal < CONFIG.portesGratisAPartir
      ? CONFIG.portesValor
      : 0;

    return { subtotal, portes, total: subtotal + portes, modo };
  }

  function renderSelecao() {
    atualizarContador();
    const vazia = $("#gavetaVazia");
    const conteudo = $("#gavetaConteudo");

    if (estado.selecao.length === 0) {
      vazia.hidden = false;
      conteudo.hidden = true;
      return;
    }

    vazia.hidden = true;
    conteudo.hidden = false;

    $("#listaSelecao").innerHTML = estado.selecao.map((item, idx) => {
      const p = obterProduto(item.id);
      if (!p) return "";
      return `
        <li class="bag-item">
          <img class="bag-thumb" src="${esc(caminhoImg(p.imagem))}" alt="${esc(p.nome)}" />
          <div class="bag-details">
            <h3 class="bag-title">${esc(p.nome)}</h3>
            <p class="bag-sub">${esc(p.id)} · Tam. ${esc(item.tamanho)} · ${fmtPreco(p.preco)}</p>
            <div class="bag-controls">
              <div class="qty-box" aria-label="Quantidade de ${esc(p.nome)}">
                <button type="button" data-qty-delta="-1" data-idx="${idx}" aria-label="Diminuir quantidade">−</button>
                <span>${item.qtd}</span>
                <button type="button" data-qty-delta="1" data-idx="${idx}" aria-label="Aumentar quantidade">+</button>
              </div>
              <button type="button" class="bag-remove" data-remover-idx="${idx}">Remover</button>
            </div>
          </div>
        </li>`;
    }).join("");

    atualizarTotaisUI();
  }

  function atualizarTotaisUI() {
    const { subtotal, portes, total, modo } = calcularTotais();
    $("#camposMorada").hidden = modo !== "envio";
    $("#valorSubtotal").textContent = fmtPreco(subtotal);
    $("#valorPortes").textContent = portes === 0 ? "Grátis" : fmtPreco(portes);
    $("#valorTotal").textContent = fmtPreco(total);

    const aviso = $("#avisoPortes");
    if (subtotal >= CONFIG.portesGratisAPartir) {
      aviso.textContent = "Este pedido já tem envio gratuito incluído para Portugal.";
    } else {
      const falta = CONFIG.portesGratisAPartir - subtotal;
      aviso.textContent = `Faltam ${fmtPreco(falta)} para portes gratuitos (ou levanta grátis em Guimarães).`;
    }
  }

  async function enviarWebhookSeConfigurado(payload) {
    if (!CONFIG.webhookUrl) return;
    try {
      await fetch(CONFIG.webhookUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
      });
    } catch {
      /* Não bloqueia o envio pelo WhatsApp se o webhook falhar */
    }
  }

  function validarESubmeter(event) {
    event.preventDefault();
    const erroEl = $("#erroFormulario");
    erroEl.hidden = true;

    const nome = $("#campoNome").value.trim();
    const telefone = $("#campoTelefone").value.trim();
    const email = $("#campoEmail").value.trim();
    const morada = $("#campoMorada").value.trim();
    const codigoPostal = $("#campoCodigoPostal").value.trim();
    const localidade = $("#campoLocalidade").value.trim();
    const notas = $("#campoNotas").value.trim();
    const { subtotal, portes, total, modo } = calcularTotais();

    const erros = [];
    if (estado.selecao.length === 0) erros.push("A seleção está vazia.");
    if (nome.length < 2) erros.push("Indica o teu nome completo.");
    if (telefone.replace(/\D/g, "").length < 9) erros.push("Indica um número de telemóvel válido (mínimo 9 dígitos).");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) erros.push("O email indicado não parece válido.");

    if (modo === "envio") {
      if (morada.length < 6) erros.push("Indica a morada completa para envio.");
      if (!/^\d{4}-\d{3}$/.test(codigoPostal)) erros.push("Usa o formato de código postal XXXX-XXX.");
      if (localidade.length < 2) erros.push("Indica a localidade de entrega.");
    }

    if (erros.length > 0) {
      erroEl.textContent = erros[0];
      erroEl.hidden = false;
      return;
    }

    const linhasPecas = estado.selecao.map((item) => {
      const p = obterProduto(item.id);
      return `• ${item.qtd}× ${p.nome} (${p.id}, tam. ${item.tamanho}) — ${fmtPreco(p.preco * item.qtd)}`;
    });

    const resumoEntrega = modo === "envio"
      ? `Envio CTT Expresso\nMorada: ${morada}, ${codigoPostal} ${localidade}`
      : "Levantamento em loja (Guimarães)";

    const mensagem = [
      "Olá Urdume, gostaria de confirmar esta seleção:",
      "",
      ...linhasPecas,
      "",
      `Subtotal: ${fmtPreco(subtotal)}`,
      `Portes: ${portes === 0 ? "Grátis" : fmtPreco(portes)}`,
      `Total estimado: ${fmtPreco(total)}`,
      "",
      `Entrega: ${resumoEntrega}`,
      `Nome: ${nome}`,
      `Telemóvel: ${telefone}`,
      email ? `Email: ${email}` : null,
      notas ? `Notas: ${notas}` : null,
    ].filter((l) => l !== null).join("\n");

    enviarWebhookSeConfigurado({
      data: new Date().toISOString(),
      nome,
      telefone,
      email,
      modo,
      morada: modo === "envio" ? `${morada}, ${codigoPostal} ${localidade}` : "",
      notas,
      subtotal,
      portes,
      total,
      itens: estado.selecao.map((item) => {
        const p = obterProduto(item.id);
        return { id: item.id, nome: p.nome, tamanho: item.tamanho, qtd: item.qtd, preco: p.preco };
      }),
    });

    const urlWa = `https://wa.me/${CONFIG.whatsappNumero}?text=${encodeURIComponent(mensagem)}`;
    window.open(urlWa, "_blank", "noopener,noreferrer");
    mostrarToast("A abrir resumo do pedido no WhatsApp…");
  }

  /* -----------------------------------------------------------
   * 10. EVENTOS E INICIALIZAÇÃO
   * ----------------------------------------------------------- */
  function ligarEventos() {
    $("#heroSlideDots").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-hero-slide]");
      if (!btn) return;
      trocarHeroSlide(Number(btn.dataset.heroSlide));
    });

    $("#heroPalette").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cor-filtro]");
      if (!btn) return;
      const corId = btn.dataset.corFiltro;
      estado.cor = estado.cor === corId ? "todos" : corId;
      if (estado.cor !== "todos") {
        estado.categoria = "todos";
        renderFiltrosCategoria();
      }
      renderPaletaHero();
      aplicarFiltros();
      if (estado.cor !== "todos") {
        $("#catalogo").scrollIntoView({ behavior: "smooth" });
      }
    });

    $("#filtrosCategoria").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-categoria]");
      if (!btn) return;
      estado.categoria = btn.dataset.categoria;
      renderFiltrosCategoria();
      aplicarFiltros();
    });

    $("#filtroTamanho").addEventListener("change", (e) => {
      estado.tamanho = e.target.value;
      aplicarFiltros();
    });

    $("#ordenacao").addEventListener("change", (e) => {
      estado.ordenacao = e.target.value;
      aplicarFiltros();
    });

    const repor = () => {
      estado.categoria = "todos";
      estado.cor = "todos";
      estado.tamanho = "todos";
      estado.ordenacao = "padrao";
      $("#filtroTamanho").value = "todos";
      $("#ordenacao").value = "padrao";
      renderPaletaHero();
      renderFiltrosCategoria();
      aplicarFiltros();
    };
    $("#btnLimparFiltros").addEventListener("click", repor);
    $("#btnReporCatalogo").addEventListener("click", repor);

    $("#grelhaCatalogo").addEventListener("click", (e) => {
      const card = e.target.closest("[data-abrir-detalhe]");
      if (!card) return;
      abrirDetalhePorIndice(Number(card.dataset.abrirDetalhe));
    });

    $("#btnPecaAnterior").addEventListener("click", () => abrirDetalhePorIndice(estado.detalheIndex - 1));
    $("#btnPecaSeguinte").addEventListener("click", () => abrirDetalhePorIndice(estado.detalheIndex + 1));

    $("#detalheTamanhos").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-tam]");
      if (!btn || btn.disabled) return;
      estado.tamanhoDetalhe = btn.dataset.tam;
      renderTamanhosDetalhe(estado.filtrados[estado.detalheIndex]);
    });

    $("#btnAdicionarSelecao").addEventListener("click", () => {
      const p = estado.filtrados[estado.detalheIndex];
      if (!p || !estado.tamanhoDetalhe) return;
      adicionarASelecao(p.id, estado.tamanhoDetalhe);
      fecharTudo();
      abrirGaveta();
    });

    $("#btnAbrirSelecao").addEventListener("click", abrirGaveta);
    $("#btnFecharSelecao").addEventListener("click", fecharTudo);
    $("#btnExplorarDaGaveta").addEventListener("click", () => {
      fecharTudo();
      $("#catalogo").scrollIntoView({ behavior: "smooth" });
    });

    $("#btnAbrirGuia").addEventListener("click", abrirModalGuia);
    $("#btnHeroGuia").addEventListener("click", abrirModalGuia);
    $("#btnAbrirGuiaDetalhe").addEventListener("click", abrirModalGuia);

    document.querySelectorAll("[data-fechar-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        $("#" + btn.dataset.fecharModal).hidden = true;
        atualizarBackdrop();
      });
    });

    $("#backdrop").addEventListener("click", fecharTudo);

    $("#listaSelecao").addEventListener("click", (e) => {
      const btnDelta = e.target.closest("[data-qty-delta]");
      if (btnDelta) {
        const idx = Number(btnDelta.dataset.idx);
        const delta = Number(btnDelta.dataset.qtyDelta);
        const item = estado.selecao[idx];
        const p = item && obterProduto(item.id);
        if (!item || !p) return;

        const novaQtd = item.qtd + delta;
        const max = p.stock[item.tamanho] || 0;
        if (novaQtd <= 0) {
          estado.selecao.splice(idx, 1);
        } else if (novaQtd > max) {
          mostrarToast(`Apenas ${max} un. disponíveis.`);
        } else {
          item.qtd = novaQtd;
        }
        guardarSelecao();
        renderSelecao();
        return;
      }

      const btnRem = e.target.closest("[data-remover-idx]");
      if (btnRem) {
        estado.selecao.splice(Number(btnRem.dataset.removerIdx), 1);
        guardarSelecao();
        renderSelecao();
      }
    });

    document.querySelectorAll('input[name="entrega"]').forEach((radio) => {
      radio.addEventListener("change", atualizarTotaisUI);
    });

    $("#formEncomenda").addEventListener("submit", validarESubmeter);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!$("#modalGuia").hidden) {
          $("#modalGuia").hidden = true;
          atualizarBackdrop();
        } else {
          fecharTudo();
        }
      } else if (!$("#modalDetalhe").hidden && $("#modalGuia").hidden) {
        if (e.key === "ArrowLeft") abrirDetalhePorIndice(estado.detalheIndex - 1);
        if (e.key === "ArrowRight") abrirDetalhePorIndice(estado.detalheIndex + 1);
      }
    });
  }

  renderPaletaHero();
  renderFiltrosCategoria();
  aplicarFiltros();
  atualizarContador();
  ligarEventos();
})();