/**
 * JF Express — Clareza em Movimento: interface luminosa, branca e precisa.
 * O preto organiza a informação; o laranja oficial marca rota, ação e progresso.
 */
import { FormEvent, useState } from "react";
const asset = (file: string) => `${import.meta.env.BASE_URL}assets/${file}`;

import type { LucideIcon } from "lucide-react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Boxes,
  Camera,
  Check,
  ClipboardCheck,
  ChevronRight,
  Clock3,
  Instagram,
  MapPinned,
  Menu,
  MoveRight,
  Route,
  ShieldCheck,
  Truck,
  UsersRound,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const assets = {
  logo: asset("jf-express-logo-cortado.png"),
  truck: asset("jf-express-caminhao.png"),
  road: asset("jf-express-estrada-aerea.jpg"),
  operation: asset("jf-express-operacao.jpg"),
  fleetSunset: asset("jf-express-frota-estrada-por-do-sol.jpg"),
  fleetDay: asset("jf-express-frota-estrada-dia.jpg"),
  fleetCoastline: asset("jf-express-frota-litoral.jpg"),
  fleetWideRoad: asset("jf-express-frota-estrada-ampla.jpg"),
  autoTruckLogo: asset("logo-autotruck-oficial.png"),
  routeGrid: asset("jf-express-grid-route.png"),
  routeMark: asset("jf-express-route-mark.png"),
};

const navItems = [
  ["Início", "#inicio"],
  ["A empresa", "#empresa"],
  ["Soluções", "#solucoes"],
  ["Trajetória", "#trajetoria"],
  ["Em campo", "#campo"],
  ["Operação", "#/operacao"],
  ["Rastrear", "#/rastrear"],
  ["Contato", "#contato"],
];

const services: { number: string; icon: LucideIcon; title: string; text: string }[] = [
  {
    number: "01",
    icon: Boxes,
    title: "Cargas fracionadas",
    text: "Organização de rota e flexibilidade para volumes que pedem eficiência sem abrir mão do cuidado.",
  },
  {
    number: "02",
    icon: Truck,
    title: "Cargas fechadas",
    text: "Operações dedicadas para demandas que exigem capacidade, agilidade e planejamento de ponta a ponta.",
  },
  {
    number: "03",
    icon: MapPinned,
    title: "Atendimento nacional",
    text: "Uma operação preparada para conectar origens, destinos e necessidades em todo o Brasil.",
  },
];

const commitments: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Clock3, title: "Pontualidade", text: "Planejamento que respeita o ritmo da sua operação." },
  { icon: ShieldCheck, title: "Segurança", text: "Cuidado com a carga em cada ponto da rota." },
  { icon: BadgeCheck, title: "Compromisso", text: "Atendimento próximo, transparente e orientado a resultado." },
];

const processSteps: { number: string; icon: LucideIcon; title: string; text: string }[] = [
  { number: "01", icon: ClipboardCheck, title: "Conferir", text: "Verificação de informações e condições da carga antes do início da movimentação." },
  { number: "02", icon: Boxes, title: "Carregar", text: "Organização, acomodação e atenção aos requisitos definidos para cada demanda." },
  { number: "03", icon: Truck, title: "Entregar", text: "Chegada, descarregamento e confirmação com clareza para todos os envolvidos." },
];

