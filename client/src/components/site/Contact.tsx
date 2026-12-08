import { CheckCircle2, Mail, MapPin, MessageCircle, Send, ShieldCheck } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import type { SiteContent } from "@shared/content";
import { PlatformIcon, Reveal, SectionHeading } from "./primitives";

type FormState = { name: string; email: string; subject: string; message: string };

const DEFAULT_WHATSAPP = "5511961526673";

function normalizeWhatsAppNumber(raw?: string) {
  const digits = (raw || "").replace(/\D/g, "");
  if (digits.length >= 12) return digits;
  if (digits.length === 10 || digits.length === 11) return `55${digits}`;
  return DEFAULT_WHATSAPP;
}

function buildContactWhatsAppUrl(whatsappNumber: string, form: FormState) {
  const lines = [
    "Olá! Vim pelo site do *GIBA Podcast*.",
    "",
    `*Assunto:* ${form.subject.trim()}`,
    `*Nome:* ${form.name.trim()}`,
    `*E-mail:* ${form.email.trim()}`,
    "",
    "*Mensagem:*",
    form.message.trim(),
  ];
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function Contact({ content }: { content: SiteContent }) {
  const { contact, social } = content;
  const whatsappNumber = normalizeWhatsAppNumber(contact.whatsapp);

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: contact.subjects[0] ?? "Outro assunto",
    message: "",
  });
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState<string | null>(null);

  const update = (field: keyof FormState) => (event: { target: { value: string } }) =>
    setForm(current => ({ ...current, [field]: event.target.value }));

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();

    if (form.name.trim().length < 2) {
      toast.error("Informe seu nome.");
      return;
    }
    if (!form.email.trim()) {
      toast.error("Informe seu e-mail.");
      return;
    }
    if (form.message.trim().length < 5) {
      toast.error("Escreva uma breve mensagem antes de enviar.");
      return;
    }

    const whatsappUrl = buildContactWhatsAppUrl(whatsappNumber, form);
    setLastWhatsAppUrl(whatsappUrl);

    const opened = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    if (!opened) {
      window.location.href = whatsappUrl;
    }

    toast.success("Abrindo WhatsApp com sua mensagem pronta para envio!");
  };

  const resetForm = () => {
    setLastWhatsAppUrl(null);
    setForm({
      name: "",
      email: "",
      subject: contact.subjects[0] ?? "Outro assunto",
      message: "",
    });
  };

  return (
    <section id="contato" className="relative py-24 lg:py-28">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow={contact.eyebrow}
            title={contact.title}
            description={contact.description}
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="flex flex-col gap-4">
            <div className="card-surface flex items-start gap-4 p-6">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-brand/25 bg-brand/10 text-brand">
                <Mail className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  E-mail da produção
                </p>
                <a
                  href={`mailto:${contact.email}`}
                  className="mt-1 block truncate text-[1rem] font-medium text-white hover:text-brand"
                >
                  {contact.email}
                </a>
              </div>
            </div>

            <div className="card-surface flex items-start gap-4 p-6">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-brand/25 bg-brand/10 text-brand">
                <MapPin className="size-5" />
              </span>
              <div>
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  Onde gravamos
                </p>
                <p className="mt-1 text-[1rem] font-medium text-white">{contact.location}</p>
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-[#25D366] hover:underline"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  WhatsApp: (11) 96152-6673
                </a>
              </div>
            </div>

            <div className="card-surface flex flex-col gap-4 p-6">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Acompanhe
              </p>
              <div className="flex flex-wrap gap-2">
                {social.map(link => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-[0.82rem] text-white transition hover:border-brand/60 hover:text-brand"
                  >
                    <PlatformIcon platform={link.platform} className="size-4" />
                    {link.platform}
                  </a>
                ))}
              </div>
              <p className="flex items-start gap-2 text-[0.78rem] leading-relaxed text-muted-foreground">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-brand" />
                Seus dados são usados apenas para responder à sua mensagem.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="card-surface relative overflow-hidden p-6 sm:p-8">
              <div className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full bg-brand/10 blur-3xl" />
              {lastWhatsAppUrl ? (
                <div className="relative flex min-h-[420px] flex-col items-center justify-center gap-4 text-center">
                  <span className="grid size-16 place-items-center rounded-full border border-[#25D366]/50 bg-[#25D366]/15 text-[#25D366]">
                    <CheckCircle2 className="size-8" />
                  </span>
                  <h3 className="font-display text-2xl uppercase text-white">
                    Mensagem pronta no WhatsApp
                  </h3>
                  <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
                    Abrimos o WhatsApp com todas as suas informações preenchidas. É só tocar em
                    enviar por lá!
                  </p>
                  <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={lastWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn bg-[#25D366] text-[#04140a] shadow-[0_0_28px_-8px_rgba(37,211,102,0.85)] hover:bg-[#3bf07c]"
                    >
                      <MessageCircle className="size-4" />
                      Abrir no WhatsApp
                    </a>
                    <button type="button" onClick={resetForm} className="btn btn-ghost">
                      Enviar outra mensagem
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="relative flex flex-col gap-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="flex flex-col gap-2 text-[0.78rem] font-medium text-[#b8c5ca]">
                      Seu nome
                      <input
                        required
                        minLength={2}
                        maxLength={160}
                        value={form.name}
                        onChange={update("name")}
                        className="field"
                        placeholder="Como podemos te chamar?"
                        autoComplete="name"
                      />
                    </label>
                    <label className="flex flex-col gap-2 text-[0.78rem] font-medium text-[#b8c5ca]">
                      E-mail
                      <input
                        required
                        type="email"
                        maxLength={320}
                        value={form.email}
                        onChange={update("email")}
                        className="field"
                        placeholder="voce@empresa.com"
                        autoComplete="email"
                      />
                    </label>
                  </div>

                  <label className="flex flex-col gap-2 text-[0.78rem] font-medium text-[#b8c5ca]">
                    Assunto
                    <select value={form.subject} onChange={update("subject")} className="field">
                      {contact.subjects.map(subject => (
                        <option key={subject} value={subject}>
                          {subject}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-2 text-[0.78rem] font-medium text-[#b8c5ca]">
                    Mensagem
                    <textarea
                      required
                      minLength={5}
                      maxLength={5000}
                      rows={6}
                      value={form.message}
                      onChange={update("message")}
                      className="field resize-none"
                      placeholder="Conte o que você tem em mente: pauta, convite, parceria..."
                    />
                  </label>

                  <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-[0.72rem] text-[#8ba0a8]">
                      <MessageCircle className="size-3.5 text-[#25D366]" aria-hidden="true" />
                      Abre direto no WhatsApp com os dados preenchidos.
                    </span>
                    <button type="submit" className="btn btn-primary">
                      <Send className="size-4" />
                      Enviar mensagem
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
