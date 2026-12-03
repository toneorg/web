// A moldura da loja fictícia: a faixa que diz que é uma demonstração da tone, o cabeçalho da loja
// "Olmé" e o desenho de frasco dos produtos (sem foto e sem cor de produto: o Tom é dito pelo código).
// Os links para páginas de produto são `<a>`: cada uma carrega o loader do zero (LoaderDaTone.tsx).
import Link from "next/link";
import { ToneWordmark } from "@/components/tone-logo";
import { NOME_DA_LOJA } from "./catalogo";
import { ContadorDaSacola } from "./ContadorDaSacola";

export function FaixaDaDemo() {
  return (
    <div className="bg-ink text-on-ink">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-5 py-2.5 sm:px-8">
        <Link
          href="/"
          aria-label="tone, página inicial"
          className="inline-flex shrink-0 items-center rounded-tag focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-on-ink"
        >
          <ToneWordmark className="h-5 w-auto" />
        </Link>
        <p className="flex-1 text-small text-on-ink/80">
          Loja fictícia. O Botão, a janela e a recomendação são a tone de verdade.
        </p>
        <Link
          href="/#demo"
          className="inline-flex min-h-11 items-center rounded-full px-3 text-ui font-medium text-on-ink underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-ink"
        >
          Agende uma demo
        </Link>
      </div>
    </div>
  );
}

export function CabecalhoDaLoja() {
  return (
    <header className="border-b border-rule bg-surface">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="/demo"
          className="display-sm rounded-tag tracking-[0.18em] text-ink uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          {NOME_DA_LOJA}
        </a>
        <ContadorDaSacola />
      </div>
    </header>
  );
}

/** Um frasco desenhado, igual para as três bases: a loja fictícia não tem foto. */
export function Frasco({ rotulo, className = "" }: { rotulo: string; className?: string }) {
  return (
    <svg viewBox="0 0 120 160" className={className} aria-hidden>
      <rect x="46" y="10" width="28" height="30" rx="5" className="fill-ink" />
      <rect x="32" y="38" width="56" height="112" rx="14" className="fill-surface stroke-edge" strokeWidth="1.5" />
      <text x="60" y="98" textAnchor="middle" className="fill-ink font-display" fontSize="13" letterSpacing="2.5">
        {NOME_DA_LOJA.toUpperCase()}
      </text>
      <text x="60" y="116" textAnchor="middle" className="fill-graphite font-sans" fontSize="6">
        {rotulo}
      </text>
    </svg>
  );
}
