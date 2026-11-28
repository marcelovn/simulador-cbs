import { formatRateUnits } from "./money";
import {
  CONFIG_AS_OF,
  pisCofinsCumulativo,
  pisCofinsNaoCumulativo,
  SOURCES,
  taxConfig,
  type SourceLink,
} from "./tax-config";

const reference = formatRateUnits(taxConfig.cbsReferenceRate);
const biennium = formatRateUnits(taxConfig.cbsReferenceRate - taxConfig.cbsBienniumCut);
const testRate = formatRateUnits(taxConfig.cbsTestRate2026);
const fazendaEstimate = formatRateUnits(taxConfig.ministerioFazendaEstimate2024);
const cumulative = formatRateUnits(pisCofinsCumulativo());
const nonCumulative = formatRateUnits(pisCofinsNaoCumulativo());
const pisCumulative = formatRateUnits(taxConfig.pisCumulativo);
const cofinsCumulative = formatRateUnits(taxConfig.cofinsCumulativo);
const pisNonCumulative = formatRateUnits(taxConfig.pisNaoCumulativo);
const cofinsNonCumulative = formatRateUnits(taxConfig.cofinsNaoCumulativo);

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; id: string; text: string }
  | { type: "ul"; items: string[] }
  | { type: "note"; text: string }
  | { type: "table"; caption: string; headers: string[]; rows: string[][] };

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface Article {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  blocks: ArticleBlock[];
  sourceIds: string[];
  faq: ArticleFaq[];
}

const publishedAt = CONFIG_AS_OF;

