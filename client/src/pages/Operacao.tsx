/**
 * JF Express — Clareza em Movimento: painel público premium para operação e cobertura.
 * A interface privilegia leitura técnica, rotas e contexto antes de detalhes visuais.
 */
import { ArrowRight, Boxes, Check, MapPinned, Route, ShieldCheck, Truck } from "lucide-react";
const asset = (file: string) => `${import.meta.env.BASE_URL}assets/${file}`;

import type { LucideIcon } from "lucide-react";
import { Link } from "wouter";
import { CoverageMap } from "@/components/CoverageMap";
import { DispatchTag, OperationalFooter, OperationalHeader } from "@/components/OperationalShell";

const assets = {
  truck: asset("jf-express-caminhao.png"),
  operation: asset("jf-express-frota-estrada-dia.jpg"),
};

const operationFlow: { number: string; icon: LucideIcon; title: string; text: string }[] = [
  { number: "01", icon: Route, title: "Entender a demanda", text: "Alinhamos origem, destino, volume e necessidade operacional." },
  { number: "02", icon: MapPinned, title: "Desenhar a rota", text: "Planejamos a operação com olhar para o percurso e o prazo." },
  { number: "03", icon: Truck, title: "Conduzir a carga", text: "Acompanhamos a movimentação com presença e responsabilidade." },
  { number: "04", icon: ShieldCheck, title: "Confirmar a entrega", text: "Fechamos cada etapa com clareza e compromisso." },
];

export default function Operacao() {
  return (
    <div className="min-h-screen bg-white text-[#131313]">
      <OperationalHeader />
      <main className="relative">
        <section className="relative overflow-hidden bg-[#f8f8f6] px-5 py-16 sm:px-8 lg:px-12 lg:py-24 xl:px-20">
          <div className="light-grid absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-[1280px] items-end gap-10 lg:grid-cols-[0.88fr_1.12fr]">
            <div>
              <p className="eyebrow">Painel de operação</p>
              <DispatchTag>Base de controle · JF Express</DispatchTag>
              <h1 className="mt-4 font-display text-[clamp(4rem,5.8vw,6.1rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.055em]">Uma rota<br />bem <span className="text-[#f26a13]">conduzida.</span></h1>
              <p className="mt-7 max-w-md text-[15px] leading-7 text-black/62">Informações objetivas para entender como a JF Express organiza cada etapa do transporte — do alinhamento da demanda até a entrega.</p>
              <Link href="/cotacao" className="mt-8 inline-flex h-14 items-center gap-4 bg-[#111111] px-6 text-[10px] font-extrabold uppercase tracking-[0.15em] text-white transition hover:bg-[#f26a13]">Planejar transporte <ArrowRight size={17} /></Link>
            </div>
            <div className="relative min-h-[410px] overflow-hidden border border-black/10 bg-white">
              <img src={assets.operation} alt="Caminhão da frota JF Express em operação rodoviária" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 bg-white px-6 py-5"><p className="text-[9px] font-extrabold uppercase tracking-[0.15em] text-black/48">Frota em operação</p><p className="mt-1 font-display text-2xl font-bold uppercase">Presença em campo.</p></div>
            </div>
          </div>
        </section>

        <section className="bg-white px-5 py-24 sm:px-8 lg:px-12 lg:py-28 xl:px-20">
          <div className="mx-auto max-w-[1280px]">
            <div className="grid gap-9 border-b border-black/13 pb-10 lg:grid-cols-[0.8fr_1.2fr]">
              <div><p className="eyebrow">Cobertura</p><h2 className="mt-5 font-display text-[clamp(3.3rem,5.1vw,5.4rem)] font-extrabold uppercase leading-[0.83] tracking-[-0.05em]">Base que<br /><span className="text-[#f26a13]">conecta.</span></h2></div>
              <div className="max-w-xl"><DispatchTag>Referência operacional · Anápolis, GO</DispatchTag><p className="mt-4 text-[15px] leading-7 text-black/60">A JF Express tem matriz em Anápolis/GO e estrutura suas demandas de acordo com a necessidade de origem, destino, carga e janela de entrega.</p></div>
            </div>
            <div className="grid gap-0 pt-10 lg:grid-cols-[1.32fr_0.68fr]">
              <CoverageMap />
              <div className="border border-l-0 border-black/12 bg-[#f8f8f6] p-7 sm:p-9">
                <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-black/45">Leitura da cobertura</p>
                <p className="mt-5 font-display text-3xl font-bold uppercase leading-8">Planejamento antes do deslocamento.</p>
                <div className="mt-8 space-y-5 border-t border-black/12 pt-6">
                  {["Atendimento para diferentes necessidades de carga", "Rotas municipais, intermunicipais, interestaduais e internacionais conforme cadastro", "Organização logística alinhada ao contexto da operação"].map((item) => <div key={item} className="flex gap-3 text-sm leading-6 text-black/58"><Check size={17} className="mt-1 shrink-0 text-[#f26a13]" strokeWidth={2.5} />{item}</div>)}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-black/10 bg-[#f8f8f6] px-5 py-24 sm:px-8 lg:px-12 xl:px-20">
          <div className="mx-auto max-w-[1280px]">
            <p className="eyebrow">Fluxo de transporte</p>
            <div className="mt-6 grid border-l border-black/13 md:grid-cols-4">
              {operationFlow.map(({ number, icon: FlowIcon, title, text }) => <article key={number} className="min-h-[265px] border-b border-r border-black/13 bg-white px-6 py-7 sm:px-8"><div className="flex justify-between"><span className="font-display text-3xl font-bold text-[#f26a13]">{number}</span><FlowIcon size={22} strokeWidth={1.5} className="text-black/45" /></div><h3 className="mt-14 font-display text-2xl font-bold uppercase leading-7">{title}</h3><p className="mt-3 text-sm leading-6 text-black/57">{text}</p></article>)}
            </div>
          </div>
        </section>

        <section className="bg-[#111111] px-5 py-16 text-white sm:px-8 lg:px-12 xl:px-20"><div className="mx-auto flex max-w-[1280px] flex-col gap-7 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-center gap-5"><Boxes size={31} className="text-[#f26a13]" /><p className="font-display text-[2rem] font-bold uppercase leading-7">Sua operação precisa de uma rota? <span className="text-[#f26a13]">Vamos desenhar.</span></p></div><Link href="/cotacao" className="inline-flex h-12 shrink-0 items-center gap-3 border border-white/25 px-5 text-[10px] font-extrabold uppercase tracking-[0.15em] transition hover:border-[#f26a13] hover:bg-[#f26a13]">Iniciar cotação <ArrowRight size={16} /></Link></div></section>
      </main>
      <OperationalFooter />
    </div>
  );
}
