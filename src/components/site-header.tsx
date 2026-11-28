"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Simulador" },
  { href: "/artigos", label: "Artigos" },
  { href: "/metodologia", label: "Metodologia" },
  { href: "/aviso-legal", label: "Aviso legal" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="bg-forest text-paper">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="group flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-md bg-paper font-display text-sm font-semibold text-forest">
            CBS
          </span>
          <span>
            <span className="block font-display text-xl leading-none">Simulador CBS</span>
            <span className="mt-1 block text-sm text-paper/80">simuladorcbs.com.br</span>
          </span>
        </Link>
        <nav aria-label="Principal">
          <ul className="flex flex-wrap gap-1 text-sm">
            {links.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex rounded-md px-3 py-2 ${
                      active ? "bg-paper/15" : "hover:bg-paper/10"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
