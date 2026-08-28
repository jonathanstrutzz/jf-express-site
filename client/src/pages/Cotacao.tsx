/**
 * JF Express — Clareza em Movimento: formulário detalhado de orçamento por e-mail.
 * Organiza dados comerciais, da carga e da rota para reduzir a ida e volta operacional.
 */
import { FormEvent, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  CircleDollarSign,
  ClipboardList,
  FileText,
  ImagePlus,
  Mail,
  MapPin,
  MessageCircle,
  PackageOpen,
  Phone,
  Paperclip,
  Send,
  ShieldCheck,
  Timer,
  Trash2,
  Truck,
  UploadCloud,
  UserRound,
  Weight,
} from "lucide-react";
import { Link } from "wouter";
import { DispatchTag, OperationalFooter, OperationalHeader } from "@/components/OperationalShell";

const steps = [
  { label: "Contato", description: "Dados comerciais", icon: UserRound },
  { label: "Carga", description: "Especificações", icon: PackageOpen },
  { label: "Rota", description: "Origem e destino", icon: MapPin },
];

type FormValues = Record<string, string>;

export default function Cotacao() {
  const [step, setStep] = useState(0);
  const [formValues, setFormValues] = useState<FormValues>({});
  const [attachments, setAttachments] = useState<File[]>([]);
  const [attachmentNotice, setAttachmentNotice] = useState("");
  const [preparedQuote, setPreparedQuote] = useState<FormValues | null>(null);

  const maxAttachments = 5;
  const maxAttachmentSize = 10 * 1024 * 1024;
  const whatsappNumber = "556292158095";

  function updateValue(name: string, value: string) {
    setFormValues((current) => ({ ...current, [name]: value }));
  }

  function selectAttachments(fileList: FileList | null) {
    if (!fileList) return;
    const acceptedTypes = ["application/pdf", "image/jpeg", "image/png", "image/webp"];
    const selected = Array.from(fileList);
    const unsupported = selected.filter((file) => !acceptedTypes.includes(file.type));
    const oversized = selected.filter((file) => acceptedTypes.includes(file.type) && file.size > maxAttachmentSize);
    const eligible = selected.filter((file) => acceptedTypes.includes(file.type) && file.size <= maxAttachmentSize);
    const remainingSlots = Math.max(0, maxAttachments - attachments.length);
    const accepted = eligible.slice(0, remainingSlots);
    const notices = [];
    if (unsupported.length) notices.push("Arquivos não aceitos foram ignorados. Use PDF, JPG, PNG ou WEBP.");
    if (oversized.length) notices.push(`Arquivo acima de 10 MB não foi incluído: ${oversized.map((file) => file.name).join(", ")}.`);
    if (eligible.length > remainingSlots) notices.push(`Limite de ${maxAttachments} anexos atingido. Alguns arquivos não foram incluídos.`);
    if (accepted.length) notices.push("Arquivo selecionado. Anexe-o manualmente no e-mail ou WhatsApp antes do envio.");
    setAttachments((current) => [...current, ...accepted]);
    setAttachmentNotice(notices.join(" "));
  }

  function removeAttachment(index: number) {
    setAttachments((current) => current.filter((_, currentIndex) => currentIndex !== index));
    setAttachmentNotice("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const currentValues = Object.fromEntries(new FormData(event.currentTarget).entries()) as FormValues;
    const values = { ...formValues, ...currentValues };
    setFormValues(values);

    if (step < steps.length - 1) {
      setStep((current) => current + 1);
      return;
    }

    const body = buildEmailBody(values, attachments);
    setPreparedQuote(values);
  }

  function buildEmailBody(values: FormValues, selectedAttachments: File[]) {
    return [
      "SOLICITAÇÃO DE ORÇAMENTO — JF EXPRESS",
      "",
      "DADOS DO CONTATO",
      `Nome: ${values.nome ?? ""}`,
      `Empresa: ${values.empresa ?? ""}`,
      `CNPJ: ${values.cnpj ?? "Não informado"}`,
      `E-mail: ${values.email ?? ""}`,
      `Telefone / WhatsApp: ${values.telefone ?? ""}`,
      `Preferência de contato: ${values.preferencia ?? "Não informada"}`,
      "",
      "DADOS DA CARGA",
      `Tipo de carga: ${values.tipoCarga ?? ""}`,
      `Descrição: ${values.descricaoCarga ?? ""}`,
      `Peso aproximado: ${values.peso ?? "Não informado"}`,
      `Quantidade de volumes: ${values.volumes ?? "Não informado"}`,
      `Dimensões / cubagem: ${values.dimensoes ?? "Não informado"}`,
      `Produto perigoso: ${values.perigoso ?? "Não informado"}`,
      `Valor declarado: ${values.valor ?? "Não informado"}`,
      "",
      "ROTA E OPERAÇÃO",
      `Origem: ${values.origem ?? ""}`,
      `Destino: ${values.destino ?? ""}`,
      `Data desejada de coleta: ${values.dataColeta ?? "Não informada"}`,
      `Prazo desejado: ${values.prazo ?? "Não informado"}`,
      `Modalidade: ${values.modalidade ?? "Não informada"}`,
      `Frequência: ${values.frequencia ?? "Não informada"}`,
      `Observações: ${values.observacoes ?? "Não informadas"}`,
      "",
      "ARQUIVOS SELECIONADOS PARA ANEXO MANUAL",
      selectedAttachments.length ? selectedAttachments.map((file) => `- ${file.name}`).join("\n") : "- Nenhum arquivo selecionado",
      "",
      "IMPORTANTE: os arquivos listados devem ser anexados manualmente ao e-mail antes do envio.",
    ].join("\n");
  }

  function openEmail() {
    if (!preparedQuote) return;
    const subject = encodeURIComponent(`Solicitação de orçamento — ${preparedQuote.empresa || preparedQuote.nome || "JF Express"}`);
    window.location.href = `mailto:autotruck.estetica@gmail.com?subject=${subject}&body=${encodeURIComponent(buildEmailBody(preparedQuote, attachments))}`;
  }

  function buildWhatsappText(values: FormValues) {
    return [
      "*SOLICITAÇÃO DE ORÇAMENTO — JF EXPRESS*",
      `Contato: ${values.nome ?? ""} | ${values.empresa ?? ""}`,
      `Telefone: ${values.telefone ?? ""}`,
      `Carga: ${values.tipoCarga ?? ""} | ${values.descricaoCarga ?? ""}`,
      `Peso/volume: ${values.peso ?? "Não informado"} | ${values.volumes ?? "Não informado"}`,
      `Rota: ${values.origem ?? ""} → ${values.destino ?? ""}`,
      `Coleta: ${values.dataColeta ?? "A combinar"} | Prazo: ${values.prazo ?? "A combinar"}`,
      attachments.length ? `Arquivos selecionados para anexo manual: ${attachments.map((file) => file.name).join(", ")}` : "Sem arquivos selecionados.",
      "Observação: anexarei os documentos e fotos nesta conversa.",
    ].join("\n");
  }

  const activeStep = steps[step];
  const ActiveIcon = activeStep.icon;

  return (
    <div className="min-h-screen bg-white text-[#131313]">
      <OperationalHeader />
      <main>
        <section className="relative overflow-hidden bg-[#f8f8f6] px-5 py-16 sm:px-8 lg:px-12 lg:py-24 xl:px-20">
          <div className="light-grid absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto max-w-[1280px]">
            <Link href="/" className="inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.15em] text-black/52 transition hover:text-[#f26a13]"><ArrowLeft size={15} /> Voltar ao site</Link>
            <div className="mt-10 grid gap-12 lg:grid-cols-[0.82fr_1.18fr]">
              <div>
                <p className="eyebrow">Solicitação de orçamento</p>
                <DispatchTag>Despacho 04 · dados operacionais</DispatchTag>
                <h1 className="mt-4 font-display text-[clamp(3.8rem,5.8vw,6.2rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.055em]">Sua rota<br />começa <span className="text-[#f26a13]">aqui.</span></h1>
                <p className="mt-7 max-w-md text-[15px] leading-7 text-black/60">Informe o que a JF Express precisa saber para avaliar sua demanda. Ao concluir, a solicitação será preparada no seu aplicativo de e-mail.</p>
              </div>
              <div className="self-end border-l border-black/12 pl-6 sm:pl-10">
                <p className="font-display text-[1.85rem] font-bold uppercase leading-8">Dados completos para uma análise mais objetiva.</p>
                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  <p className="flex gap-3 text-sm leading-6 text-black/58"><Check size={17} className="mt-1 shrink-0 text-[#f26a13]" />Contato comercial e preferência de retorno.</p>
                  <p className="flex gap-3 text-sm leading-6 text-black/58"><Check size={17} className="mt-1 shrink-0 text-[#f26a13]" />Carga, volumes, requisitos e valor declarado.</p>
                  <p className="flex gap-3 text-sm leading-6 text-black/58"><Check size={17} className="mt-1 shrink-0 text-[#f26a13]" />Origem, destino, data e prazo desejado.</p>
                  <p className="flex gap-3 text-sm leading-6 text-black/58"><Check size={17} className="mt-1 shrink-0 text-[#f26a13]" />Mensagem organizada para encaminhamento por e-mail.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28 xl:px-20">
          <div className="mx-auto grid max-w-[1280px] gap-10 lg:grid-cols-[0.26fr_0.74fr]">
            <aside className="lg:pt-4">
              <p className="bg-[#111111] px-3 py-2 text-[9px] font-extrabold uppercase tracking-[0.16em] text-white">Etapas da solicitação</p>
              <ol className="mt-6 space-y-3">
                {steps.map(({ label, description, icon: Icon }, index) => (
                  <li key={label} className={`flex items-center gap-4 border border-black/10 px-4 py-4 transition ${index === step ? "border-[#f26a13] bg-[#fff8f4]" : index < step ? "bg-white" : "bg-[#fafafa] text-black/38"}`}>
                    <span className={`flex h-8 w-8 items-center justify-center text-[10px] font-extrabold ${index === step ? "bg-[#f26a13] text-white" : "bg-black/6 text-black/50"}`}>0{index + 1}</span>
                    <span><span className="block text-[10px] font-extrabold uppercase tracking-[0.12em]">{label}</span><span className="mt-1 block text-[11px] text-black/48">{description}</span></span>
                    <Icon size={17} className="ml-auto text-[#f26a13]" strokeWidth={1.6} />
                  </li>
                ))}
              </ol>
              <div className="mt-8 border border-black/10 bg-[#fafafa] p-5">
                <ShieldCheck size={21} className="text-[#f26a13]" />
                <p className="mt-4 text-[10px] font-extrabold uppercase tracking-[0.13em]">Envio pelo seu e-mail</p>
                <p className="mt-2 text-sm leading-6 text-black/56">O formulário não armazena dados no site. A solicitação será aberta no cliente de e-mail do solicitante.</p>
              </div>
            </aside>

            <form onSubmit={handleSubmit} className="border border-black/12 border-t-4 border-t-[#f26a13] bg-white p-6 sm:p-8 lg:p-10">
              {preparedQuote ? (
                <div className="success-panel py-6 sm:py-10">
                  <span className="flex h-14 w-14 items-center justify-center bg-[#f26a13] text-white"><CheckCircle2 size={30} strokeWidth={1.8} /></span>
                  <p className="mt-7 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#e85d0a]">Solicitação preparada</p>
                  <h2 className="mt-3 max-w-xl font-display text-[clamp(3rem,4.6vw,4.8rem)] font-extrabold uppercase leading-[0.84] tracking-[-0.05em]">Tudo pronto<br />para <span className="text-[#f26a13]">enviar.</span></h2>
                  <p className="mt-5 max-w-xl text-[15px] leading-7 text-black/60">A solicitação foi organizada com os dados de contato, carga e rota. Escolha o canal de encaminhamento e, se houver documentos selecionados, anexe-os manualmente antes de enviar.</p>
                  <div className="mt-8 grid gap-3 border-y border-black/12 py-6 sm:grid-cols-3">
                    <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-black/46"><span className="block font-display text-2xl text-black">{preparedQuote.tipoCarga || "Carga"}</span>Tipo informado</p>
                    <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-black/46"><span className="block font-display text-2xl text-black">{attachments.length}</span>Anexo(s)</p>
                    <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-black/46"><span className="block truncate font-display text-2xl text-black">{preparedQuote.origem || "Rota"}</span>Origem</p>
                  </div>
                  <div className="mt-8 grid gap-3 sm:grid-cols-2">
                    <button type="button" onClick={openEmail} className="flex min-h-[54px] items-center justify-between bg-[#111111] px-5 text-[10px] font-extrabold uppercase tracking-[0.15em] text-white transition hover:bg-[#f26a13]">Abrir e-mail <Mail size={17} /></button>
                    <a href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(buildWhatsappText(preparedQuote))}`} target="_blank" rel="noreferrer" className="flex min-h-[54px] items-center justify-between bg-[#f26a13] px-5 text-[10px] font-extrabold uppercase tracking-[0.15em] text-white transition hover:bg-[#111111]">Abrir WhatsApp <MessageCircle size={17} /></a>
                  </div>
                  <button type="button" onClick={() => setPreparedQuote(null)} className="mt-5 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-black/54 transition hover:text-[#f26a13]"><ArrowLeft size={16} /> Editar informações</button>
                </div>
              ) : <>
              <div className="-mx-6 -mt-6 mb-7 flex items-center justify-between bg-[#111111] px-6 py-3 text-[9px] font-extrabold uppercase tracking-[0.15em] text-white sm:-mx-8 sm:-mt-8 sm:px-8 lg:-mx-10 lg:-mt-10 lg:px-10">
                <span>Documento de despacho</span><span className="bg-[#f26a13] px-2 py-1 text-white">Rota 0{step + 1} / 03</span>
              </div>
              <div className="flex items-start justify-between gap-5 border-b border-black/12 pb-6">
                <div>
                  <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#e85d0a]">Etapa 0{step + 1} de 03</p>
                  <h2 className="mt-2 font-display text-3xl font-bold uppercase leading-8">{activeStep.label}</h2>
                  <p className="mt-2 text-sm leading-6 text-black/56">{activeStep.description}</p>
                </div>
                <span className="flex h-11 w-11 items-center justify-center border border-black/12 bg-white text-[#f26a13]"><ActiveIcon size={21} strokeWidth={1.5} /></span>
              </div>

              {step === 0 && (
                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  <Field label="Nome completo" name="nome" placeholder="Como podemos chamar você?" required value={formValues.nome} onChange={updateValue} icon={UserRound} />
                  <Field label="Empresa" name="empresa" placeholder="Nome da empresa" required value={formValues.empresa} onChange={updateValue} icon={Building2} />
                  <Field label="CNPJ" name="cnpj" placeholder="00.000.000/0000-00" value={formValues.cnpj} onChange={updateValue} icon={ClipboardList} />
                  <Field label="E-mail comercial" name="email" type="email" placeholder="voce@empresa.com.br" required value={formValues.email} onChange={updateValue} icon={Mail} />
                  <Field label="Telefone / WhatsApp" name="telefone" placeholder="(00) 00000-0000" required value={formValues.telefone} onChange={updateValue} icon={Phone} />
                  <SelectField label="Preferência de retorno" name="preferencia" required value={formValues.preferencia} onChange={updateValue} options={["WhatsApp", "Ligação", "E-mail"]} />
                </div>
              )}

              {step === 1 && (
                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  <SelectField label="Tipo de carga" name="tipoCarga" required value={formValues.tipoCarga} onChange={updateValue} options={["Carga fracionada", "Carga fechada", "Carga paletizada", "Carga seca", "Outro tipo de carga"]} />
                  <SelectField label="Produto perigoso?" name="perigoso" required value={formValues.perigoso} onChange={updateValue} options={["Não", "Sim", "Preciso de orientação"]} />
                  <Field label="Peso aproximado" name="peso" placeholder="Ex.: 1.200 kg" value={formValues.peso} onChange={updateValue} icon={Weight} />
                  <Field label="Quantidade de volumes" name="volumes" placeholder="Ex.: 08 pallets" value={formValues.volumes} onChange={updateValue} icon={PackageOpen} />
                  <Field label="Dimensões / cubagem" name="dimensoes" placeholder="Ex.: 2,4 m³" value={formValues.dimensoes} onChange={updateValue} icon={Truck} />
                  <Field label="Valor declarado" name="valor" placeholder="Ex.: R$ 25.000" value={formValues.valor} onChange={updateValue} icon={CircleDollarSign} />
                  <TextAreaField label="Descrição da carga" name="descricaoCarga" placeholder="Descreva os produtos, cuidados necessários ou demais características." required value={formValues.descricaoCarga} onChange={updateValue} className="sm:col-span-2" />
                  <div className="sm:col-span-2 border border-black/12 bg-white p-5">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.14em]"><Paperclip size={16} className="text-[#f26a13]" /> Documentos e fotos da carga</p>
                        <p className="mt-2 max-w-lg text-sm leading-6 text-black/56">Selecione notas fiscais, romaneios ou imagens para incluir na solicitação. Ao final, anexe os arquivos manualmente no e-mail que será aberto.</p>
                      </div>
                      <label className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 bg-[#f26a13] px-4 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-[#111111]">
                        <UploadCloud size={16} /> Selecionar arquivos
                        <input type="file" accept="application/pdf,image/jpeg,image/png,image/webp" multiple className="sr-only" onChange={(event) => selectAttachments(event.target.files)} />
                      </label>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2 text-[9px] font-bold uppercase tracking-[0.12em] text-black/42"><span>PDF</span><span>JPG</span><span>PNG</span><span>WEBP</span><span>Até 5 arquivos</span><span>Máx. 10 MB por arquivo</span></div>
                    {attachmentNotice && <p className="mt-4 border-l-2 border-[#f26a13] pl-3 text-xs leading-5 text-black/58">{attachmentNotice}</p>}
                    {attachments.length > 0 && <ul className="mt-5 divide-y divide-black/10 border-y border-black/10">{attachments.map((file, index) => <li key={`${file.name}-${index}`} className="flex items-center gap-3 py-3"><span className="flex h-8 w-8 items-center justify-center bg-[#f8f8f6] text-[#f26a13]">{file.type === "application/pdf" ? <FileText size={16} /> : <ImagePlus size={16} />}</span><span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold text-black/78">{file.name}</span><span className="block text-[10px] font-bold uppercase tracking-[0.1em] text-black/42">{formatFileSize(file.size)}</span></span><button type="button" onClick={() => removeAttachment(index)} className="flex h-8 w-8 items-center justify-center text-black/42 transition hover:bg-[#111111] hover:text-white" aria-label={`Remover ${file.name}`}><Trash2 size={15} /></button></li>)}</ul>}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  <Field label="Origem" name="origem" placeholder="Cidade / UF ou CEP" required value={formValues.origem} onChange={updateValue} icon={MapPin} />
                  <Field label="Destino" name="destino" placeholder="Cidade / UF ou CEP" required value={formValues.destino} onChange={updateValue} icon={MapPin} />
                  <Field label="Data desejada de coleta" name="dataColeta" type="date" placeholder="Selecione a data" value={formValues.dataColeta} onChange={updateValue} icon={CalendarDays} />
                  <Field label="Prazo desejado" name="prazo" placeholder="Ex.: até 3 dias úteis" value={formValues.prazo} onChange={updateValue} icon={Timer} />
                  <SelectField label="Modalidade desejada" name="modalidade" value={formValues.modalidade} onChange={updateValue} options={["A definir com a JF Express", "Fracionada", "Fechada", "Dedicada"]} />
                  <SelectField label="Frequência da demanda" name="frequencia" value={formValues.frequencia} onChange={updateValue} options={["Demanda pontual", "Semanal", "Quinzenal", "Mensal", "Recorrente"]} />
                  <TextAreaField label="Observações da operação" name="observacoes" placeholder="Informe janela de recebimento, restrições de acesso, necessidade de agendamento ou outros detalhes." value={formValues.observacoes} onChange={updateValue} className="sm:col-span-2" />
                  {attachments.length > 0 && <div className="sm:col-span-2 flex items-start gap-3 border border-[#f26a13]/25 bg-[#fff8f4] p-4"><Paperclip size={17} className="mt-0.5 shrink-0 text-[#f26a13]" /><p className="text-sm leading-6 text-black/62"><strong>{attachments.length} arquivo(s) selecionado(s).</strong> A lista será incluída no corpo do e-mail. Anexe os arquivos manualmente antes de enviar a mensagem.</p></div>}
                </div>
              )}

              <div className="mt-9 flex items-center justify-between gap-5 border-t border-black/12 pt-6">
                {step > 0 ? <button type="button" onClick={() => setStep((current) => current - 1)} className="inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-black/55 transition hover:text-[#f26a13]"><ArrowLeft size={16} /> Voltar</button> : <a href="tel:+556292158095" className="inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-black/55 transition hover:text-[#f26a13]"><Phone size={16} /> Falar agora</a>}
                <button type="submit" className="flex min-h-[52px] items-center gap-3 bg-[#f26a13] px-6 text-[10px] font-extrabold uppercase tracking-[0.15em] text-white transition hover:bg-[#111111]">
                  {step === steps.length - 1 ? <><Send size={16} /> Preparar e-mail</> : <>Continuar <ArrowRight size={16} /></>}
                </button>
              </div>
              </>}
            </form>
          </div>
        </section>
      </main>
      <OperationalFooter />
    </div>
  );
}

function Field({ label, name, placeholder, type = "text", required = false, value, onChange, icon: Icon }: { label: string; name: string; placeholder: string; type?: string; required?: boolean; value?: string; onChange: (name: string, value: string) => void; icon?: typeof UserRound }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-black/44">{label}</span>
      <span className="flex items-center gap-3 border-b border-black/18 focus-within:border-[#f26a13]">
        {Icon && <Icon size={16} className="shrink-0 text-[#f26a13]" strokeWidth={1.6} />}
        <input name={name} type={type} required={required} value={value ?? ""} onChange={(event) => onChange(name, event.target.value)} placeholder={placeholder} className="h-12 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-black/30" />
      </span>
    </label>
  );
}

function SelectField({ label, name, required = false, value, onChange, options }: { label: string; name: string; required?: boolean; value?: string; onChange: (name: string, value: string) => void; options: string[] }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-black/44">{label}</span>
      <select name={name} required={required} value={value ?? ""} onChange={(event) => onChange(name, event.target.value)} className="h-12 border-b border-black/18 bg-transparent px-0 text-sm outline-none focus:border-[#f26a13]">
        <option value="" disabled>Selecione uma opção</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </label>
  );
}

function TextAreaField({ label, name, placeholder, required = false, value, onChange, className = "" }: { label: string; name: string; placeholder: string; required?: boolean; value?: string; onChange: (name: string, value: string) => void; className?: string }) {
  return (
    <label className={`flex flex-col gap-2 ${className}`}>
      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-black/44">{label}</span>
      <textarea name={name} required={required} value={value ?? ""} onChange={(event) => onChange(name, event.target.value)} rows={4} placeholder={placeholder} className="resize-none border-b border-black/18 bg-transparent py-3 text-sm leading-6 outline-none placeholder:text-black/30 focus:border-[#f26a13]" />
    </label>
  );
}

function formatFileSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