export const articles: Article[] = [
  {
    slug: "o-que-e-a-cbs",
    title: "O que é a CBS",
    description:
      "A Contribuição sobre Bens e Serviços é o tributo federal da reforma que substitui o PIS e a Cofins. Veja incidência, base de cálculo e o que ela não é.",
    publishedAt,
    updatedAt: publishedAt,
    sourceIds: ["ec132", "lc214", "fazenda"],
    faq: [
      {
        question: "A CBS é um imposto ou uma contribuição?",
        answer:
          "É uma contribuição social federal, prevista no art. 195, V, da Constituição, com a redação da Emenda Constitucional 132/2023. Quem cobra é a União. O IBS, criado pela mesma emenda, é o imposto de estados, municípios e Distrito Federal.",
      },
      {
        question: "A CBS entra no preço por dentro?",
        answer:
          "Não. O montante da CBS e do IBS não integra a própria base de cálculo (LC 214/2025, art. 12, § 2º, I). O tributo é destacado por fora do valor da operação.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "A CBS, Contribuição sobre Bens e Serviços, é o tributo federal criado pela reforma tributária do consumo. Ela incide sobre operações com bens e com serviços, no mercado interno e na importação, e foi desenhada para ser não cumulativa: o que a empresa paga nas entradas vira crédito, quando a lei admite o crédito.",
      },
      {
        type: "p",
        text: "A Emenda Constitucional nº 132, de 20 de dezembro de 2023, colocou a CBS na Constituição. A Lei Complementar nº 214, de 16 de janeiro de 2025, regulamentou a incidência, a base, os créditos, as reduções e o cronograma. Este texto resume o desenho geral. O simulador da página inicial aplica só a conta de uma operação, com as premissas que você escolher.",
      },
      {
        type: "h2",
        id: "o-que-ela-substitui",
        text: "O que a CBS substitui",
      },
      {
        type: "p",
        text: "A CBS toma o lugar do PIS/Pasep e da Cofins. O Ministério da Fazenda descreve 2026 como ano de teste e 2027 como o início da cobrança pela alíquota cheia, com a extinção do PIS e da Cofins. O IPI, o ICMS e o ISS seguem outro calendário e não são a CBS. O IBS é o tributo de estados e municípios. O Imposto Seletivo incide sobre bens e serviços prejudiciais à saúde ou ao meio ambiente e também não entra nesta conta.",
      },
      {
        type: "h2",
        id: "como-incide",
        text: "Como a CBS incide",
      },
      {
        type: "p",
        text: "A base é o valor da operação (art. 12 da LC 214/2025), salvo regra própria de regime específico. Entram no valor, por exemplo, juros, frete cobrado na operação e tributos suportados pelo fornecedor que a lei não mande excluir. Ficam de fora a própria CBS, o IBS, o IPI e, de 2026 a 2032, o PIS, a Cofins, o ICMS e o ISS.",
      },
      {
        type: "p",
        text: "Na prática, a CBS é “por fora”. Se a operação vale R$ 1.000,00 e a alíquota efetiva é 10%, a CBS é R$ 100,00 sobre esses R$ 1.000,00. O tributo não é recalculado por dentro do preço, como acontece hoje com o ICMS em muitas operações.",
      },
      {
        type: "h2",
        id: "credito",
        text: "Crédito não é automático em toda despesa",
      },
      {
        type: "p",
        text: "O regime regular permite apropriar crédito de CBS nas aquisições usadas na atividade, nas regras dos arts. 47 e seguintes. Operação imune, isenta, com alíquota zero, diferida ou suspensa não gera crédito para quem compra (art. 49). Já quem vende com alíquota zero mantém os créditos das etapas anteriores (art. 52). Uso pessoal e algumas hipóteses legais também travam o crédito.",
      },
      {
        type: "note",
        text: "O simulador mostra o débito de uma operação. Ele não monta a apuração do mês e não abate crédito de estoque, insumo, serviço ou ativo.",
      },
      {
        type: "h2",
        id: "quem-paga",
        text: "Quem está no regime regular",
      },
      {
        type: "p",
        text: "Quem não opta pelo Simples Nacional nem pelo MEI fica no regime regular da CBS e do IBS (art. 41, § 1º). Optante do Simples ou do MEI segue as regras do seu regime (§ 2º). A empresa do Simples pode optar por apurar IBS e CBS pelo regime regular (§ 3º). Essa escolha muda crédito, destaque e o que continua dentro do DAS. O artigo sobre CBS no Simples Nacional detalha o ponto.",
      },
      {
        type: "p",
        text: "Há ainda regimes específicos, com base de cálculo própria: combustíveis, serviços financeiros, planos de saúde, operações com bens imóveis e outros. A alíquota geral, mesmo reduzida, não descreve esses casos. O simulador não os cobre.",
      },
    ],
  },
  {
    slug: "aliquota-da-cbs",
    title: "Alíquota da CBS",
    description: `A CBS de 2026 é ${testRate} por lei. De 2027 em diante a referência ainda depende do Senado. Veja o cálculo do TCU de ${reference} e o corte de 0,1 ponto em 2027 e 2028.`,
    publishedAt,
    updatedAt: publishedAt,
    sourceIds: ["lc214", "tcu", "senado", "fazenda", "mf-nota"],
    faq: [
      {
        question: `Os ${reference} do TCU já são a alíquota que a empresa paga?`,
        answer: `Não. O TCU calculou ${reference} como alíquota de referência e afirmou que esse percentual não corresponde, necessariamente, ao que será cobrado. O Senado fixa a referência por resolução. Em 2027 e 2028 a LC 214 ainda reduz 0,1 ponto percentual. Com a estimativa atual, o regime geral desses anos fica em ${biennium}, antes de qualquer redução setorial.`,
      },
      {
        question: `Por que se falava em ${fazendaEstimate}?`,
        answer: `Em julho de 2024 o Ministério da Fazenda publicou uma simulação de alíquotas de referência: CBS de ${fazendaEstimate} e IBS de 17,7%, somando 26,5%. Era um exercício para o desenho da lei, não o cálculo do TCU para 2027. Este simulador usa o número mais recente do TCU e deixa os ${fazendaEstimate} só como contexto.`,
      },
    ],
    blocks: [
      {
        type: "p",
        text: `A CBS não tem um único percentual para todos os anos. Em 2026 a alíquota está escrita na lei: ${testRate}. De 2027 a 2033, a referência é fixada pelo Senado Federal, com base em cálculo do Tribunal de Contas da União, de modo a repor a arrecadação dos tributos que a União deixa de receber. Até essa resolução, qualquer alíquota cheia é estimativa.`,
      },
      {
        type: "note",
        text: `Este site usa ${reference} como referência estimada, o cálculo aprovado pelo TCU em 28 de outubro de 2026. O número fica em um único arquivo de configuração. Quando o Senado fixar a alíquota, basta trocar esse valor.`,
      },
      {
        type: "h2",
        id: "2026",
        text: "2026: alíquota de teste",
      },
      {
        type: "p",
        text: `O art. 346 da LC 214/2025 manda cobrar a CBS, nos fatos geradores de 2026, à alíquota de ${testRate}. É percentual de lei, não projeção. O art. 348 completa o regime do ano: o valor recolhido compensa PIS e Cofins do mesmo período, ou outro tributo federal, e pode ser ressarcido. Quem cumpre as obrigações acessórias fica dispensado do recolhimento e segue pagando PIS e Cofins por inteiro. As reduções de alíquota também valem sobre os ${testRate}. Optante do Simples Nacional não usa essa alíquota de teste.`,
      },
      {
        type: "h2",
        id: "referencia",
        text: "A referência de 2027 em diante",
      },
      {
        type: "p",
        text: `O art. 14 separa as competências: a União fixa a alíquota da CBS; estados e municípios fixam a do IBS. Na transição, o art. 349 entrega ao Senado a fixação da alíquota de referência da CBS para 2027 a 2033, a partir de cálculo do TCU. Em 28 de outubro de 2026 o TCU aprovou ${reference} para essa referência e um redutor de 44,2% em determinadas compras da administração pública. O próprio tribunal registrou que ${reference} é referência e não é, necessariamente, o percentual cobrado do contribuinte.`,
      },
      {
        type: "p",
        text: "O Senado tinha até 15 de dezembro de 2026 para fixar a alíquota do ano seguinte, no calendário divulgado com o cálculo. Se a resolução atrasar além do marco do art. 349, § 2º, a lei prevê o uso temporário das alíquotas calculadas pelo TCU, com vigência da resolução do Senado a partir do segundo mês seguinte à fixação. Enquanto a resolução não está publicada, o simulador deixa claro que o percentual cheio é estimativa.",
      },
      {
        type: "h2",
        id: "bienio",
        text: "O corte de 0,1 ponto em 2027 e 2028",
      },
      {
        type: "p",
        text: `O art. 347 determina que, de 1º de janeiro de 2027 a 31 de dezembro de 2028, a alíquota da CBS seja a fixada nos termos do art. 14, reduzida em 0,1 ponto percentual. Com a referência de ${reference}, o regime geral fica em ${biennium}. Nas operações com alíquota reduzida, esse corte é proporcional à redução (art. 347, § 1º, I). A exceção expressa são os combustíveis do regime específico dos arts. 172 a 180.`,
      },
      {
        type: "p",
        text: `De 2029 a 2033 o simulador volta à referência cheia de ${reference}, porque o art. 347 se limita ao biênio. Essa referência, na lei, é recalculada ao longo da transição. Repetir ${reference} em todos esses anos é uma simplificação consciente, documentada na metodologia, até cada resolução anual existir.`,
      },
      {
        type: "h2",
        id: "efetiva",
        text: "Alíquota padrão não é a de toda operação",
      },
      {
        type: "p",
        text: "Sobre a alíquota do ano ainda incidem redução de 30%, redução de 60% ou alíquota zero, quando a operação se enquadra. Trinta por cento de redução deixam 70% da alíquota; sessenta por cento deixam 40%. Alíquota zero não depende do percentual de referência: o resultado da operação é zero. O enquadramento olha o bem ou o serviço na lei, não o nome fantasia da empresa.",
      },
    ],
  },
  {
    slug: "cronograma-da-reforma-2026-2033",
    title: "Cronograma da reforma tributária de 2026 a 2033",
    description:
      "O que muda em cada ano da transição da CBS, do PIS/Cofins, do IPI, do ICMS e do ISS, segundo a EC 132/2023, a LC 214/2025 e o Ministério da Fazenda.",
    publishedAt,
    updatedAt: publishedAt,
    sourceIds: ["ec132", "lc214", "fazenda"],
    faq: [
      {
        question: "Em que ano o PIS e a Cofins acabam?",
        answer:
          "Em 2027, quando a CBS passa a ser cobrada pela alíquota cheia. Em 2026 os dois sistemas convivem: a CBS é de teste e o PIS e a Cofins continuam devidos.",
      },
      {
        question: "2029 já é o fim do ICMS e do ISS?",
        answer:
          "Não. De 2029 a 2032 o ICMS e o ISS vão sendo reduzidos, enquanto o IBS aumenta. A extinção do ICMS, do ISS e do IPI está prevista para 2033.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "A transição do consumo começa em 2026 e termina em 2033. Há um calendário curto para a CBS, que substitui PIS e Cofins já em 2027, e um calendário mais longo para o IBS, que assume aos poucos o lugar do ICMS e do ISS. O Ministério da Fazenda resume os dois movimentos na página oficial sobre a transição. A tabela abaixo segue essa descrição e os artigos 343 a 348 da LC 214/2025.",
      },
      {
        type: "table",
        caption: "CBS na transição. IBS, ICMS, ISS e IPI aparecem só como contexto: o simulador não os calcula.",
        headers: ["Ano", "CBS", "PIS e Cofins", "Contexto que esta conta não inclui"],
        rows: [
          [
            "2026",
            `${testRate} de teste`,
            "Continuam",
            "IBS estadual de 0,1%. CBS recolhida compensa tributo federal ou pode ser dispensada.",
          ],
          [
            "2027",
            `Referência menos 0,1 p.p. (estimativa ${biennium})`,
            "Extintos",
            "IPI zerado, salvo Zona Franca de Manaus. Começa o Imposto Seletivo. IBS de 0,05% estadual e 0,05% municipal.",
          ],
          [
            "2028",
            `Mesma regra do biênio (estimativa ${biennium})`,
            "Extintos",
            "IBS segue em 0,1% no total. A referência da CBS de 2028 será recalculada.",
          ],
          [
            "2029",
            `Referência cheia (estimativa ${reference})`,
            "Extintos",
            "ICMS e ISS reduzidos em 10%, com aumento correspondente do IBS.",
          ],
          [
            "2030",
            `Referência (estimativa ${reference})`,
            "Extintos",
            "Redução de 20% do ICMS e do ISS.",
          ],
          [
            "2031",
            `Referência (estimativa ${reference})`,
            "Extintos",
            "Redução de 30% do ICMS e do ISS.",
          ],
          [
            "2032",
            `Referência (estimativa ${reference})`,
            "Extintos",
            "Redução de 40% do ICMS e do ISS.",
          ],
          [
            "2033",
            `Referência (estimativa ${reference})`,
            "Extintos",
            "ICMS, ISS e IPI extintos. IBS em vigência integral.",
          ],
        ],
      },
      {
        type: "h2",
        id: "teste",
        text: "2026 é teste, não é a carga nova",
      },
      {
        type: "p",
        text: `A CBS de ${testRate} e o IBS estadual de 0,1% servem para calibrar sistemas e documentos fiscais. O valor, se recolhido, compensa PIS, Cofins ou outro tributo federal. O cumprimento das obrigações acessórias dispensa o recolhimento. Tratar ${testRate} como “imposto a mais”, sem ler o art. 348, exagera o efeito de caixa do ano.`,
      },
      {
        type: "h2",
        id: "2027",
        text: "2027 concentra a troca federal",
      },
      {
        type: "p",
        text: "É o ano em que a CBS assume o espaço do PIS e da Cofins e em que o IPI cai a zero, com a exceção da Zona Franca de Manaus. O Imposto Seletivo também nasce nesse momento, em bens e serviços específicos. O IBS ainda é uma alíquota simbólica: 0,05% do estado e 0,05% do município (art. 344). Quem olha só a CBS enxerga a troca federal, não a carga cheia da reforma.",
      },
      {
        type: "h2",
        id: "ibs",
        text: "De 2029 a 2033 a transição é do ICMS e do ISS",
      },
      {
        type: "p",
        text: "O Ministério da Fazenda descreve a redução das alíquotas de ICMS e ISS em 10% em 2029, 20% em 2030, 30% em 2031 e 40% em 2032, com o IBS subindo na mesma medida. Em 2033 o modelo novo vale por inteiro e ICMS, IPI e ISS se extinguem. As alíquotas de referência do IBS serão fixadas pelo Senado para 2029 a 2033. Este site não estima esse imposto.",
      },
      {
        type: "note",
        text: "Durante toda a transição o Senado revisita as referências para manter a carga, nos termos da emenda e da lei complementar. Um percentual gravado em 2026 não é promessa para 2033.",
      },
    ],
  },
  {
    slug: "cbs-e-pis-cofins",
    title: "CBS e PIS/Cofins: o que a troca muda",
    description: `Compare a CBS com o PIS/Cofins cumulativo de ${cumulative} e o não cumulativo de ${nonCumulative}. Veja por que o débito bruto não é o recolhimento do mês.`,
    publishedAt,
    updatedAt: publishedAt,
    sourceIds: ["lc214", "fazenda", "lei9715", "lei9718", "lei10637", "lei10833"],
    faq: [
      {
        question: "Lucro Presumido paga 3,65% e Lucro Real paga 9,25%?",
        answer: `Em regra, sim: Lucro Presumido no cumulativo (${pisCumulative} de PIS e ${cofinsCumulative} de Cofins) e Lucro Real no não cumulativo (${pisNonCumulative} e ${cofinsNonCumulative}). Há receitas monofásicas, substituição e exceções. A alíquota do débito também não é o que sobra depois do crédito.`,
      },
      {
        question: "A CBS de 2027 é simplesmente mais alta que 9,25%?",
        answer: `A alíquota estimada do regime geral em 2027, ${biennium}, fica acima dos ${nonCumulative} do débito não cumulativo. Isso não fecha a comparação. A base muda, o crédito da CBS é mais amplo do que o do PIS/Cofins em várias despesas, e o ICMS deixa de compor o preço aos poucos. Sem a folha de entradas da empresa, a diferença de alíquota não é a diferença de caixa.`,
      },
    ],
    blocks: [
      {
        type: "p",
        text: "PIS e Cofins são as contribuições federais que a CBS substitui a partir de 2027. Hoje elas têm dois regimes de alíquota que o simulador usa como comparação. Os percentuais são os de lei. O que muda de uma empresa para outra é o crédito, a base e o enquadramento, não a aritmética dos 3,65% ou dos 9,25%.",
      },
      {
        type: "h2",
        id: "aliquotas-atuais",
        text: "As alíquotas de hoje",
      },
      {
        type: "ul",
        items: [
          `Cumulativo: PIS de ${pisCumulative} (Lei nº 9.715/1998) e Cofins de ${cofinsCumulative} (Lei nº 9.718/1998). Juntos, ${cumulative}. Em regra, é o regime de quem está no Lucro Presumido. Não há crédito amplo de entradas.`,
          `Não cumulativo: PIS de ${pisNonCumulative} (Lei nº 10.637/2002, art. 2º) e Cofins de ${cofinsNonCumulative} (Lei nº 10.833/2003, art. 2º). Juntos, ${nonCumulative}. Em regra, é o regime de quem está no Lucro Real. O crédito existe, mas a lista legal é mais estreita do que a da CBS.`,
        ],
      },
      {
        type: "p",
        text: "As próprias leis do não cumulativo afastam, em regra, as empresas do Lucro Presumido (Lei nº 10.637/2002, art. 8º, e Lei nº 10.833/2003, art. 10). “Em regra” importa: receita financeira, monofásico de combustíveis e de medicamentos, zona franca e outros tratamentos não cabem numa alíquota só. O simulador avisa isso e não tenta cobrir cada exceção.",
      },
      {
        type: "h2",
        id: "convivencia",
        text: "Em 2026 os tributos convivem",
      },
      {
        type: "p",
        text: `A CBS de ${testRate} não apaga o PIS e a Cofins. O art. 348 diz o contrário: o recolhimento da CBS compensa esses tributos, e a dispensa de recolher a CBS deixa o PIS e a Cofins intactos. Comparar ${testRate} com ${cumulative} como se um substituísse o outro, em 2026, lê o ano de teste ao contrário.`,
      },
      {
        type: "h2",
        id: "depois-de-2027",
        text: "A partir de 2027 a comparação é de débito bruto",
      },
      {
        type: "p",
        text: `Com a extinção do PIS e da Cofins, a pergunta útil passa a ser outra: quanto desta operação geraria de CBS, e quanto geraria hoje de PIS/Cofins. O simulador responde as duas contas sobre a mesma base e mostra a diferença. Se a CBS estimada é maior, a linha diz “a mais”; se é menor, “a menos”.`,
      },
      {
        type: "p",
        text: "Essa diferença é honesta só como débito da operação. Ela não é o efeito no caixa. Três motivos:",
      },
      {
        type: "ul",
        items: [
          "No Lucro Real, o PIS/Cofins não cumulativo já se abate de créditos. Olhar só os 9,25% superestima o que a empresa recolhe hoje.",
          "A CBS também dá crédito, em regra mais largo. O débito da venda sem as compras do período superestima a CBS a recolher.",
          "Até 2032, PIS, Cofins, ICMS e ISS não integram a base da CBS (art. 12, § 2º, V). Uma base “limpa” e uma receita bruta cheia de tributos antigos não são o mesmo número. O campo do simulador pede o valor da operação já sem esses tributos.",
        ],
      },
      {
        type: "note",
        text: "Por isso o resultado serve para a conversa com o contador, não para alterar preço ou provisão sem olhar a cadeia de crédito da empresa.",
      },
    ],
  },
  {
    slug: "cbs-no-simples-nacional",
    title: "CBS no Simples Nacional",
    description:
      "No Simples, IBS e CBS ficam no DAS, salvo opção pelo regime regular. Em 2026 a alíquota de teste não se aplica. O simulador não calcula o DAS.",
    publishedAt,
    updatedAt: publishedAt,
    sourceIds: ["lc214", "simples-manual", "fazenda"],
    faq: [
      {
        question: "A empresa do Simples vai pagar a CBS por fora do DAS?",
        answer:
          "Só se optar por isso. A regra da LC 214/2025 é o contrário: optante do Simples fica nas regras do Simples (art. 41, § 2º). A opção pelo regime regular de IBS e CBS é facultativa (§ 3º) e, segundo o manual da Receita Federal, tira esses dois tributos do documento de arrecadação único.",
      },
      {
        question: "Quem fica no DAS perde crédito?",
        answer:
          "O optante que recolhe IBS e CBS pelo Simples não apropria crédito desses tributos nas próprias compras (art. 47, § 9º, I). O adquirente sujeito ao regime regular pode creditar o montante equivalente ao pago por meio do Simples (inciso II). As duas regras convivem: uma limita a empresa do Simples, a outra não zera o crédito de quem compra dela.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "A CBS não chega ao Simples Nacional como uma alíquota solta em cima do faturamento. A LC 214/2025 preserva o regime e, ao mesmo tempo, abre uma porta para apurar IBS e CBS pelo regime regular. Misturar as duas hipóteses é o erro mais comum ao ler um simulador feito para o regime geral.",
      },
      {
        type: "h2",
        id: "regra",
        text: "A regra e a opção",
      },
      {
        type: "p",
        text: "O art. 41 separa os caminhos. Quem não é optante do Simples nem do MEI está no regime regular. Optante do Simples ou do MEI fica nas regras do seu regime. O optante do Simples pode escolher apurar e recolher IBS e CBS pelo regime regular, nos termos da LC 123/2006. Nessa escolha, a parcela desses tributos sai do regime único.",
      },
      {
        type: "p",
        text: "O manual da Receita Federal sobre a opção pelo regime regular explica o efeito prático: no padrão, IBS e CBS são apurados dentro do Simples e recolhidos em DAS; quem quiser recolher por fora precisa optar pelo regime regular. A opção tem janela e vale para o semestre seguinte. Para o primeiro semestre de 2027, o manual fixou prazo excepcional de 1º de setembro a 30 de outubro de 2026. Este site não faz a opção por ninguém e não guarda dados da empresa.",
      },
      {
        type: "h2",
        id: "2026-simples",
        text: "2026 não usa a alíquota de teste",
      },
      {
        type: "p",
        text: `O art. 348, III, “c”, é direto: as alíquotas de teste de 2026 não se aplicam às operações de optante pelo Simples Nacional. Destacar ${testRate} numa nota de empresa do Simples, como se fosse devida, não segue a lei. O simulador, nesse caso, mostra o percentual só como referência do regime regular e diz que ele não se aplica.`,
      },
      {
        type: "h2",
        id: "das",
        text: "Por que o simulador não calcula o DAS",
      },
      {
        type: "p",
        text: "O DAS junta tributos e muda com o anexo, a faixa de receita bruta acumulada e, em anexos sujeitos ao fator R, a folha de salários. A CBS, quando fica dentro do Simples, é uma parcela dessa conta, não a alíquota de referência da União. Publicar um “percentual de CBS do Simples” único seria inventar precisão. A partir de 2027, quem permanece no DAS vê neste site uma referência do regime regular, identificada como referência, e o aviso de que o boleto não é esse número.",
      },
      {
        type: "h2",
        id: "hibrido",
        text: "Regime regular dentro do Simples",
      },
      {
        type: "p",
        text: "Quem opta passa a calcular a CBS como no regime regular: base do art. 12, alíquota do ano, reduções se a operação fizer jus, e crédito nas regras gerais. O restante do DAS não desaparece. IRPJ, CSLL, CPP e o que mais continuar no regime único seguem na guia, sem IBS e CBS. A comparação com 3,65% ou 9,25% também não é a parcela antiga do DAS: o Simples nunca destacou PIS e Cofins nessas alíquotas cheias.",
      },
      {
        type: "p",
        text: "A opção costuma interessar a quem vende para empresas do regime regular e precisa oferecer crédito cheio, ou a quem tem muita entrada com CBS. Ela custa apuração, documento fiscal e o risco de recolher por fora o que antes vinha numa alíquota efetiva menor. Não é uma escolha universal. O art. 41, § 5º, ainda restringe a saída do regime regular quando houve ressarcimento de crédito no ano corrente ou no anterior.",
      },
      {
        type: "note",
        text: "MEI permanece nas regras do MEI (art. 41, § 2º). O simulador não calcula a guia do MEI.",
      },
    ],
  },
  {
    slug: "reducoes-de-aliquota-da-cbs",
    title: "Reduções de alíquota da CBS",
    description:
      "Redução de 30%, de 60% e alíquota zero na LC 214/2025: quem se enquadra, o que a lei exige além do nome da atividade e como o simulador aplica o percentual.",
    publishedAt,
    updatedAt: publishedAt,
    sourceIds: ["lc214", "ec132"],
    faq: [
      {
        question: "Posso somar a redução de 30% com a de 60%?",
        answer:
          "Não, salvo previsão expressa de cumulação. O art. 7º-A da LC 214/2025, incluído pela LC 227/2026, manda aplicar alíquota zero antes das outras reduções. Entre duas reduções de alíquota, prevalece a maior quando a lei não manda cumular.",
      },
      {
        question: "A redução de 60% vale para qualquer escola ou clínica?",
        answer:
          "Não. Educação e saúde com redução de 60% são os serviços dos Anexos II e III, identificados pela NBS (arts. 129 e 130). Cantina, material e aluguel de espaço, por exemplo, não acompanham o serviço educacional. O nome da atividade no cartão do CNPJ não substitui a lista.",
      },
    ],
    blocks: [
      {
        type: "p",
        text: "A CBS do regime geral é a alíquota do ano. A LC 214/2025 abre três desvios que o simulador oferece: redução de 30%, redução de 60% e alíquota zero. Os três são percentuais sobre a alíquota, não um desconto em reais. Reduzir 60% deixa 40% da alíquota do ano. Reduzir 30% deixa 70%. Zerar deixa zero, qualquer que seja a referência.",
      },
      {
        type: "p",
        text: "Essas reduções também valem no ano de teste e no biênio 2027–2028 (arts. 348, III, “a”, e 347, § 1º). Em 2027 e 2028 o corte extra de 0,1 ponto percentual é proporcional à redução da operação. O simulador faz isso ao aplicar o percentual sobre a alíquota já ajustada do ano.",
      },
      {
        type: "h2",
        id: "trinta",
        text: "Redução de 30%: profissões com conselho",
      },
      {
        type: "p",
        text: "O art. 127 reduz em 30% o IBS e a CBS sobre serviços de profissionais que exercem atividade intelectual de natureza científica, literária ou artística, com fiscalização de conselho. A lista tem dezoito grupos: administradores; advogados; arquitetos e urbanistas; assistentes sociais; bibliotecários; biólogos; contabilistas; economistas; economistas domésticos; profissionais de educação física; engenheiros e agrônomos; estatísticos; médicos veterinários e zootecnistas; museólogos; químicos; profissionais de relações públicas; técnicos industriais; e técnicos agrícolas.",
      },
      {
        type: "p",
        text: "Pessoa física precisa prestar serviço ligado à própria habilitação. Pessoa jurídica precisa cumprir, ao mesmo tempo, os requisitos do § 1º, II: sócios pessoas físicas habilitados e fiscalizados pelo conselho; sem sócio pessoa jurídica; sem participação em outra pessoa jurídica; sem atividade estranha à habilitação dos sócios; serviços da atividade-fim prestados pelos sócios, admitidos auxiliares. A forma da sociedade e a distribuição de lucros, por si, não impedem a redução. Há regra específica para educação física prestada por pessoa jurídica (§ 3º).",
      },
      {
        type: "h2",
        id: "sessenta",
        text: "Redução de 60%: listas, não um setor inteiro",
      },
      {
        type: "p",
        text: "O art. 128 reduz em 60% as alíquotas nas operações com serviços de educação; serviços de saúde; dispositivos médicos; dispositivos de acessibilidade; medicamentos; alimentos para consumo humano; produtos de higiene e limpeza consumidos sobretudo por famílias de baixa renda; produtos agropecuários, aquícolas, pesqueiros, florestais e extrativistas in natura; insumos agropecuários e aquícolas; produções nacionais artísticas, culturais, de eventos, jornalísticas e audiovisuais; comunicação institucional; atividades desportivas; e bens e serviços ligados à soberania e à segurança nacional, da informação e cibernética.",
      },
      {
        type: "p",
        text: "Cada item tem artigo e, em geral, anexo com NCM ou NBS. Medicamentos do art. 133, por exemplo, dependem de registro na Anvisa ou de manipulação, e a redução na indústria e na importação ainda se liga ao compromisso com a União e o Comitê Gestor ou à sistemática da CMED. Alimento in natura tem definição própria no art. 137. Escolher “redução de 60%” no simulador sem conferir o anexo produz um número condicional, não um enquadramento.",
      },
      {
        type: "h2",
        id: "zero",
        text: "Alíquota zero",
      },
      {
        type: "p",
        text: "A Cesta Básica Nacional de Alimentos tem alíquota zero no art. 125, sobre os produtos do Anexo I. O art. 143 zera, observadas as definições do capítulo, dispositivos médicos, dispositivos de acessibilidade, medicamentos, produtos de cuidados básicos à saúde menstrual, produtos hortícolas, frutas e ovos, automóveis para pessoas com deficiência ou transtorno do espectro autista e para motoristas profissionais na categoria de aluguel, e serviços de ICT sem fins lucrativos. Os artigos seguintes restringem cada hipótese. Medicamento com alíquota zero não é qualquer medicamento: a redução de 60% do art. 133 convive com a alíquota zero do art. 146, cada uma no seu campo.",
      },
      {
        type: "p",
        text: "Quem fornece com alíquota zero mantém créditos das operações anteriores (art. 52). Quem adquire não se credita (art. 49). O preço pode cair e, ainda assim, o crédito de quem compra desaparece. As duas frases precisam andar juntas.",
      },
      {
        type: "h2",
        id: "conflito",
        text: "Quando mais de um benefício cabe",
      },
      {
        type: "p",
        text: "O art. 7º-A, incluído pela LC 227/2026, ordena a aplicação: primeiro a redução a zero, depois suspensão com conversão em alíquota zero, isenção, diferimento e, por último, outra redução de alíquota. Se duas reduções couberem e a lei não mandar somar, prevalece a maior. O simulador não acumula percentuais. Você escolhe um tratamento por operação.",
      },
      {
        type: "note",
        text: "Regime específico não é redução. Combustível, serviço financeiro e bem imóvel, entre outros, têm base e momento de incidência próprios. A lista de 30%, 60% e zero não os substitui.",
      },
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

export function sourcesFor(article: Article): SourceLink[] {
  return article.sourceIds
    .map((id) => SOURCES.find((source) => source.id === id))
    .filter((source): source is SourceLink => source !== undefined);
}
