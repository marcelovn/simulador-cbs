import type { Metadata } from "next";

import { PageHeader } from "@/components/page-header";

const title = "Aviso legal";
const description =
  "O Simulador CBS é uma estimativa educativa. Não é consultoria contábil, fiscal ou jurídica e não substitui a apuração oficial.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/aviso-legal" },
  openGraph: { title, description, url: "/aviso-legal", locale: "pt_BR", type: "website" },
};

export default function LegalPage() {
  return (
    <div className="pb-16">
      <PageHeader
        eyebrow="Transparência"
        title="Aviso legal"
        lede="Leia isto antes de usar o número numa proposta, num preço ou numa obrigação acessória."
      />
      <div className="mx-auto mt-8 max-w-3xl space-y-4 px-4 text-base leading-7">
        <p>
          O Simulador CBS apresenta uma estimativa educacional da Contribuição sobre Bens e
          Serviços sobre uma operação isolada. Não é calculadora oficial da Receita Federal, do
          Comitê Gestor do IBS nem do Senado Federal. Não cria relação de consultoria e não
          substitui contador, advogado ou a leitura da legislação.
        </p>
        <p>
          A alíquota de referência da CBS de 2027 em diante ainda depende de resolução do Senado.
          O percentual usado no site é o cálculo do TCU de 28 de outubro de 2026, tratado como
          estimativa. Quando a resolução sair, o número pode mudar. A alíquota de 0,9% em 2026
          está na LC 214/2025 e não depende dessa estimativa.
        </p>
        <p>
          Reduções de 30%, de 60% e alíquota zero só valem se a operação cumprir a lei, inclusive
          anexos, NCM, NBS e requisitos societários. O simulador não verifica isso. Também não
          calcula créditos, DAS, MEI, IBS, ICMS, ISS, IPI, Imposto Seletivo nem regimes específicos.
        </p>
        <p>
          Os textos citam fontes públicas. Eles resumem regras e podem ficar desatualizados quando
          a lei, o regulamento ou a resolução do Senado mudarem. A versão consolidada no Planalto e
          o ato oficial prevalecem sobre este site.
        </p>
        <p>
          Nada do que você digita no simulador é enviado a um servidor: a conta roda no navegador.
          Não há cadastro, não há formulário ativo de captação de contatos e não há anúncio
          veiculado nesta versão.
        </p>
      </div>
    </div>
  );
}
