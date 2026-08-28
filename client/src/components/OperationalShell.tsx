/**
 * JF Express — Clareza em Movimento: navegação operacional premium em base branca.
 * O laranja sinaliza decisões e o preto é reservado à hierarquia e aos controles.
 */
import { useState } from "react";
const asset = (file: string) => `${import.meta.env.BASE_URL}assets/${file}`;

import { ArrowUpRight, Instagram, Menu, X } from "lucide-react";
import { Link } from "wouter";

const assets = {
  logo: asset("jf-express-logo-cortado.png"),
  routeMark: asset("jf-express-route-mark.png"),
};

const links = [
  ["Início", "/"],
  ["Operação", "/operacao"],
  ["Rastrear", "/rastrear"],
  ["Cotação", "/cotacao"],
];

export function OperationalHeader() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="route-strip" aria-hidden="true" />
      <header className="sticky top-0 z-50 border-b border-black/10 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[78px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <Link href="/" className="flex items-center" aria-label="JF Express — voltar ao início">
            <img src={assets.logo} alt="JF Express Transportadora" className="h-12 w-[170px] object-contain object-left sm:h-[58px] sm:w-[228px]" />
          </Link>
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Navegação operacional">
            {links.map(([label, href]) => <Link key={label} href={href} className="light-nav-link text-[10px] font-extrabold uppercase tracking-[0.15em] text-black/64 transition-colors hover:text-[#e85d0a]">{label}</Link>)}
          </nav>
          <Link href="/cotacao" className="hidden h-11 items-center gap-2 bg-[#111111] px-5 text-[10px] font-extrabold uppercase tracking-[0.15em] text-white transition hover:bg-[#f26a13] active:scale-[0.97] sm:flex">Cotar transporte <ArrowUpRight size={16} /></Link>
          <button onClick={() => setOpen((value) => !value)} className="flex h-11 w-11 items-center justify-center border border-black/10 bg-white sm:hidden" aria-label={open ? "Fechar menu" : "Abrir menu"}>{open ? <X size={20} /> : <Menu size={21} />}</button>
        </div>
        {open && <nav className="border-t border-black/10 bg-white px-5 py-3 sm:hidden" aria-label="Navegação mobile">{links.map(([label, href]) => <Link key={label} href={href} onClick={() => setOpen(false)} className="flex border-b border-black/8 py-4 text-[11px] font-extrabold uppercase tracking-[0.15em]">{label}</Link>)}</nav>}
      </header>
    </>
  );
}

export function OperationalFooter() {
  return (
    <footer className="border-t border-black/10 bg-white px-5 py-7 sm:px-8 lg:px-12 xl:px-20">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <img src={assets.logo} alt="JF Express Transportadora" className="h-11 w-[180px] object-contain object-left" />
          <span className="h-8 w-px bg-black/15" />
          <p className="text-[9px] font-bold uppercase leading-5 tracking-[0.13em] text-black/42">Transporte rodoviário de cargas<br />Rua Maurício Santos Veloso, 158 · Anápolis/GO</p>
        </div>
        <div className="flex items-center gap-4">
          <img src={assets.routeMark} alt="" className="h-8 w-8 object-contain" />
          <p className="text-[9px] font-bold uppercase leading-5 tracking-[0.13em] text-black/40">CNPJ 61.658.141/0001-90<br />© {new Date().getFullYear()} JF Express Transportadora</p>
          <a href="https://www.instagram.com/jf.transportes_?igsi=ejc3cjFsajJkaXl5" target="_blank" rel="noreferrer" aria-label="Instagram oficial da JF Transportes" className="ml-1 flex h-9 w-9 items-center justify-center border border-black/12 text-black/60 transition hover:border-[#f26a13] hover:bg-[#f26a13] hover:text-white"><Instagram size={16} /></a>
        </div>
      </div>
    </footer>
  );
}

export function DispatchTag({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return <p className={`dispatch-label ${dark ? "border-white/20 text-white/48" : ""}`}>{children}</p>;
}
