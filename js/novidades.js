/* Frases que se revezam na abertura da página inicial (ideal: 3 ou 4).
   COMO ATUALIZAR: edite a lista NOVIDADES. Só entra informação conferida em fonte oficial (Base Tributária / boletim).
   - h: título; a palavra entre *asteriscos* fica dourada.
   - ate: último dia em que a frase aparece (AAAA-MM-DD). Depois disso some sozinha. null = sem prazo.
   - fonte: link oficial (o selo acima do título vira link para ele).
   - novo: true mostra o selo "Novidade" (só para decisão ou norma recente).
   - Base conferida em: 11/11/2026 (boletim).
   RESERVA (no fim do arquivo): frases conferidas, mas de nicho. Para usar, mova para a lista principal. */
window.NOVIDADES = [
  { tag: "Recuperação de tributos · diagnóstico sem custo", h: "O imposto pago a mais *é da sua empresa.*", cta: "Quero saber quanto",
    p: "Revisamos os últimos 5 anos e recuperamos o que sua empresa pagou a mais.",
    link: ["#creditos", "Onde está o crédito"], img: "recuperacao.jpg", ate: null, fonte: null },

  { tag: "STF · Tema 118 · 21/10/2026", h: "ISS fora do *PIS e da COFINS.*", cta: "Verificar minha empresa",
    p: "O STF decidiu que o ISS não entra na base do PIS e da COFINS. Os efeitos ainda podem ser limitados.",
    link: ["artigo-iss-pis-cofins.html", "Entender a decisão"], img: "justica.jpg", ate: null, novo: true,
    fonte: "https://noticias.stf.jus.br/postsnoticias/stf-decide-que-iss-nao-integra-base-de-calculo-do-pis-e-da-cofins/" },

  { tag: "Prazo de 5 anos · CTN, art. 168", h: "Todo mês, um mês de crédito *se perde.*", cta: "Começar o diagnóstico",
    p: "O direito de pedir de volta o imposto pago a mais acaba em 5 anos.",
    link: ["artigo-prazo-5-anos.html", "Entender o prazo"], img: "mesa-trabalho.jpg", ate: null,
    fonte: "https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm" },

  { tag: "Folha · STF e STJ", h: "Contribuição sobre a folha *paga a mais.*", cta: "Revisar minha folha",
    p: "Salário-maternidade, aviso prévio indenizado e os 15 primeiros dias de afastamento por doença não têm contribuição patronal.",
    link: ["artigo-folha-inss.html", "Ver o que gera crédito"], img: "equipe.jpg", ate: null,
    fonte: "https://portal.stf.jus.br/jurisprudenciaRepercussao/tema.asp?num=72" },
];

window.NOVIDADES_RESERVA = [
  { tag: "Reforma Tributária · EC 132/2023", h: "PIS e COFINS acabam em *2027.*",
    p: "Em 01/01/2027 a CBS entra no lugar. O saldo de créditos continua valendo.",
    link: ["reforma-tributaria.html", "Ver o calendário"], img: "cidade.jpg", ate: "2026-12-31",
    fonte: "https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc132.htm" },
  { tag: "Prazo · Portaria RFB 742/2026", h: "Transação: adesão até *30/12.*",
    p: "Editais RFB 9 e 10, para débitos em discussão administrativa.",
    link: ["regularizacao-fiscal.html", "Entender a transação"], img: "regularizacao.jpg", ate: "2026-12-30",
    fonte: "https://normas.receita.fazenda.gov.br/sijut2consulta/link.action?idAto=154314" },

  { tag: "Receita Federal · Operação Fármacos II", h: "R$ 1,8 bi em créditos *incompatíveis.*",
    p: "Medicamentos: a Receita orienta retificar ou cancelar pedidos indevidos até 20/01/2027.",
    link: ["regularizacao-fiscal.html", "Ver o que fazer"], img: "mesa-trabalho.jpg", ate: "2027-01-20",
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
    link: ["regularizacao-fiscal.html", "Ver como funciona"], img: "reuniao.jpg", ate: null,
    fonte: "https://normas.receita.fazenda.gov.br/sijut2consulta/link.action?idAto=154367" },
];
