"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowUpRight,
  Check,
  CircleAlert,
  CircleCheck,
  Copy,
  LoaderCircle,
  Lock,
  Mail,
  Send,
} from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/lib/content";
import {
  contactLimits,
  normalizeContactValues,
  validateContact,
  type ContactField,
  type ContactValues,
} from "@/lib/validation";
import { cn } from "@/lib/utils";

type FeedbackKind = "success" | "error" | "info";

type Feedback = {
  kind: FeedbackKind;
  title: string;
  message: string;
  mailto?: string;
};

const initialValues: ContactValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const githubHost = new URL(siteConfig.github).hostname.replace(/^www\./, "");
const linkedinHost = new URL(siteConfig.linkedin).hostname.replace(/^www\./, "");

function buildMailto(values: ContactValues): string {
  const subject = encodeURIComponent(values.subject || "Portfolio");
  const body = encodeURIComponent(
    [values.message, "", `${values.name} — ${values.email}`].join("\n"),
  );
  return `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: ContactField;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-xs font-medium text-white/70"
      >
        {label} <span aria-hidden="true" className="text-primary">*</span>
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-[11px] text-red-300">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function Contact() {
  const { dictionary } = useLanguage();
  const [values, setValues] = useState<ContactValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [copied, setCopied] = useState(false);
  const feedbackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  useEffect(() => {
    if (feedback) feedbackRef.current?.focus();
  }, [feedback]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const updateField = (field: ContactField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));

    if (errors[field]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[field];
        return next;
      });
    }

    if (feedback && feedback.kind !== "success") setFeedback(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const normalized = normalizeContactValues(values);
    const invalidFields = validateContact(normalized);

    if (invalidFields.length > 0) {
      setErrors(
        Object.fromEntries(
          invalidFields.map((field) => [field, dictionary.contact.validation[field]]),
        ),
      );
      setFeedback({
        kind: "error",
        title: dictionary.contact.invalidTitle,
        message: dictionary.contact.invalidMessage,
      });
      return;
    }

    setErrors({});
    setFeedback(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...normalized, company: honeypot }),
      });

      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
        code?: string;
      } | null;

      if (response.ok && result?.ok) {
        setValues(initialValues);
        setFeedback({
          kind: "success",
          title: dictionary.contact.successTitle,
          message: dictionary.contact.successMessage,
        });
        return;
      }

      if (response.status === 503 || result?.code === "NOT_CONFIGURED") {
        setFeedback({
          kind: "info",
          title: dictionary.contact.notConfiguredTitle,
          message: dictionary.contact.notConfiguredMessage,
          mailto: buildMailto(normalized),
        });
        return;
      }

      setFeedback({
        kind: "error",
        title: dictionary.contact.errorTitle,
        message: dictionary.contact.errorMessage,
      });
    } catch {
      setFeedback({
        kind: "error",
        title: dictionary.contact.errorTitle,
        message: dictionary.contact.errorMessage,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputClasses = (field: ContactField) =>
    cn(
      "w-full rounded-xl border bg-white/[0.03] px-3.5 text-sm text-white placeholder:text-white/25 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary/25",
      errors[field]
        ? "border-red-400/40 focus:border-red-400/60"
        : "border-white/10 focus:border-primary/50",
    );

  const contactCards = [
    {
      label: dictionary.contact.githubLabel,
      value: githubHost,
      href: siteConfig.github,
      icon: GitHubIcon,
      external: true,
    },
    {
      label: dictionary.contact.linkedinLabel,
      value: linkedinHost,
      href: siteConfig.linkedin,
      icon: LinkedInIcon,
      external: true,
    },
    {
      label: dictionary.contact.whatsappLabel,
      value: dictionary.contact.whatsappValue,
      href: siteConfig.whatsapp,
      icon: WhatsAppIcon,
      external: true,
    },
  ];

  const FeedbackIcon =
    feedback?.kind === "success"
      ? CircleCheck
      : feedback?.kind === "error"
        ? CircleAlert
        : Mail;

  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="shell">
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.09] bg-[#060a13]/75 shadow-[0_50px_130px_-60px_rgba(0,0,0,1)] backdrop-blur-xl lg:rounded-[2rem]">
          <div className="absolute -right-32 -top-32 size-96 rounded-full bg-primary/10 blur-[110px]" />
          <div className="absolute -bottom-40 -left-32 size-96 rounded-full bg-cyan-400/8 blur-[120px]" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

          <div className="relative grid lg:grid-cols-[0.92fr_1.08fr]">
            <div className="p-6 sm:p-8 lg:p-10 xl:p-12">
              <SectionHeading
                id="contact-title"
                kicker={dictionary.contact.kicker}
                title={dictionary.contact.title}
                description={dictionary.contact.description}
              />

              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-1.5 text-[11px] font-medium text-emerald-300">
                <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                {dictionary.contact.availability}
              </div>

              <div className="mt-8 space-y-2.5">
                <div className="group flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3.5 transition-colors duration-300 hover:border-primary/25 hover:bg-primary/[0.03]">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                    <Mail className="size-[17px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/35">
                      {dictionary.contact.emailLabel}
                    </p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="mt-0.5 block truncate text-sm text-white/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label={`${copied ? dictionary.common.copied : dictionary.common.copy} ${siteConfig.email}`}
                    className="grid size-9 shrink-0 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-muted-foreground transition-colors hover:border-primary/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
                  >
                    {copied ? (
                      <Check className="size-3.5 text-emerald-300" />
                    ) : (
                      <Copy className="size-3.5" />
                    )}
                  </button>
                </div>

                {contactCards.map(({ label, value, href, icon: Icon, external }) => (
                  <a
                    key={label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="group flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3.5 transition-colors duration-300 hover:border-primary/25 hover:bg-primary/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-white/65 transition-colors group-hover:border-primary/20 group-hover:text-primary">
                      <Icon className="size-[17px]" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-white/35">
                        {label}
                      </span>
                      <span className="mt-0.5 block truncate text-sm text-white/80 transition-colors group-hover:text-white">
                        {value}
                      </span>
                    </span>
                    <ArrowUpRight className="size-4 shrink-0 text-white/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                  </a>
                ))}
              </div>

              <p className="mt-6 text-[11px] leading-relaxed text-muted-foreground/70">
                {dictionary.contact.privacyNote}
              </p>
            </div>

            <div className="border-t border-white/[0.08] p-6 sm:p-8 lg:border-s lg:border-t-0 lg:p-10 xl:p-12">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-white">
                    {dictionary.contact.formTitle}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {dictionary.contact.formDescription}
                  </p>
                </div>
                <span className="hidden size-10 shrink-0 place-items-center rounded-xl border border-primary/20 bg-primary/10 text-primary sm:grid">
                  <Send className="size-[17px]" />
                </span>
              </div>

              <form
                onSubmit={handleSubmit}
                noValidate
                aria-busy={submitting}
                className="mt-6 space-y-4"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    id="name"
                    label={dictionary.contact.name}
                    error={errors.name}
                  >
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      minLength={contactLimits.name.min}
                      maxLength={contactLimits.name.max}
                      placeholder={dictionary.contact.namePlaceholder}
                      value={values.name}
                      onChange={(event) => updateField("name", event.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      className={cn(inputClasses("name"), "h-12")}
                    />
                  </Field>

                  <Field
                    id="email"
                    label={dictionary.contact.email}
                    error={errors.email}
                  >
                    <input
                      id="email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      required
                      maxLength={contactLimits.email.max}
                      placeholder={dictionary.contact.emailPlaceholder}
                      value={values.email}
                      onChange={(event) => updateField("email", event.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      className={cn(inputClasses("email"), "h-12")}
                    />
                  </Field>
                </div>

                <Field
                  id="subject"
                  label={dictionary.contact.subject}
                  error={errors.subject}
                >
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    autoComplete="off"
                    required
                    minLength={contactLimits.subject.min}
                    maxLength={contactLimits.subject.max}
                    placeholder={dictionary.contact.subjectPlaceholder}
                    value={values.subject}
                    onChange={(event) => updateField("subject", event.target.value)}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? "subject-error" : undefined}
                    className={cn(inputClasses("subject"), "h-12")}
                  />
                </Field>

                <Field
                  id="message"
                  label={dictionary.contact.message}
                  error={errors.message}
                >
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    minLength={contactLimits.message.min}
                    maxLength={contactLimits.message.max}
                    placeholder={dictionary.contact.messagePlaceholder}
                    value={values.message}
                    onChange={(event) => updateField("message", event.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    className={cn(inputClasses("message"), "min-h-32 resize-y py-3")}
                  />
                </Field>

                <div className="flex items-center justify-between gap-4">
                  <p className="text-[10px] text-muted-foreground/60">
                    {values.message.length} / {contactLimits.message.max}
                  </p>
                  <p className="flex items-center gap-1.5 text-[10px] text-muted-foreground/60">
                    <Lock className="size-3" />
                    {dictionary.contact.privacyNote}
                  </p>
                </div>

                <div className="hidden" aria-hidden="true">
                  <label htmlFor="company">Company</label>
                  <input
                    id="company"
                    name="company"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(event) => setHoneypot(event.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-white shadow-[0_16px_45px_-16px_rgba(59,130,246,0.9)] transition-all duration-300 hover:bg-primary-hover hover:shadow-[0_20px_55px_-16px_rgba(59,130,246,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <LoaderCircle className="size-4 animate-spin" />
                  ) : (
                    <Send className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  )}
                  {submitting ? dictionary.contact.sending : dictionary.contact.send}
                </button>

                {feedback ? (
                  <div
                    ref={feedbackRef}
                    tabIndex={-1}
                    role={feedback.kind === "success" ? "status" : "alert"}
                    aria-live="polite"
                    className={cn(
                      "flex gap-3 rounded-xl border p-3.5 outline-none",
                      feedback.kind === "success" &&
                        "border-emerald-400/20 bg-emerald-400/[0.06]",
                      feedback.kind === "error" &&
                        "border-red-400/20 bg-red-400/[0.06]",
                      feedback.kind === "info" &&
                        "border-amber-400/20 bg-amber-400/[0.06]",
                    )}
                  >
                    <FeedbackIcon
                      className={cn(
                        "mt-0.5 size-4 shrink-0",
                        feedback.kind === "success" && "text-emerald-300",
                        feedback.kind === "error" && "text-red-300",
                        feedback.kind === "info" && "text-amber-300",
                      )}
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white">
                        {feedback.title}
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                        {feedback.message}
                      </p>
                      {feedback.mailto ? (
                        <a
                          href={feedback.mailto}
                          className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-medium text-amber-200 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
                        >
                          {dictionary.contact.mailtoCta}
                          <ArrowUpRight className="size-3" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                ) : null}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
