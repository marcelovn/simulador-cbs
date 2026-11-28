import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <p className="text-sm font-semibold tracking-wide text-forest-mid uppercase">404</p>
      <h1 className="mt-2 font-display text-4xl">Página não encontrada</h1>
      <p className="mt-3 text-ink-soft">O endereço não existe neste site. A simulação continua na página inicial.</p>
      <Link
        href="/"
        className="mt-6 inline-flex rounded-lg bg-forest px-4 py-2 font-semibold text-paper"
      >
        Ir para o simulador
      </Link>
    </div>
  );
}
