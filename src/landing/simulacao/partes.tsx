"use client";
// Small pieces shared by the store, the product page, the bag and the panel of
// /lojas/simulacao. What belongs to tone follows tone's design (pills, serif,
// coral of action); what belongs to the invented store uses the store's own brand
// colors from the catalog, so the two are easy to tell apart.
import type { CSSProperties, ReactNode } from "react";
import { CheckMark } from "@/landing/icons";
import { LOJA, type Produto, type Veredito } from "./catalogo";
import type { Estado } from "./estado";

/** The store's brand colors as CSS variables, set once on the store's root. */
export const temaDaLoja = {
  "--loja-fundo": LOJA.cores.fundo,
  "--loja-tinta": LOJA.cores.tinta,
  "--loja-marca": LOJA.cores.marca,
  "--loja-sobre-marca": LOJA.cores.sobreMarca,
  "--loja-suave": LOJA.cores.suave,
  "--loja-detalhe": LOJA.cores.detalhe,
} as CSSProperties;

/** The store's own main button: square-ish, uppercase, in the store's brand color. */
export const botaoLoja =
  "inline-flex min-h-12 items-center justify-center rounded-sm bg-(--loja-marca) px-6 text-caption font-semibold tracking-[0.12em] text-(--loja-sobre-marca) uppercase";

/** The tour points at a part of the screen with a dashed coral outline. */
export function Marca({
  id,
  estado,
  className = "",
  children,
}: {
  id: string;
  estado: Estado;
  className?: string;
  children: ReactNode;
}) {
  const ativo = estado.destaque === id;
  return (
    <div
      data-marca={id}
      className={`rounded-panel transition-[outline-color] duration-150 ${
        ativo ? "outline-2 outline-offset-4 outline-accent outline-dashed" : "outline-transparent"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/** A tone choice chip: hers when chosen (ink), never coral. */
export function Escolha({
  ativa,
  onClick,
  children,
}: {
  ativa: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={ativa}
      onClick={onClick}
      className={`press inline-flex min-h-11 items-center rounded-full px-4 text-small transition-[background-color,color] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
        ativa ? "bg-ink text-on-ink" : "bg-surface text-ink shadow-raised hover:bg-paper"
      }`}
    >
      {children}
    </button>
  );
}

export function SeloVeredito({ veredito, children }: { veredito: Veredito; children: ReactNode }) {
  const estilo: Record<Veredito, string> = {
    combina: "bg-accent text-on-accent",
    ressalva: "bg-accent-soft text-accent-text",
    outra: "bg-sunken text-graphite",
    incerto: "bg-surface text-graphite shadow-raised",
  };
  return (
    <span className={`inline-flex min-h-6 items-center gap-1 self-start rounded-tag px-2 text-caption font-medium ${estilo[veredito]}`}>
      {veredito === "combina" ? <CheckMark className="size-3" /> : null}
      {children}
    </span>
  );
}

/** The "por tone" signature on every tone surface inside the store. */
export function CabecalhoTone({ titulo }: { titulo: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <p className="text-caption font-semibold text-accent-text">{titulo}</p>
      <p className="text-label text-graphite">por tone</p>
    </div>
  );
}

/** A simple drawing of the package, filled with the product's color from the catalog. */
export function ProdutoDesenho({
  produto: p,
  className = "",
  vista = "frente",
}: {
  produto: Produto;
  className?: string;
  vista?: "frente" | "textura" | "verso";
}) {
  const contorno = "var(--color-image-outline)";
  if (vista === "textura") {
    return (
      <svg viewBox="0 0 120 160" className={className} aria-hidden>
        <path d="M18 92 C 26 52, 74 40, 98 66 C 116 86, 96 120, 66 122 C 36 124, 12 116, 18 92 Z" fill={p.cor} stroke={contorno} />
        <path d="M40 80 C 52 66, 74 64, 86 74" stroke="var(--color-surface)" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.5" />
      </svg>
    );
  }
  const rotulo = vista === "verso" ? "30 ml" : "LUME";
  return (
    <svg viewBox="0 0 120 160" className={className} aria-hidden>
      {p.forma === "frasco" ? (
        <>
          <rect x="44" y="8" width="32" height="34" rx="6" fill="var(--loja-tinta, var(--color-ink))" />
          <rect x="30" y="40" width="60" height="112" rx="14" fill={p.cor} stroke={contorno} />
          <rect x="38" y="92" width="44" height="30" rx="4" fill="var(--color-surface)" opacity="0.88" />
        </>
      ) : null}
      {p.forma === "conta-gotas" ? (
        <>
          <ellipse cx="60" cy="20" rx="12" ry="14" fill="var(--loja-tinta, var(--color-ink))" />
          <rect x="50" y="30" width="20" height="16" rx="3" fill="var(--loja-tinta, var(--color-ink))" />
          <rect x="32" y="46" width="56" height="106" rx="16" fill={p.cor} stroke={contorno} />
          <rect x="40" y="94" width="40" height="28" rx="4" fill="var(--color-surface)" opacity="0.88" />
        </>
      ) : null}
      {p.forma === "pote" ? (
        <>
          <rect x="22" y="62" width="76" height="22" rx="6" fill="var(--loja-tinta, var(--color-ink))" />
          <rect x="18" y="82" width="84" height="62" rx="14" fill={p.cor} stroke={contorno} />
          <rect x="34" y="100" width="52" height="26" rx="4" fill="var(--color-surface)" opacity="0.88" />
        </>
      ) : null}
      {p.forma === "perfume" ? (
        <>
          <rect x="48" y="10" width="24" height="24" rx="4" fill="var(--loja-tinta, var(--color-ink))" />
          <rect x="54" y="32" width="12" height="12" fill="var(--loja-tinta, var(--color-ink))" />
          <rect x="22" y="44" width="76" height="104" rx="18" fill={p.cor} stroke={contorno} opacity="0.92" />
          <rect x="36" y="86" width="48" height="26" rx="4" fill="var(--color-surface)" opacity="0.88" />
        </>
      ) : null}
      <text
        x="60"
        y={p.forma === "pote" ? 117 : p.forma === "perfume" ? 103 : 111}
        textAnchor="middle"
        fontSize="9"
        letterSpacing="2"
        fontWeight="600"
        fill="var(--loja-tinta, var(--color-ink))"
        fontFamily="var(--font-sans)"
      >
        {rotulo}
      </text>
    </svg>
  );
}

/** Five stars, filled to the rating. Store chrome, in the store's detail color. */
export function Estrelas({ nota }: { nota: number }) {
  return (
    <span className="inline-flex gap-0.5 text-(--loja-detalhe)" aria-label={`${nota} de 5 estrelas`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} viewBox="0 0 20 20" className="size-3.5" aria-hidden>
          <path
            d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.8z"
            fill={i <= Math.round(nota) ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
      ))}
    </span>
  );
}
