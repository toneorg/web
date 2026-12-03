import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUTOS, produtoPorHandle, reais } from "@/demo/catalogo";
import { FormularioDeCompra } from "@/demo/FormularioDeCompra";
import { LoaderDaTone } from "@/demo/LoaderDaTone";
import { Frasco } from "@/demo/loja";
import { PainelDoCarrinho } from "@/demo/PainelDoCarrinho";

// A página de produto da loja fictícia, no caminho de uma PDP da Shopify (`/products/{handle}`). Tem o
// que o app da tone põe numa loja de verdade: os espaços reservados do Botão (48 px) e do Selo inline
// (44 px), para a página não pular quando a tone aparece, e o loader de produção (LoaderDaTone).

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUTOS.map((p) => ({ handle: p.handle }));
}

export async function generateMetadata({ params }: PageProps<"/demo/products/[handle]">): Promise<Metadata> {
  const produto = produtoPorHandle((await params).handle);
  return { title: produto?.titulo };
}

export default async function PaginaDeProduto({ params }: PageProps<"/demo/products/[handle]">) {
  const produto = produtoPorHandle((await params).handle);
  if (!produto) notFound();

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-8 sm:px-8 sm:py-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
      <LoaderDaTone produtoId={produto.id} />
      <div className="grid gap-8 sm:grid-cols-2">
        <div className="grid aspect-square place-items-center rounded-card bg-sunken">
          <Frasco rotulo={produto.nome.toUpperCase()} className="h-3/4 w-auto" />
        </div>
        <div className="flex flex-col gap-5">
          <a href="/demo" className="self-start text-small text-graphite underline-offset-4 hover:underline">
            Bases
          </a>
          <div className="flex flex-col gap-2">
            <h1 className="display-sm text-ink">{produto.titulo}</h1>
            <p className="text-subheading text-ink tabular-nums">{reais(produto.preco)}</p>
          </div>
          <p className="text-body text-graphite">{produto.descricao}</p>
          <FormularioDeCompra produto={produto} />
          {/* Espaços que o app da tone reserva no tema: vazios até a tone responder, e vazios se ela falhar. */}
          <div data-tone-botao className="min-h-12" />
          <div data-tone-selo className="min-h-11" />
          <p className="text-small text-graphite">
            Acabamento {produto.acabamento.toLowerCase()}, {produto.tons.length} tons, 30 ml.
          </p>
        </div>
      </div>
      <PainelDoCarrinho />
    </div>
  );
}
