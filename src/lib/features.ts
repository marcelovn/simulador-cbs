/**
 * Interruptores da v1. Os dois ficam desligados de propósito.
 *
 * Anúncios: nenhum script de rede é carregado enquanto `adsEnabled` for false.
 * Leads: o formulário para contadores não aparece enquanto `leadCaptureEnabled` for false.
 * Os componentes AdSlot e LeadCaptureSlot já estão nos pontos de inserção.
 */
export const features = {
  adsEnabled: false,
  leadCaptureEnabled: false,
} as const;
