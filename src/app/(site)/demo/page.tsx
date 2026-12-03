import Link from "next/link";
import { PRODUTOS, reais, urlDoProduto } from "@/demo/catalogo";
import { Frasco } from "@/demo/loja";

// A vitrine da loja fictícia: as três bases da "Olmé" e como testar a tone nelas.

const PASSOS = [
  "Abra uma base e toque em “Descubra seu tom”.",
  "Diga uma base que você já usa, de qualquer marca. Se não usa nenhuma, responda algumas perguntas em palavras.",
  "Veja o tom indicado e o porquê, e adicione à sacola ali mesmo.",
  "Na mesma página, veja o que a tone gravou no carrinho para o pedido.",
];

export default function Vitrine() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-5 py-10 sm:px-8 sm:py-14">
      <div className="flex max-w-3xl flex-col gap-4">
        <h1 className="display-md text-ink">Bases</h1>
        <p className="lead text-graphite">
          Uma loja de mentira com a tone de verdade. Escolha uma base para ver o Botão, a janela da tone e o tom que ela
          indica.
        </p>
      </div>

      <ul className="grid gap-5 sm:grid-cols-3">
        {PRODUTOS.map((p) => (
          <li key={p.id}>
            <a
              href={urlDoProduto(p.handle)}
              className="group flex h-full flex-col gap-4 rounded-card bg-surface p-5 shadow-raised focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <span className="grid aspect-[4/3] place-items-center rounded-tile bg-sunken">
                <Frasco rotulo={p.nome.toUpperCase()} className="h-4/5 w-auto" />
              </span>
              <span className="flex flex-col gap-1">
                <span className="text-subheading text-ink group-hover:underline group-hover:underline-offset-4">
                  {p.titulo}
                </span>
                <span className="text-small text-graphite">
                  {p.acabamento} · {p.tons.length} tons
                </span>
                <span className="text-ui text-ink tabular-nums">{reais(p.preco)}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <section aria-labelledby="como-testar" className="flex flex-col gap-5 rounded-card bg-surface p-6 shadow-raised sm:p-8">
        <h2 id="como-testar" className="display-sm text-ink">
          Como testar
        </h2>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PASSOS.map((passo, i) => (
            <li key={passo} className="flex gap-3">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-ink text-caption font-medium text-on-ink tabular-nums">
                {i + 1}
              </span>
              <span className="text-body text-graphite">{passo}</span>
            </li>
          ))}
        </ol>
        <p className="text-small text-graphite">
          A marca e os produtos são inventados; as bases que você pode citar são as da biblioteca da tone. Depois, o lojista
          acompanha tudo{" "}
          <Link href="/#painel" className="text-ink underline underline-offset-4">
            no painel
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
