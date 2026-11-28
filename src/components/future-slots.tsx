import { features } from "@/lib/features";

/**
 * Ponto de anúncio. Enquanto `features.adsEnabled` for false, não renderiza
 * caixa nem carrega script de terceiros.
 */
export function AdSlot({ placement }: { placement: string }) {
  if (!features.adsEnabled) return null;

  return (
    <aside
      aria-label="Anúncio"
      data-ad-placement={placement}
      className="mx-auto my-8 max-w-6xl px-4"
    >
      <div className="rounded-lg border border-dashed border-line bg-card px-4 py-8 text-center text-sm text-ink-soft">
        Espaço de anúncio ({placement}). Nenhum script está ligado na v1.
      </div>
    </aside>
  );
}

/**
 * Formulário futuro de captação de leads para contadores.
 * Não aparece e não envia dados enquanto `features.leadCaptureEnabled` for false.
 */
export function LeadCaptureSlot() {
  if (!features.leadCaptureEnabled) return null;

  return (
    <section aria-labelledby="lead-title" className="mx-auto max-w-6xl px-4 py-10">
      <div className="rounded-2xl border border-line bg-card p-6">
        <h2 id="lead-title" className="font-display text-2xl text-ink">
          Fale com um contador
        </h2>
        <p className="mt-2 max-w-2xl text-ink-soft">
          Espaço reservado para um formulário de contato. Na v1 ele não é exibido e não há envio.
        </p>
        <form className="mt-4 grid gap-3 sm:grid-cols-2" action="#" method="post">
          <label className="block text-sm">
            Nome
            <input name="nome" className="mt-1 w-full rounded-md border border-line px-3 py-2" />
          </label>
          <label className="block text-sm">
            E-mail
            <input
              name="email"
              type="email"
              className="mt-1 w-full rounded-md border border-line px-3 py-2"
            />
          </label>
          <button
            type="submit"
            className="sm:col-span-2 rounded-md bg-forest px-4 py-2 text-paper"
          >
            Enviar
          </button>
        </form>
      </div>
    </section>
  );
}
