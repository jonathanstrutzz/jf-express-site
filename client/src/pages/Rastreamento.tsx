/**
 * JF Express — Clareza em Movimento: acompanhamento de carga com predominância branca.
 * A página orienta a consulta de forma transparente, com foco em clareza operacional.
 */
import { FormEvent, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, ClipboardCheck, Mail, Phone, Search, ShieldCheck } from "lucide-react";
import { Link } from "wouter";
import { DispatchTag, OperationalFooter, OperationalHeader } from "@/components/OperationalShell";

const trackingCards: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: ClipboardCheck, title: "Referência", text: "Use o código informado pela equipe comercial ou operacional." },
  { icon: ShieldCheck, title: "Transparência", text: "A interface deixa clara a etapa de consulta e os canais de atendimento." },
  { icon: ArrowRight, title: "Próximo passo", text: "Com o portal conectado, o status será exibido diretamente nesta área." },
];

export default function Rastreamento() {
  const [code, setCode] = useState("");
  const [queried, setQueried] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setQueried(true);
  }

  return (
    <div className="min-h-screen bg-white text-[#131313]">
      <OperationalHeader />
      <main>
        <section className="relative overflow-hidden bg-[#f8f8f6] px-5 py-20 sm:px-8 lg:px-12 lg:py-28 xl:px-20">
          <div className="light-grid absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-[1280px] items-end gap-12 lg:grid-cols-[0.82fr_1.18fr]">
            <div>
              <p className="eyebrow">Acompanhamento de carga</p>
              <DispatchTag>Central de consulta · interface orientativa</DispatchTag>
              <h1 className="mt-4 font-display text-[clamp(3.5rem,5vw,5.35rem)] font-extrabold uppercase leading-[0.84] tracking-[-0.055em]">
                Informação<br />em <span className="text-[#f26a13]">movimento.</span>
              </h1>
              <p className="mt-7 max-w-md text-[15px] leading-7 text-black/60">
                Uma área dedicada para que clientes consultem referências de transporte. A busca online será conectada ao portal operacional da JF Express.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <span className="bg-white px-3 py-2 text-[9px] font-extrabold uppercase tracking-[0.14em] text-black/56">Código de referência</span>
                <span className="bg-white px-3 py-2 text-[9px] font-extrabold uppercase tracking-[0.14em] text-black/56">Canal de suporte</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="relative self-end border border-black/12 border-t-4 border-t-[#f26a13] bg-white p-6 shadow-[14px_14px_0_0_#efeeeb] sm:p-8 lg:p-10">
              <div className="flex items-start justify-between gap-5 border-b border-black/12 pb-6">
                <div>
                  <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#e85d0a]">Consultar referência</p>
                  <h2 className="mt-2 font-display text-3xl font-bold uppercase leading-8">Acompanhe sua carga.</h2>
                </div>
                <Search size={20} className="text-[#f26a13]" />
              </div>
              <label className="mt-8 flex flex-col gap-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-black/44">Código de acompanhamento</span>
                <input value={code} onChange={(event) => setCode(event.target.value)} required placeholder="Informe a referência da carga" className="h-13 border-b border-black/18 bg-transparent px-0 text-sm outline-none placeholder:text-black/30 focus:border-[#f26a13]" />
              </label>
              <button type="submit" className="mt-7 flex h-13 w-full items-center justify-between bg-[#111111] px-5 text-[10px] font-extrabold uppercase tracking-[0.15em] text-white transition hover:bg-[#f26a13]">
                Consultar referência <Search size={17} />
              </button>
              {queried && (
                <div className="mt-6 border-l-2 border-[#f26a13] bg-[#f8f8f6] p-4">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.13em] text-black/64">Integração necessária</p>
                  <p className="mt-2 text-sm leading-6 text-black/58">A consulta online ainda será conectada ao portal operacional. Para acompanhar a referência <strong>{code}</strong>, fale com o atendimento pelos canais abaixo.</p>
                  <div className="mt-4 flex flex-wrap gap-4">
                    <a href="tel:+556292158095" className="inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#e85d0a]"><Phone size={15} /> Ligar</a>
                    <a href="mailto:autotruck.estetica@gmail.com" className="inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#e85d0a]"><Mail size={15} /> E-mail</a>
                  </div>
                </div>
              )}
            </form>
          </div>
        </section>

        <section className="bg-white px-5 py-24 sm:px-8 lg:px-12 xl:px-20">
          <div className="mx-auto grid max-w-[1280px] gap-8 md:grid-cols-3">
            {trackingCards.map(({ icon: CardIcon, title, text }) => (
              <article key={title} className="border border-black/12 bg-[#fafafa] p-7">
                <CardIcon size={25} strokeWidth={1.5} className="text-[#f26a13]" />
                <h3 className="mt-10 font-display text-2xl font-bold uppercase">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-black/57">{text}</p>
              </article>
            ))}
          </div>
          <div className="mt-12 text-center"><Link href="/cotacao" className="inline-flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.15em] text-black/60 transition hover:text-[#f26a13]">Precisa organizar uma nova rota? <ArrowRight size={16} /></Link></div>
        </section>
      </main>
      <OperationalFooter />
    </div>
  );
}
