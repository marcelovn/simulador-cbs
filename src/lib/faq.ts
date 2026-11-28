import { formatRateUnits } from "./money";
import { taxConfig } from "./tax-config";

const reference = formatRateUnits(taxConfig.cbsReferenceRate);
const biennium = formatRateUnits(taxConfig.cbsReferenceRate - taxConfig.cbsBienniumCut);
const testRate = formatRateUnits(taxConfig.cbsTestRate2026);

export interface FaqItem {
  question: string;
  answer: string;
}

export const homeFaq: FaqItem[] = [
  {
    question: "A alíquota da CBS já está definida?",
    answer: `Não por completo. Em 2026 a lei fixa ${testRate} (LC 214/2025, art. 346). De 2027 em diante, a alíquota de referência é fixada por resolução do Senado, com cálculo do TCU (art. 349). Em 28 de outubro de 2026 o TCU calculou ${reference}. Até a resolução, este site trata ${reference} como estimativa. Em 2027 e 2028 a lei ainda tira 0,1 ponto percentual, e a conta fica em ${biennium}.`,
  },
  {
    question: "O simulador calcula o IBS, o ICMS ou o ISS?",
    answer:
      "Não. A conta é só da CBS, a contribuição federal. IBS, ICMS, ISS, IPI e Imposto Seletivo ficam de fora. Na transição, uma operação pode ter mais de um desses tributos ao mesmo tempo. O resultado não é a carga total da venda.",
  },
  {
    question: "A comparação com PIS e Cofins considera os créditos?",
    answer:
      "Não. A comparação é do débito bruto sobre o valor informado: 3,65% no cumulativo e 9,25% no não cumulativo, contra a CBS da operação. Créditos de entradas existem no PIS/Cofins não cumulativo e na CBS, mas não são iguais. Sem a cadeia de compras, o simulador não diz quanto a empresa vai recolher no mês.",
  },
  {
    question: "Empresa do Simples Nacional pode usar o valor da CBS?",
    answer:
      "Só com ressalva. Em 2026 a alíquota de teste não se aplica ao Simples (art. 348, III, “c”). A partir de 2027, IBS e CBS entram no DAS, a menos que a empresa opte pelo regime regular e os apure por fora (art. 41, §§ 2º e 3º). O DAS depende do anexo e da faixa de receita. Este simulador não calcula o boleto do Simples.",
  },
  {
    question: "Por que 2027 e 2028 aparecem com 0,1 ponto percentual a menos?",
    answer: `O art. 347 da LC 214/2025 manda cobrar, nesses dois anos, a alíquota fixada para a CBS menos 0,1 ponto percentual. Com a referência estimada de ${reference}, a alíquota do regime geral fica em ${biennium}. A redução é proporcional nas operações que já têm alíquota reduzida. Combustíveis do regime específico não seguem essa regra e não entram neste simulador.`,
  },
  {
    question: "O resultado substitui a apuração do contador?",
    answer:
      "Não. É uma estimativa educativa de uma operação, com premissas escolhidas por você. Regimes específicos, benefícios condicionados a NCM ou NBS, créditos, diferimento e o redutor da administração pública ficam de fora. Use o número para entender a ordem de grandeza e confirme a apuração com quem assina a obrigação.",
  },
];
