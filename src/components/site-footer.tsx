import Link from "next/link";

import { CONFIG_AS_OF_LABEL, SITE_NAME } from "@/lib/tax-config";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-card">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <p className="font-display text-lg text-ink">{SITE_NAME}</p>
          <p className="mt-2 text-sm leading-6 text-ink-soft">
            Estimativa educativa da Contribuição sobre Bens e Serviços. Não é apuração fiscal e não
            substitui contador, advogado ou a legislação vigente.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">Páginas</p>
          <ul className="mt-2 space-y-1 text-sm text-ink-soft">
            <li>
              <Link href="/" className="underline-offset-2 hover:underline">
                Simulador
              </Link>
            </li>
            <li>
              <Link href="/artigos" className="underline-offset-2 hover:underline">
                Artigos
              </Link>
            </li>
            <li>
              <Link href="/metodologia" className="underline-offset-2 hover:underline">
                Metodologia e fontes
              </Link>
            </li>
            <li>
              <Link href="/aviso-legal" className="underline-offset-2 hover:underline">
                Aviso legal
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">Números</p>
          <p className="mt-2 text-sm leading-6 text-ink-soft">
            Alíquotas de referência revisadas em {CONFIG_AS_OF_LABEL}. A referência cheia da CBS
            continua estimada até resolução do Senado. O percentual usado no cálculo está em{" "}
            <span className="whitespace-nowrap">src/lib/tax-config.ts</span>.
          </p>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs leading-5 text-ink-soft">
          CBS, IBS e Imposto Seletivo foram instituídos pela EC 132/2023 e regulamentados pela LC
          214/2025. PIS cumulativo: Lei 9.715/1998. Cofins cumulativa: Lei 9.718/1998. PIS não
          cumulativo: Lei 10.637/2002. Cofins não cumulativa: Lei 10.833/2003.
        </p>
      </div>
    </footer>
  );
}
