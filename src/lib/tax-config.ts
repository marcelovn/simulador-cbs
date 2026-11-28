/**
 * Único lugar para mudar a alíquota de referência da CBS.
 *
 * A referência ainda não foi fixada por resolução do Senado Federal.
 * O número abaixo é estimativa de trabalho: o cálculo do TCU de 28/10/2026
 * (11,3%), encaminhado ao Senado, que tinha prazo até 15/12/2026
 * (LC 214/2025, art. 349). Não é a alíquota definitiva.
 *
 * Para atualizar o site inteiro quando o Senado fixar a referência,
 * altere apenas `cbsReferenceRate`. Artigos, simulador e testes leem daqui.
 *
 * Unidade das alíquotas: milésimos de ponto percentual.
 * 1% = 1_000. 0,9% = 900. 11,3% = 11_300. 0,1 ponto percentual = 100.
 */

export const SITE_URL = "https://simuladorcbs.com.br";

export const SITE_NAME = "Simulador CBS";

export const CONFIG_AS_OF = "2026-11-28";

export const CONFIG_AS_OF_LABEL = "28 de novembro de 2026";

export const YEARS = [2026, 2027, 2028, 2029, 2030, 2031, 2032, 2033] as const;

export type Year = (typeof YEARS)[number];

export const REDUCTION_IDS = ["geral", "reducao-30", "reducao-60", "zero"] as const;

export type ReductionId = (typeof REDUCTION_IDS)[number];

export const REGIME_IDS = ["lucro-real", "lucro-presumido", "simples"] as const;

export type RegimeId = (typeof REGIME_IDS)[number];

export const SIMPLES_TREATMENTS = ["das", "regime-regular"] as const;

export type SimplesTreatment = (typeof SIMPLES_TREATMENTS)[number];

export interface TaxConfig {
  /** Alíquota de referência estimada da CBS. Troque só este campo. */
  cbsReferenceRate: number;
  /** Estimativa do Ministério da Fazenda de julho de 2024. Não entra no cálculo. */
  ministerioFazendaEstimate2024: number;
  /** LC 214/2025, art. 347. Redução de 0,1 ponto percentual em 2027 e 2028. */
  cbsBienniumCut: number;
  /** LC 214/2025, art. 346. Alíquota legal do ano de teste. */
  cbsTestRate2026: number;
  reductions: Record<ReductionId, number>;
  pisCumulativo: number;
  cofinsCumulativo: number;
  pisNaoCumulativo: number;
  cofinsNaoCumulativo: number;
}

export const taxConfig: TaxConfig = {
  cbsReferenceRate: 11_300,
  ministerioFazendaEstimate2024: 8_800,
  cbsBienniumCut: 100,
  cbsTestRate2026: 900,
  reductions: {
    geral: 0,
    "reducao-30": 30,
    "reducao-60": 60,
    zero: 100,
  },
  pisCumulativo: 650,
  cofinsCumulativo: 3_000,
  pisNaoCumulativo: 1_650,
  cofinsNaoCumulativo: 7_600,
};

export function pisCofinsCumulativo(config: TaxConfig = taxConfig): number {
  return config.pisCumulativo + config.cofinsCumulativo;
}

export function pisCofinsNaoCumulativo(config: TaxConfig = taxConfig): number {
  return config.pisNaoCumulativo + config.cofinsNaoCumulativo;
}

export function isYear(value: number): value is Year {
  return (YEARS as readonly number[]).includes(value);
}

export const REDUCTION_COPY: Record<
  ReductionId,
  { label: string; hint: string }
> = {
  geral: {
    label: "Regime geral",
    hint: "Sem redução de alíquota.",
  },
  "reducao-30": {
    label: "Redução de 30%",
    hint: "Serviços das profissões do art. 127 da LC 214/2025, se os requisitos estiverem cumpridos.",
  },
  "reducao-60": {
    label: "Redução de 60%",
    hint: "Educação, saúde, alimentos e os demais grupos do art. 128, quando a operação estiver na lista da lei.",
  },
  zero: {
    label: "Alíquota zero",
    hint: "Cesta Básica Nacional de Alimentos e outras operações zeradas, como nos arts. 125 e 143.",
  },
};

export const REGIME_COPY: Record<RegimeId, { label: string; hint: string }> = {
  "lucro-real": {
    label: "Lucro Real",
    hint: "Em regra, PIS e Cofins não cumulativos de 9,25% sobre a receita. A CBS também dá crédito de entradas, que esta conta não abate.",
  },
  "lucro-presumido": {
    label: "Lucro Presumido",
    hint: "Em regra, PIS e Cofins cumulativos de 3,65%, sem crédito. A comparação usa esse débito cheio.",
  },
  simples: {
    label: "Simples Nacional",
    hint: "IBS e CBS entram no DAS, salvo opção pelo regime regular. Não existe uma alíquota única: depende do anexo e da faixa de receita.",
  },
};

