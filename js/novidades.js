/* Frases que se revezam na abertura da página inicial.
   COMO ATUALIZAR: edite esta lista. Só entra novidade conferida em fonte oficial (Base Tributária / boletim).
   - h: título; a palavra entre *asteriscos* fica dourada.
   - ate: último dia em que a frase aparece (AAAA-MM-DD). Depois disso some sozinha. null = sem prazo.
   - fonte: link oficial (o selo acima do título vira link para ele).
   - Base conferida em: 11/11/2026 (boletim). */
window.NOVIDADES = [
  { tag: "Gades Assessoria", h: "Imposto pago a mais *volta* para o caixa.",
    p: "Assessoria tributária para empresas e grupos econômicos.",
    link: ["#servicos", "Ver serviços"], img: "grupos.jpg", ate: null, fonte: null },

  { tag: "Reforma Tributária · EC 132/2023", h: "PIS e COFINS acabam em *2027.*",
    p: "Em 01/01/2027 a CBS entra no lugar. O saldo de créditos continua valendo.",
    link: ["reforma-tributaria.html", "Ver o calendário"], img: "cidade.jpg", ate: "2026-12-31",
    fonte: "https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc132.htm" },

  { tag: "Prazo · Portaria RFB 742/2026", h: "Transação: adesão até *30/12.*",
    p: "Editais RFB 9 e 10, para débitos em discussão administrativa.",
    link: ["regularizacao-fiscal.html", "Entender a transação"], img: "regularizacao.jpg", ate: "2026-12-30",
    fonte: "https://www.in.gov.br/web/dou/-/portaria-rfb-n-742-de-27-de-outubro-de-2026-741172556" },

  { tag: "Receita Federal · Operação Fármacos II", h: "R$ 1,8 bi em créditos *incompatíveis.*",
    p: "Medicamentos: a Receita orienta retificar ou cancelar pedidos indevidos até 20/01/2027.",
    link: ["regularizacao-fiscal.html", "Ver o que fazer"], img: "documentos.jpg", ate: "2027-01-20",
    fonte: "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/novembro/operacao-farmacos-ii-rfb-identifica-r-1-8-bilhao-em-creditos-farmaceuticos-incompativeis-e-orienta-contribuintes-a-regularizacao-ate-20-01-2027" },

  { tag: "STJ · Tema de Relevância 1.483 · 09/11/2026", h: "Perse: processos *suspensos* no país.",
    p: "O STJ vai decidir se o benefício, previsto até fevereiro de 2027, podia acabar antes.",
    link: ["#contato", "Falar com o time"], img: "justica.jpg", ate: null,
    fonte: "https://www.stj.jus.br/sites/portalp/Paginas/Comunicacao/Noticias/2026/09112026-Primeira-Secao-reconhece-relevancia-e-suspende-processos-sobre-revogacao-antecipada-do-beneficio-fiscal-do-Perse-.aspx" },

  { tag: "SC Cosit 219/2026", h: "CPRB: retenção de *3,5%*, não 11%.",
    p: "Na cessão de mão de obra por empresa optante pela CPRB, de 2025 a 2027.",
    link: ["#contato", "Conferir minha empresa"], img: "equipe.jpg", ate: "2027-12-31",
    fonte: "https://normasinternet2.receita.fazenda.gov.br/api/consulta-externa/ato/154465/visao/multivigente" },

  { tag: "IN RFB 2.346/2026", h: "Corrigir *sem multa* de mora.",
    p: "Autorregularização para empresas com Selo Confia ou Sintonia que recebem a Comunicação da Receita.",
    link: ["regularizacao-fiscal.html", "Ver como funciona"], img: "leitura.jpg", ate: null,
    fonte: "https://www.in.gov.br/web/dou/-/instrucao-normativa-rfb-n-2.346-de-13-de-outubro-de-2026-741177416" },
];