function scrollToContact() {
  document.querySelector("#contato")?.scrollIntoView({ behavior: "smooth" });
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  function submitQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    toast("Solicitação preparada. Para atendimento imediato, utilize os contatos oficiais informados abaixo.");
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-[#131313] selection:bg-[#f26a13] selection:text-white">
      <div className="route-strip" aria-hidden="true" />

      <header className="sticky top-0 z-50 border-b border-black/10 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[78px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <a href="#inicio" className="flex items-center" aria-label="JF Express — voltar ao início">
            <img src={assets.logo} alt="JF Express Transportadora" className="h-12 w-[170px] object-contain object-left sm:h-[58px] sm:w-[228px]" />
          </a>

          <nav className="hidden items-center gap-6 xl:flex" aria-label="Navegação principal">
            {navItems.map(([label, href]) => (
              <a key={label} href={href} className="light-nav-link text-[10px] font-extrabold uppercase tracking-[0.15em] text-black/64 transition-colors hover:text-[#e85d0a]">
                {label}
              </a>
            ))}
          </nav>

          <a href="#/cotacao" className="hidden h-11 items-center gap-2 bg-[#111111] px-5 text-[10px] font-extrabold uppercase tracking-[0.15em] text-white transition hover:bg-[#f26a13] active:scale-[0.97] sm:flex">
            Cotar transporte <ArrowUpRight size={16} />
          </a>

          <button type="button" onClick={() => setMenuOpen((open) => !open)} className="flex h-11 w-11 items-center justify-center border border-black/10 bg-white sm:hidden" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}>
            {menuOpen ? <X size={20} /> : <Menu size={21} />}
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t border-black/10 bg-white px-5 py-3 sm:hidden" aria-label="Navegação mobile">
            {navItems.map(([label, href]) => (
              <a key={label} href={href} onClick={() => setMenuOpen(false)} className="flex items-center justify-between border-b border-black/8 py-4 text-[11px] font-extrabold uppercase tracking-[0.15em]">
                {label}<ChevronRight size={16} className="text-[#f26a13]" />
              </a>
            ))}
          </nav>
        )}
      </header>

      <main className="relative">
        <section id="inicio" className="relative overflow-hidden bg-white">
          <div className="light-grid absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-[1440px] lg:min-h-[680px] lg:grid-cols-[0.92fr_1.08fr]">
            <div className="relative z-10 flex flex-col justify-between px-5 pb-10 pt-14 sm:px-8 sm:pb-12 sm:pt-20 lg:px-12 lg:pb-14 xl:pl-20">
              <div>
                <p className="eyebrow">Transporte que acompanha o seu ritmo</p>
                <h1 className="mt-7 max-w-[650px] font-display text-[clamp(4.2rem,8vw,8rem)] font-extrabold uppercase leading-[0.78] tracking-[-0.06em] text-[#111111]">
                  Sua carga<br />em <span className="text-[#f26a13]">movimento.</span><br />Sua operação<br />em frente.
                </h1>
                <p className="mt-8 max-w-md text-[15px] leading-7 text-black/62 sm:text-base">
                  A JF Express conecta destinos, pessoas e resultados com soluções em transporte rodoviário orientadas por planejamento, cuidado e presença operacional.
                </p>
                <div className="mt-9 flex flex-wrap gap-4">
                  <a href="#/cotacao" className="group flex h-14 items-center gap-4 bg-[#f26a13] px-6 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white transition hover:bg-[#111111] active:scale-[0.97]">
                    Solicitar cotação <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
                  </a>
                  <a href="#empresa" className="flex h-14 items-center gap-3 px-2 text-[10px] font-extrabold uppercase tracking-[0.15em] text-black/65 transition hover:text-[#f26a13]">
                    Conheça a JF <ArrowDown size={16} />
                  </a>
                </div>
              </div>
              <div className="mt-12 flex max-w-[470px] items-center gap-4 border-t border-black/14 pt-5">
                <span className="font-display text-3xl font-bold text-[#f26a13]">JF</span>
                <p className="text-[10px] font-bold uppercase leading-5 tracking-[0.14em] text-black/50">Uma rota bem conduzida faz o negócio continuar avançando.</p>
              </div>
            </div>

            <div className="relative min-h-[450px] px-5 pb-5 sm:px-8 sm:pb-8 lg:min-h-full lg:px-0 lg:pb-0">
              <div className="relative h-full min-h-[450px] overflow-hidden border border-black/10 bg-[#ededeb] lg:border-y-0 lg:border-r-0">
                <img src={assets.truck} alt="Caminhão da frota JF Express" className="absolute inset-0 h-full w-full object-cover object-[50%_53%]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/48 via-transparent to-transparent" />
                <div className="absolute left-0 top-0 flex items-center gap-3 bg-white px-5 py-4 text-[10px] font-extrabold uppercase tracking-[0.16em] text-black">
                  <span className="h-2 w-2 bg-[#f26a13]" /> Frota em operação
                </div>
                <div className="absolute bottom-0 right-0 max-w-[310px] bg-white px-6 py-5 sm:px-8">
                  <p className="font-display text-2xl font-bold uppercase leading-6">Cargas que seguem adiante.</p>
                  <p className="mt-2 text-[9px] font-bold uppercase tracking-[0.14em] text-black/50">Planejamento · Segurança · Pontualidade</p>
                </div>
              </div>
              <div className="absolute -bottom-1 right-[7%] hidden h-1 w-32 bg-[#f26a13] lg:block" aria-hidden="true" />
            </div>
          </div>

          <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-20">
            <div className="grid border-x border-t border-black/11 sm:grid-cols-3">
              {[
                ["01", "Cargas fracionadas", "e fechadas"],
                ["02", "Atendimento", "em todo o Brasil"],
                ["03", "Eficiência", "em cada etapa"],
              ].map(([number, top, bottom]) => (
                <div key={number} className="flex min-h-[105px] items-center gap-5 border-b border-black/11 px-5 py-5 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0 lg:px-8">
                  <span className="font-display text-3xl font-bold text-[#f26a13]">{number}</span>
                  <p className="text-[10px] font-bold uppercase leading-5 tracking-[0.15em] text-black/58">{top}<br />{bottom}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="empresa" className="relative border-t border-black/8 bg-[#f8f8f6] px-5 py-24 sm:px-8 lg:px-12 lg:py-32 xl:px-20">
          <img src={assets.routeGrid} alt="" className="pointer-events-none absolute right-0 top-0 h-full w-[48%] object-cover opacity-[0.13]" />
          <div className="relative mx-auto max-w-[1280px]">
            <div className="grid gap-12 border-b border-black/13 pb-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-24">
              <div>
                <p className="eyebrow">A empresa</p>
                <p className="dispatch-label mt-5">Base operacional · Anápolis, GO</p>
                <h2 className="mt-4 font-display text-[clamp(3.35rem,4.8vw,5.35rem)] font-extrabold uppercase leading-[0.84] tracking-[-0.05em]">
                  Presença<br />que <span className="text-[#f26a13]">movimenta.</span>
                </h2>
              </div>
              <div className="max-w-2xl pt-1">
                <p className="font-display text-[1.8rem] font-semibold leading-[1.05] tracking-[-0.03em] text-black/86 sm:text-[2.25rem]">
                  A JF Express LTDA é uma empresa de transporte e serviços com matriz em Anápolis, Goiás, feita para aproximar cargas, operações e resultados.
                </p>
                <p className="mt-6 max-w-xl text-[15px] leading-7 text-black/61 sm:text-base">
                  Com atuação vinculada ao transporte rodoviário de cargas, à organização logística e ao apoio a mercadorias de terceiros, estruturamos soluções para que cada demanda encontre seu caminho com clareza.
                </p>
              </div>
            </div>
            <dl className="grid border-l border-black/13 sm:grid-cols-2 xl:grid-cols-4">
              {[
                ["CNPJ", "61.658.141/0001-90"],
                ["Natureza jurídica", "Sociedade Empresária Limitada"],
                ["Situação cadastral", "Ativa"],
                ["Matriz", "Jardim Flor de Liz · Anápolis/GO"],
              ].map(([label, value], index) => (
                <div key={label} className="min-h-[150px] border-b border-r border-black/13 px-6 py-7 sm:px-7">
                  <dt className="font-display text-[1.75rem] font-bold text-[#f26a13]">0{index + 1}</dt>
                  <dd className="mt-6 text-[9px] font-extrabold uppercase tracking-[0.15em] text-black/42">{label}</dd>
                  <p className="mt-2 text-[13px] font-bold leading-5 text-black/72">{value}</p>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="solucoes" className="bg-white px-5 py-24 sm:px-8 lg:px-12 lg:py-32 xl:px-20">
          <div className="mx-auto max-w-[1280px]">
            <div className="grid items-end gap-8 border-b border-black/13 pb-11 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <p className="eyebrow">Soluções em transporte</p>
                <h2 className="mt-5 font-display text-[clamp(3.25rem,4.8vw,5.25rem)] font-extrabold uppercase leading-[0.84] tracking-[-0.05em]">Rota certa.<br /><span className="text-[#f26a13]">Resposta</span> precisa.</h2>
              </div>
              <div className="max-w-xl pb-1">
                <p className="dispatch-label">Eixo operacional 01 · serviço</p>
                <p className="mt-4 text-[15px] leading-7 text-black/60 sm:text-base">Cada operação exige leitura de contexto, capacidade de resposta e uma equipe que compreende a importância de cada entrega. A JF Express estrutura o transporte para que sua carga avance com organização.</p>
              </div>
            </div>

            <div className="grid border-l border-black/13 md:grid-cols-3">
              {services.map(({ number, icon: Icon, title, text }) => (
                <article key={number} className="group relative min-h-[330px] border-b border-r border-black/13 bg-white px-6 py-8 transition-colors hover:bg-[#f8f8f6] sm:px-8 sm:py-10">
                  <div className="flex items-start justify-between">
                    <span className="font-display text-3xl font-bold text-[#f26a13]">{number}</span>
                    <Icon size={25} strokeWidth={1.5} className="text-black/48 transition-colors group-hover:text-[#f26a13]" />
                  </div>
                  <div className="mt-20">
                    <h3 className="font-display text-[2rem] font-bold uppercase leading-8 tracking-[-0.03em]">{title}</h3>
                    <p className="mt-4 max-w-sm text-sm leading-6 text-black/57">{text}</p>
                  </div>
                  <span className="absolute bottom-0 left-0 h-1 w-0 bg-[#f26a13] transition-all duration-300 group-hover:w-full" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="trajetoria" className="relative overflow-hidden border-y border-black/10 bg-[#f8f8f6] px-5 py-24 sm:px-8 lg:px-12 lg:py-32 xl:px-20">
          <div className="timeline-vertical absolute left-[7%] top-0 hidden h-full w-px lg:block" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-[1280px] gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
            <div>
              <p className="eyebrow">Trajetória institucional</p>
              <p className="dispatch-label mt-5">Linha de rota · 2025 em diante</p>
              <h2 className="mt-4 font-display text-[clamp(3.25rem,4.8vw,5.25rem)] font-extrabold uppercase leading-[0.84] tracking-[-0.05em]">Uma rota<br />em <span className="text-[#f26a13]">movimento.</span></h2>
              <p className="mt-7 max-w-sm text-[15px] leading-7 text-black/60">A história da JF Express começa com uma base formal sólida e avança com o compromisso de transformar cada demanda em uma operação bem conduzida.</p>
            </div>
            <ol className="border-l border-black/16 pl-7 sm:pl-10">
              {[
                ["09 JUL 2025", "Formalização da empresa", "A JF Express LTDA inicia sua trajetória empresarial com sede em Anápolis/GO e situação cadastral ativa."],
                ["OPERAÇÃO ATUAL", "Transporte e organização logística", "A empresa reúne atividades de transporte rodoviário de cargas e organização logística, apoiando demandas municipais, intermunicipais, interestaduais e internacionais conforme seu cadastro."],
                ["PRÓXIMA ROTA", "Crescer com precisão", "O próximo capítulo é construído a cada entrega: mais planejamento, proximidade e confiança para acompanhar o crescimento dos clientes."],
              ].map(([date, title, text], index) => (
                <li key={title} className="relative border-b border-black/12 py-9 first:pt-0 last:border-b-0 last:pb-0">
                  <span className={`absolute -left-[34px] top-10 h-4 w-4 border-2 sm:-left-[46px] ${index === 0 ? "border-[#f26a13] bg-[#f26a13]" : "border-[#f26a13] bg-[#f8f8f6]"} ${index === 0 ? "first:top-1" : ""}`} />
                  <p className={`font-display text-[2rem] font-bold uppercase leading-none tracking-[-0.02em] ${index === 0 ? "text-[#f26a13]" : "text-black/42"}`}>{date}</p>
                  <h3 className="mt-3 font-display text-[2rem] font-bold uppercase leading-7">{title}</h3>
                  <p className="mt-3 max-w-xl text-sm leading-6 text-black/58">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="campo" className="border-y border-black/10 bg-[#f8f8f6] px-5 py-24 sm:px-8 lg:px-12 lg:py-32 xl:px-20">
          <div className="mx-auto max-w-[1280px]">
            <div className="grid items-end gap-8 border-b border-black/13 pb-10 lg:grid-cols-[0.82fr_1.18fr]">
              <div><p className="eyebrow">Equipe e presença em campo</p><h2 className="mt-5 font-display text-[clamp(3.4rem,5.5vw,6rem)] font-extrabold uppercase leading-[0.81] tracking-[-0.055em]">Pessoas que<br /><span className="text-[#f26a13]">fazem a rota</span><br />acontecer.</h2></div>
              <div className="max-w-xl pb-1"><p className="dispatch-label">Campo · cuidado · comunicação</p><p className="mt-4 text-[15px] leading-7 text-black/60">Por trás de cada quilômetro, há uma equipe comprometida com a preparação, a conferência e o acompanhamento da operação. A JF Express valoriza presença, diálogo e responsabilidade em cada etapa.</p></div>
            </div>
            <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <article className="relative min-h-[500px] overflow-hidden border border-black/12 bg-[#111111] sm:min-h-[590px]">
                <img src={assets.fleetCoastline} alt="Caminhão da JF Express em rota litorânea" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/78 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 max-w-xl p-7 text-white sm:p-10"><p className="eyebrow border-white/40 text-[#ffb177]">Operação em rota</p><h3 className="mt-5 font-display text-[clamp(3rem,4.6vw,5rem)] font-bold uppercase leading-[0.82] tracking-[-0.05em]">Frota pronta<br />para <span className="text-[#ff9a59]">ir mais longe.</span></h3><p className="mt-4 max-w-md text-sm leading-6 text-white/70">A presença em campo conecta planejamento e execução, dando visibilidade ao cuidado que acompanha cada transporte.</p></div>
              </article>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
                <article className="border border-black/12 bg-white p-7 sm:p-8"><UsersRound size={28} strokeWidth={1.4} className="text-[#f26a13]" /><p className="mt-12 text-[9px] font-extrabold uppercase tracking-[0.16em] text-black/44">Equipe em campo</p><h3 className="mt-3 font-display text-3xl font-bold uppercase leading-8">Atenção a cada detalhe.</h3><p className="mt-4 text-sm leading-6 text-black/56">Profissionais envolvidos na rotina logística para apoiar a carga do início ao fim da operação.</p></article>
                <article className="border border-black/12 bg-[#111111] p-7 text-white sm:p-8"><Camera size={28} strokeWidth={1.4} className="text-[#f26a13]" /><p className="mt-12 text-[9px] font-extrabold uppercase tracking-[0.16em] text-white/48">Registros operacionais</p><h3 className="mt-3 font-display text-3xl font-bold uppercase leading-8">A rotina<br />que move.</h3><p className="mt-4 text-sm leading-6 text-white/62">Esta área está preparada para receber fotos reais da equipe em campo, carregamentos e entregas.</p></article>
              </div>
            </div>
          </div>
        </section>

        <section id="processos" className="bg-white px-5 py-24 sm:px-8 lg:px-12 lg:py-32 xl:px-20">
          <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
            <div><p className="eyebrow">Carga e descarregamento</p><p className="dispatch-label mt-5">Processo operacional · controle de ponta a ponta</p><h2 className="mt-4 font-display text-[clamp(3.4rem,5.2vw,5.8rem)] font-extrabold uppercase leading-[0.81] tracking-[-0.055em]">Cuidado que<br /><span className="text-[#f26a13]">acompanha</span><br />a carga.</h2><p className="mt-7 max-w-sm text-[15px] leading-7 text-black/60">Uma operação organizada depende de conferência, acomodação e orientação clara em cada ponto do trajeto.</p></div>
            <div>
              <div className="relative min-h-[280px] overflow-hidden border border-black/12 sm:min-h-[360px]"><img src={assets.fleetWideRoad} alt="Caminhão da JF Express em estrada durante uma rota operacional" className="absolute inset-0 h-full w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" /><p className="absolute bottom-0 left-0 bg-white px-5 py-4 text-[9px] font-extrabold uppercase tracking-[0.15em] text-black">Frota posicionada para a operação</p></div>
              <div className="grid border-l border-black/12 sm:grid-cols-3">
                {processSteps.map(({ number, icon: ProcessIcon, title, text }) => <article key={number} className="min-h-[245px] border-b border-r border-black/12 px-6 py-7 sm:px-7"><div className="flex items-start justify-between"><span className="font-display text-3xl font-bold text-[#f26a13]">{number}</span><ProcessIcon size={21} strokeWidth={1.5} className="text-black/45" /></div><h3 className="mt-12 font-display text-2xl font-bold uppercase">{title}</h3><p className="mt-3 text-sm leading-6 text-black/56">{text}</p></article>)}
              </div>
            </div>
          </div>
        </section>

        <section id="diferenciais" className="bg-white px-5 py-24 sm:px-8 lg:px-12 lg:py-32 xl:px-20">
          <div className="mx-auto grid max-w-[1280px] overflow-hidden border border-black/12 lg:grid-cols-[1.08fr_0.92fr]">
            <div className="relative min-h-[460px] overflow-hidden sm:min-h-[540px]">
              <img src={assets.fleetSunset} alt="Caminhão da frota JF Express em operação na estrada ao entardecer" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/68 via-[#111]/12 to-transparent" />
              <div className="absolute inset-y-0 left-[11%] w-px bg-white/55" aria-hidden="true" />
              <div className="absolute left-[11%] top-8 flex -translate-x-1/2 items-center gap-3 bg-white px-4 py-3 text-[9px] font-extrabold uppercase tracking-[0.14em] text-black">
                <span className="h-2 w-2 bg-[#f26a13]" /> Rota de conexão 03
              </div>
              <div className="absolute bottom-0 left-0 max-w-[430px] p-7 text-white sm:p-10">
                <p className="eyebrow border-white/40 text-[#ffb177]">Frota em movimento</p>
                <p className="mt-5 font-display text-[clamp(3rem,5vw,5rem)] font-bold uppercase leading-[0.8] tracking-[-0.05em]">Onde sua operação precisa <span className="text-[#ff9a59]">chegar.</span></p>
              </div>
            </div>
            <div className="bg-[#f8f8f6] px-6 py-12 sm:px-10 lg:px-12 lg:py-14">
              <p className="eyebrow">A forma JF de transportar</p>
              <p className="dispatch-label mt-5">Eixo operacional 02 · confiança</p>
              <h2 className="mt-4 font-display text-[clamp(2.75rem,3.8vw,4.15rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.045em]">Compromisso<br />que <span className="text-[#f26a13]">se move.</span></h2>
              <div className="mt-10 divide-y divide-black/12 border-t border-black/12">
                {commitments.map(({ icon: Icon, title, text }) => (
                  <div key={title} className="group flex gap-5 py-6">
                    <Icon size={25} strokeWidth={1.5} className="mt-1 shrink-0 text-[#f26a13]" />
                    <div>
                      <h3 className="font-display text-2xl font-bold uppercase tracking-[-0.02em]">{title}</h3>
                      <p className="mt-1 text-sm leading-6 text-black/55">{text}</p>
                    </div>
                    <MoveRight size={18} className="ml-auto mt-2 shrink-0 text-black/28 transition-transform group-hover:translate-x-1 group-hover:text-[#f26a13]" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="autotruck" className="border-y border-black/10 bg-[#f8f8f6] px-5 py-16 sm:px-8 lg:px-12 lg:py-20 xl:px-20">
          <div className="mx-auto grid max-w-[1280px] items-center gap-8 border border-black/12 bg-white p-7 sm:p-10 lg:grid-cols-[205px_1fr_auto] lg:gap-10 lg:p-12">
            <div className="w-full bg-[#111111] p-5 text-white">
              <div className="flex h-[68px] items-center justify-center"><img src={assets.autoTruckLogo} alt="Auto Truck Estética" className="max-h-full max-w-full object-contain" /></div>
              <p className="mt-4 border-t border-white/15 pt-3 text-center text-[9px] font-bold uppercase leading-4 tracking-[0.11em] text-white/65">Estética, conservação e cuidado especializado para caminhões.</p>
            </div>
            <div>
              <p className="eyebrow">Cuidado com a frota</p>
              <h2 className="mt-4 font-display text-[clamp(2.3rem,3.4vw,3.8rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.04em]">Seu caminhão também merece <span className="text-[#f26a13]">atenção.</span></h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-black/60">Para serviços de lavagem, higienização, polimento e estética de caminhões, conheça o pré-orçamento da Auto Truck Estética.</p>
            </div>
            <a href="https://3000-im3141kev7o5k8gn105md-0abc7b2a.us3.manus.computer/#pre-orcamento" target="_blank" rel="noreferrer" className="inline-flex min-h-[52px] items-center justify-center gap-3 bg-[#f26a13] px-6 text-[10px] font-extrabold uppercase tracking-[0.15em] text-white transition hover:bg-[#111111]">Pré-orçamento Auto Truck <ArrowUpRight size={17} /></a>
          </div>
        </section>

        <section className="border-y border-black/10 bg-[#111111] px-5 py-16 text-white sm:px-8 lg:px-12 xl:px-20">
          <div className="mx-auto grid max-w-[1280px] items-center gap-9 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="eyebrow border-white/35 text-[#ffb177]">Presença operacional</p>
              <p className="mt-5 max-w-2xl font-display text-[clamp(2.7rem,4.3vw,4.5rem)] font-bold uppercase leading-[0.84] tracking-[-0.04em]">Logística não é só mover. É <span className="text-[#f26a13]">resolver.</span></p>
            </div>
            <div className="border-l border-white/18 pl-6 sm:pl-8">
              <p className="text-[15px] leading-7 text-white/64">Mais do que levar uma carga de um ponto ao outro, uma boa operação aproxima negócios, sustenta prazos e permite que sua empresa siga em frente com confiança.</p>
              <a href="#contato" className="mt-6 inline-flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#ff9a59] transition hover:text-white">Fale com a JF Express <ArrowRight size={16} /></a>
            </div>
          </div>
        </section>

        <section id="central" className="bg-[#f8f8f6] px-5 py-24 sm:px-8 lg:px-12 lg:py-28 xl:px-20">
          <div className="mx-auto max-w-[1280px]">
            <div className="grid items-end gap-8 border-b border-black/13 pb-10 lg:grid-cols-[0.85fr_1.15fr]">
              <div><p className="eyebrow">Central JF Express</p><h2 className="mt-5 font-display text-[clamp(3.25rem,4.8vw,5.25rem)] font-extrabold uppercase leading-[0.84] tracking-[-0.05em]">Interfaces para<br /><span className="text-[#f26a13]">a operação.</span></h2></div>
              <div className="max-w-xl pb-1"><p className="dispatch-label">Painel de relacionamento · acesso rápido</p><p className="mt-4 text-[15px] leading-7 text-black/60">Uma jornada digital pensada para aproximar planejamento, acompanhamento e atendimento em uma interface clara.</p></div>
            </div>
            <div className="grid border-l border-black/13 md:grid-cols-3">
              {[ ["01", "Planejar transporte", "Estruture sua pré-cotação em três etapas e encaminhe pelo canal cadastral.", "#/cotacao", "Abrir cotação"], ["02", "Consultar operação", "Conheça a base, o fluxo e a lógica de cobertura da JF Express.", "#/operacao", "Ver operação"], ["03", "Acompanhar carga", "Acesse a interface de rastreamento e o canal de suporte para referências.", "#/rastrear", "Rastrear carga"] ].map(([number, title, text, href, action]) => <a key={number} href={href} className="group min-h-[285px] border-b border-r border-black/13 bg-white px-6 py-8 transition hover:bg-[#111111] hover:text-white sm:px-8"><span className="font-display text-3xl font-bold text-[#f26a13]">{number}</span><h3 className="mt-14 font-display text-[2rem] font-bold uppercase leading-8">{title}</h3><p className="mt-3 max-w-sm text-sm leading-6 text-black/58 transition group-hover:text-white/60">{text}</p><span className="mt-7 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#e85d0a]">{action} <ArrowRight size={15} /></span></a>)}
            </div>
          </div>
        </section>

        <section id="contato" className="relative overflow-hidden bg-white px-5 py-24 sm:px-8 lg:px-12 lg:py-32 xl:px-20">
          <div className="contact-rules absolute left-0 top-0 hidden h-full w-[22%] lg:block" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-[1280px] gap-14 lg:grid-cols-[1fr_0.93fr] lg:gap-24">
            <div>
              <p className="eyebrow">Vamos conversar sobre sua rota</p>
              <p className="dispatch-label mt-5">Despacho 04 · solicitação de transporte</p>
              <h2 className="mt-4 max-w-2xl font-display text-[clamp(3.8rem,5.8vw,6.1rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.055em]">Transporte<br />feito para<br /><span className="text-[#f26a13]">avançar.</span></h2>
              <p className="mt-8 max-w-md text-[15px] leading-7 text-black/60 sm:text-base">Conte o que sua operação precisa transportar. A JF Express está preparada para encontrar o caminho mais adequado para sua demanda.</p>
              <div className="mt-11 flex items-center gap-4 border-t border-black/14 pt-5">
                <img src={assets.routeMark} alt="" className="h-11 w-11 object-contain" />
                <p className="text-[10px] font-extrabold uppercase leading-5 tracking-[0.15em] text-black/52">JF Express<br />Transportadora</p>
              </div>
            </div>
            <form onSubmit={submitQuote} className="relative self-end border border-black/12 border-t-4 border-t-[#f26a13] bg-[#fafafa] p-6 shadow-[14px_14px_0_0_#f0efec] sm:p-8 lg:p-10">
              <div className="-mx-6 -mt-6 mb-7 flex items-center justify-between bg-[#111111] px-6 py-3 text-[9px] font-extrabold uppercase tracking-[0.15em] text-white sm:-mx-8 sm:-mt-8 sm:px-8 lg:-mx-10 lg:-mt-10 lg:px-10">
                <span>Mesa de despacho</span><span className="text-[#ff9a59]">Rota 04 · pronta</span>
              </div>
              <div className="flex items-start justify-between gap-5">
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#e85d0a]">Solicite uma cotação</p>
                  <h3 className="mt-2 font-display text-3xl font-bold uppercase leading-8">Sua operação começa aqui.</h3>
                </div>
                <span className="flex h-10 w-10 items-center justify-center border border-black/14 bg-white"><ArrowUpRight size={17} /></span>
              </div>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <Field label="Seu nome" name="nome" placeholder="Como podemos chamar você?" />
                <Field label="Empresa" name="empresa" placeholder="Nome da empresa" />
                <Field label="E-mail" name="email" type="email" placeholder="Seu melhor e-mail" />
                <Field label="Telefone" name="telefone" placeholder="(00) 00000-0000" />
                <label className="flex flex-col gap-2 sm:col-span-2">
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-black/44">O que você precisa transportar?</span>
                  <select name="tipo" defaultValue="" required className="h-12 w-full appearance-none border-b border-black/18 bg-transparent px-0 text-sm text-black outline-none transition focus:border-[#f26a13]">
                    <option value="" disabled>Selecione a necessidade</option>
                    <option value="fracionada">Carga fracionada</option>
                    <option value="fechada">Carga fechada</option>
                    <option value="outro">Outra necessidade</option>
                  </select>
                </label>
              </div>
              <button type="submit" className="mt-9 flex h-14 w-full items-center justify-between bg-[#111111] px-5 text-[10px] font-extrabold uppercase tracking-[0.15em] text-white transition hover:bg-[#f26a13] active:scale-[0.98]">Preparar solicitação <ArrowRight size={18} /></button>
              <div className="mt-5 grid gap-3 border-t border-black/12 pt-5 sm:grid-cols-2">
                <a href="tel:+556292158095" className="text-[10px] font-bold uppercase tracking-[0.12em] text-black/48 transition hover:text-[#e85d0a]">Telefone cadastral<span className="mt-1 block text-[12px] tracking-normal text-black">(62) 9215-8095</span></a>
                <a href="mailto:autotruck.estetica@gmail.com" className="break-all text-[10px] font-bold uppercase tracking-[0.12em] text-black/48 transition hover:text-[#e85d0a]">E-mail cadastral<span className="mt-1 block text-[12px] font-medium normal-case tracking-normal text-black">autotruck.estetica@gmail.com</span></a>
                <a href="https://www.instagram.com/jf.transportes_?igsi=ejc3cjFsajJkaXl5" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-black/48 transition hover:text-[#e85d0a] sm:col-span-2"><Instagram size={16} className="text-[#f26a13]" /> Instagram oficial <span className="normal-case tracking-normal text-black">@jf.transportes_</span></a>
              </div>
            </form>
          </div>
        </section>
        <section className="border-t border-black/10 bg-[#f8f8f6] px-5 py-20 sm:px-8 lg:px-12 xl:px-20">
          <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[0.75fr_1.25fr]">
            <div><p className="eyebrow">Dúvidas operacionais</p><h2 className="mt-5 font-display text-[clamp(3rem,4.5vw,4.9rem)] font-extrabold uppercase leading-[0.84] tracking-[-0.05em]">Perguntas que<br /><span className="text-[#f26a13]">movem.</span></h2><p className="mt-6 max-w-sm text-[15px] leading-7 text-black/60">Uma interface direta para orientar o próximo contato com a JF Express.</p></div>
            <Accordion type="single" collapsible className="border-t border-black/14">
              {[["Como solicitar uma cotação?", "Acesse a central de cotação, informe os dados da empresa, da carga e da rota. Ao concluir, a mensagem é encaminhada pelo seu aplicativo de e-mail ao canal cadastral."], ["A consulta de rastreamento já está disponível?", "A interface de acompanhamento está pronta. A consulta online será conectada ao portal operacional da JF Express; enquanto isso, o canal de atendimento pode apoiar a verificação de referências."], ["Quais informações ajudam no planejamento?", "Origem, destino, tipo de carga, volume, janela desejada e observações operacionais tornam o primeiro atendimento mais objetivo." ]].map(([question, answer]) => <AccordionItem key={question} value={question} className="border-black/14"><AccordionTrigger className="py-6 font-display text-[1.65rem] font-bold uppercase leading-6 tracking-[-0.02em] hover:no-underline">{question}</AccordionTrigger><AccordionContent className="max-w-2xl text-sm leading-7 text-black/60">{answer}</AccordionContent></AccordionItem>)}
            </Accordion>
          </div>
        </section>
      </main>

      <footer className="border-t border-black/10 bg-white px-5 py-7 sm:px-8 lg:px-12 xl:px-20">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <img src={assets.logo} alt="JF Express Transportadora" className="h-11 w-[180px] object-contain object-left" />
            <span className="h-8 w-px bg-black/15" />
            <p className="text-[9px] font-bold uppercase leading-5 tracking-[0.13em] text-black/42">Transporte rodoviário de cargas<br />Rua Maurício Santos Veloso, 158 · Anápolis/GO</p>
          </div>
          <div className="flex items-center gap-4"><p className="text-[9px] font-bold uppercase leading-5 tracking-[0.13em] text-black/40">CNPJ 61.658.141/0001-90<br />© {new Date().getFullYear()} JF Express Transportadora</p><a href="https://www.instagram.com/jf.transportes_?igsi=ejc3cjFsajJkaXl5" target="_blank" rel="noreferrer" aria-label="Instagram oficial da JF Transportes" className="flex h-9 w-9 items-center justify-center border border-black/12 text-black/60 transition hover:border-[#f26a13] hover:bg-[#f26a13] hover:text-white"><Instagram size={16} /></a></div>
        </div>
      </footer>
    </div>
  );
}

function Field({ label, name, placeholder, type = "text" }: { label: string; name: string; placeholder: string; type?: string }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-black/44">{label}</span>
      <input name={name} type={type} required placeholder={placeholder} className="h-12 border-b border-black/18 bg-transparent px-0 text-sm text-black outline-none transition placeholder:text-black/30 focus:border-[#f26a13]" />
    </label>
  );
}