export const YEAR_NOTES: Record<Year, string> = {
  2026: "Ano de teste. A CBS de 0,9% está na lei. PIS e Cofins continuam. Quem cumpre as obrigações acessórias fica dispensado de recolher a CBS.",
  2027: "A CBS passa a valer pela referência, menos 0,1 ponto percentual. PIS e Cofins se extinguem. O IPI vai a zero, exceto produtos da Zona Franca de Manaus.",
  2028: "A CBS segue a regra do biênio 2027–2028 (art. 347). A referência de 2028 será calculada de novo; enquanto isso, o simulador repete a mesma estimativa.",
  2029: "A CBS usa a referência cheia, sem o desconto de 0,1 ponto. Começa a troca de ICMS e ISS pelo IBS, em 10%. Este simulador não calcula IBS, ICMS nem ISS.",
  2030: "A CBS permanece na referência. Na transição do IBS, ICMS e ISS são reduzidos em 20%.",
  2031: "A CBS permanece na referência. ICMS e ISS são reduzidos em 30% na transição para o IBS.",
  2032: "A CBS permanece na referência. ICMS e ISS são reduzidos em 40%. Até este ano, PIS, Cofins, ICMS e ISS ficam fora da base da CBS.",
  2033: "Regime pleno. ICMS, ISS e IPI se extinguem. O IBS também fica pleno e não entra nesta conta.",
};

export interface SourceLink {
  id: string;
  label: string;
  url: string;
}

export const SOURCES: readonly SourceLink[] = [
  {
    id: "ec132",
    label: "Emenda Constitucional nº 132, de 20 de dezembro de 2023",
    url: "https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc132.htm",
  },
  {
    id: "lc214",
    label: "Lei Complementar nº 214, de 16 de janeiro de 2025",
    url: "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm",
  },
  {
    id: "fazenda",
    label: "Ministério da Fazenda — Como será a transição para o novo modelo",
    url: "https://www.gov.br/fazenda/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria/perguntas-e-respostas/como-sera-a-transicao-para",
  },
  {
    id: "tcu",
    label: "Tribunal de Contas da União — alíquota de referência de 11,3% (28/10/2026)",
    url: "https://portal.tcu.gov.br/imprensa/noticias/tcu-calcula-aliquota-de-referencia-de-113-para-novo-tributo-sobre-consumo",
  },
  {
    id: "senado",
    label: "Senado Notícias — TCU calcula a CBS em 11,3% para 2027 (28/10/2026)",
    url: "https://www12.senado.leg.br/noticias/materias/2026/10/28/reforma-tributaria-tcu-calcula-aliquota-da-cbs-em-11-3-para-2027",
  },
  {
    id: "mf-nota",
    label: "Ministério da Fazenda — nota técnica de alíquotas (1º/07/2024)",
    url: "https://www.gov.br/fazenda/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria/regulamentacao-da-reforma-tributaria/lei-geral-do-ibs-da-cbs-e-do-imposto-seletivo/notas/nota-tecnica-aliquotas_2024-07-01_sertmf-1.pdf",
  },
  {
    id: "lei9715",
    label: "Lei nº 9.715, de 25 de novembro de 1998 (PIS de 0,65%)",
    url: "https://www.planalto.gov.br/ccivil_03/leis/l9715.htm",
  },
  {
    id: "lei9718",
    label: "Lei nº 9.718, de 27 de novembro de 1998 (Cofins de 3%)",
    url: "https://www.planalto.gov.br/ccivil_03/leis/l9718.htm",
  },
  {
    id: "lei10637",
    label: "Lei nº 10.637, de 30 de dezembro de 2002 (PIS não cumulativo de 1,65%)",
    url: "https://www.planalto.gov.br/ccivil_03/leis/2002/l10637.htm",
  },
  {
    id: "lei10833",
    label: "Lei nº 10.833, de 29 de dezembro de 2003 (Cofins não cumulativa de 7,6%)",
    url: "https://www.planalto.gov.br/ccivil_03/leis/2003/l10.833.htm",
  },
  {
    id: "simples-manual",
    label: "Receita Federal — Manual da opção pelo regime regular de IBS e CBS no Simples Nacional",
    url: "https://www8.receita.fazenda.gov.br/simplesnacional/Arquivos/manual/Manual%20op%C3%A7%C3%A3o%20regime%20regular%20IBS%20e%20CBS%20no%20Simples%20Nacional.pdf",
  },
];
