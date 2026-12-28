/* =========================================================
   ESTANDE · LIVROS À VENDA
   Este é o único arquivo que muda no dia a dia.

   Preço: troca o número em "preco".
   Tirar um livro do ar: apaga o bloco { ... } dele.
   Marcar na mão: status: "reservado" ou status: "vendido".
   Preço ainda não definido: preco: null (aparece "A combinar").
   Mais de uma foto: fotos: 3, com img/ID-2-1000.webp e img/ID-3-1000.webp.
   Sem foto ainda: fotos: 0.
   Livro novo: copia um bloco, troca o "id" (único, sem espaço
   nem acento) e põe as fotos em img/ID-480.webp e img/ID-1000.webp.
   ========================================================= */
window.ESTANTE = {
  // WhatsApp que recebe as reservas (55 + DDD + número, só dígitos)
  whatsapp: "5551999442176",

  // Link /exec da planilha de reservas. Vazio: o pedido vai só pelo
  // WhatsApp e a página não bloqueia o livro para os outros.
  reservas: "",

  // Formas de entrega. "cidade: true" pede a cidade do comprador.
  entregas: [
    { id: "retirar", nome: "Retirar em mãos" },
    { id: "correio", nome: "Receber pelo correio", nota: "frete combinado depois, no WhatsApp", cidade: true }
  ],

  secoes: [
    { id: "bebidas", nome: "Cerveja e cozinha", livros: [
      { id: "1001-cervejas", titulo: "1001 cervejas para beber antes de morrer", autor: "Adrian Tierney-Jones", preco: 50,
        descricao: "Guia ilustrado com cervejas do mundo todo, rótulo por rótulo.",
        estado: "Muito bom", detalhe: "Marcas leves de manuseio na capa." },
      { id: "a-mesa-do-mestre-cervejeiro", titulo: "A mesa do mestre-cervejeiro", autor: "Garrett Oliver", preco: 50,
        descricao: "Estilos de cerveja e como combinar cada um com comida. Editora Senac.",
        estado: "Muito bom", detalhe: "Desgaste mínimo nos cantos." },
      { id: "larousse-da-cerveja", titulo: "Larousse da cerveja", autor: "Ronaldo Morado", preco: 40,
        descricao: "História, estilos e cultura da cerveja, em capa dura.",
        estado: "Muito bom", detalhe: "Pequena falha no dourado do título." },
      { id: "delirium-cafe-menu", titulo: "Delirium Café: menu 2012-2013", autor: "Delirium Café, Bruxelas", preco: 40,
        descricao: "Cardápio do bar belga com 2004 cervejas, recorde no Guinness. Para colecionador.",
        estado: "Com marcas de uso", detalhe: "Bordas e cantos gastos." },
      { id: "500-cervejas", titulo: "500 cervejas", autor: "Zak Avery", preco: 15,
        descricao: "Seleção de 500 rótulos do mundo, em formato quadrado. Editora Marco Zero.",
        estado: "Como novo", detalhe: "Capa sem marcas visíveis." },
      { id: "guia-de-degustacao-de-cervejas", titulo: "Guia de degustação de cervejas", autor: "Editora Casa Dois", preco: 15,
        descricao: "Análise sensorial de 628 rótulos nacionais e importados. 3ª edição.",
        estado: "Bom", detalhe: "Bordas da capa gastas." },
      { id: "pequeno-livro-de-destilados", titulo: "Pequeno livro de destilados", autor: "Suzamara Santos", preco: 12,
        descricao: "Guia de bolso sobre destilados, para consulta rápida. Editora Verus.",
        estado: "Bom", detalhe: "Vinco na capa, junto à lombada." },
      { id: "dona-benta", titulo: "Dona Benta: comer bem", autor: "Companhia Editora Nacional", preco: 28,
        descricao: "O clássico da cozinha brasileira. Edição especial completa, revista e ampliada.",
        estado: "Com marcas de uso", detalhe: "Manchas na capa e cantos gastos." },
      { id: "anonymus-gourmet", titulo: "Anonymus Gourmet: novas receitas", autor: "J. A. Pinheiro Machado", preco: 10,
        descricao: "Receitas do Anonymus Gourmet em edição de bolso. L&PM, 15ª edição.",
        estado: "Muito bom", detalhe: "Marcas leves de manuseio." }
    ]},
    { id: "literatura", nome: "Literatura", livros: [
      { id: "a-elegancia-do-ourico", titulo: "A elegância do ouriço", autor: "Muriel Barbery", preco: 35,
        descricao: "A zeladora culta e a menina genial de um prédio rico em Paris. Companhia das Letras.",
        estado: "Como novo", detalhe: "Capa sem marcas visíveis." },
      { id: "historias-extraordinarias", titulo: "Histórias extraordinárias", autor: "Edgar Allan Poe", preco: 25,
        descricao: "Contos de terror e mistério em capa dura preta com gravação dourada.",
        estado: "Muito bom", detalhe: "Dourado levemente gasto." },
      { id: "mitologia-grega-e-romana", titulo: "Mitologia grega e romana", autor: "Ediouro", preco: 20,
        descricao: "Deuses, heróis e lendas da Antiguidade em edição de bolso antiga.",
        estado: "Bom", detalhe: "Bordas gastas pelo tempo." },
      { id: "assassinato-no-campo-de-golfe", titulo: "Assassinato no campo de golfe", autor: "Agatha Christie", preco: 10,
        descricao: "Hercule Poirot investiga um crime na França. Coleção Supertítulos.",
        estado: "Muito bom", detalhe: "Marcas leves de manuseio." },
      { id: "expresso-do-oriente", titulo: "Expresso do Oriente", autor: "Graham Greene", preco: 10,
        descricao: "Suspense e espionagem entre passageiros do trem para Istambul. Coleção Supertítulos.",
        estado: "Muito bom", detalhe: "Desgaste leve na borda da capa." },
      { id: "a-carta-roubada", titulo: "A carta roubada", autor: "Edgar Allan Poe", preco: 10,
        descricao: "Contos de crime e mistério com o detetive Dupin. L&PM Pocket.",
        estado: "Muito bom", detalhe: "Um pontinho de mancha na capa." },
      { id: "o-codigo-da-vinci", titulo: "O código Da Vinci", autor: "Dan Brown", preco: 10,
        descricao: "Um assassinato no Louvre e uma caça a símbolos pela Europa. Editora Sextante.",
        estado: "Com marcas de uso", detalhe: "Vincos na capa e cantos gastos." }
    ]},
    { id: "imagem", nome: "Música e imagem", livros: [
      { id: "o-uso-das-cores", titulo: "O uso das cores", autor: "Cris Peter", preco: 140,
        descricao: "Teoria e prática da cor por uma colorista de quadrinhos. Difícil de achar.",
        estado: "Como novo", detalhe: "Capa sem marcas visíveis." },
      { id: "tudo-sobre-fotografia", titulo: "Tudo sobre fotografia", autor: "Juliet Hacking", preco: 70,
        descricao: "História da fotografia contada por movimentos, autores e imagens.",
        estado: "Bom", detalhe: "Cantos levemente gastos." },
      { id: "fotografia-digital-masterclass", titulo: "Fotografia digital masterclass", autor: "Tom Ang", preco: 35,
        descricao: "Técnicas avançadas de fotografia e edição, em capa dura. Alta Books.",
        estado: "Muito bom", detalhe: "Marcas leves de manuseio." },
      { id: "o-livro-dos-mortos-do-rock", titulo: "O livro dos mortos do rock", autor: "David Comfort", preco: 28,
        descricao: "Vida e morte de Hendrix, Janis, Morrison, Elvis, Lennon, Cobain e Garcia.",
        estado: "Muito bom", detalhe: "Marcas leves nas bordas." },
      { id: "kurt-cobain", titulo: "Kurt Cobain: a construção do mito", autor: "Charles R. Cross", preco: 22,
        descricao: "O impacto de Cobain na música e na cultura, 20 anos depois da morte dele.",
        estado: "Muito bom", detalhe: "Desgaste mínimo num canto." }
    ]},
    { id: "negocios", nome: "Dinheiro e trabalho", livros: [
      { id: "o-valor-do-amanha", titulo: "O valor do amanhã", autor: "Eduardo Giannetti", preco: 10,
        descricao: "Ensaio sobre os juros: o que custa antecipar e o que rende esperar.",
        estado: "Muito bom", detalhe: "Marcas leves nas bordas." },
      { id: "investimentos", titulo: "Investimentos", autor: "Mauro Halfeld", preco: 10,
        descricao: "Como administrar melhor o dinheiro, comprar imóvel e planejar o futuro.",
        estado: "Com marcas de uso", detalhe: "Capa amarelada, com manchas." },
      { id: "gerencia-financeira", titulo: "Gerência financeira para micro e pequenas empresas", autor: "Antonio de Sousa", preco: 10,
        descricao: "Manual simplificado para quem toca o próprio negócio. Campus e Sebrae.",
        estado: "Bom", detalhe: "Vincos e pequenas manchas na capa." },
      { id: "lider-24-horas", titulo: "Líder 24 horas por dia", autor: "Maria de Lourdes F. Machado", preco: 10,
        descricao: "Ferramentas básicas para desenvolver a liderança. Editora Best Seller.",
        estado: "Muito bom", detalhe: "Marcas leves nos cantos." },
      { id: "mantenha-o-seu-cerebro-vivo", titulo: "Mantenha o seu cérebro vivo", autor: "Lawrence C. Katz e Manning Rubin", preco: 10,
        descricao: "83 exercícios para a memória e a agilidade mental. Editora Sextante.",
        estado: "Como novo", detalhe: "Capa sem marcas visíveis." }
    ]},
    { id: "revistas", nome: "Revistas e quadrinhos", lotes: true, livros: [
      { id: "computer-arts-colecao", titulo: "Computer Arts Brasil: coleção com 77 revistas", autor: "Editora Europa, 2007 a 2013", preco: 450, fotos: 3,
        descricao: "Da edição 2 à 75, mais 3 edições especiais. Design, ilustração, tipografia e 3D. Vendida só completa.",
        estado: "Bom", detalhe: "Algumas têm etiquetas de papel marcando as páginas." },
      { id: "showbizz-colecao", titulo: "Showbizz: lote com 15 revistas", autor: "Edições de 1995, 96, 97, 99 e 2000", preco: 180, fotos: 1,
        descricao: "Green Day, Kiss, Raimundos, Max Cavalera, Chili Peppers e Renato Russo nas capas. Vendido só completo.",
        estado: "Bom", detalhe: "Marcas de uso nas capas, mais visíveis na do Renato Russo." },
      { id: "guitar-player-colecao", titulo: "Guitar Player: lote com 13 revistas", autor: "Edições de 1996, 98, 99, 2003, 2005 e 2006", preco: 90, fotos: 1,
        descricao: "Edição brasileira, com transcrições, lições de técnica e testes de equipamento. Vendido só completo.",
        estado: "Bom", detalhe: "Marcas de manuseio nas capas." },
      { id: "pato-donald-1984", titulo: "Pato Donald: edição especial de aniversário + fac-símile do nº 1", autor: "Editora Abril, 1984", preco: 80, fotos: 4,
        descricao: "O especial de 148 páginas com o suplemento que veio junto: a reprodução de O Pato Donald nº 1, de julho de 1950.",
        estado: "Bom", detalhe: "Papel amarelado nas bordas. O nº 1 é fac-símile de 1984, não o original de 1950." },
      { id: "national-geographic-colecao", titulo: "National Geographic: coleção de revistas", autor: "Quantidade e edições a confirmar", preco: null, fotos: 0,
        descricao: "Coleção vendida completa. Chama no WhatsApp para saber as edições e o valor.",
        estado: "A confirmar", detalhe: "Fotos em breve." }
    ]}
  ]
};
