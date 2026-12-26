"use client";

import { useId, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Send,
} from "lucide-react";
import { WHATSAPP_URL, contact } from "@/lib/site";

type FieldName = "name" | "phone" | "email" | "message";

type FormValues = Record<FieldName, string> & { website: string };

type FormErrors = Partial<Record<FieldName, string>>;

const INITIAL_VALUES: FormValues = {
  name: "",
  phone: "",
  email: "",
  message: "",
  website: "",
};

const FIELD_ORDER: FieldName[] = ["name", "phone", "email", "message"];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?[0-9\s().-]{7,20}$/;

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  const name = values.name.trim();
  const phone = values.phone.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (name.length < 2) {
    errors.name = "Merci d’indiquer votre nom ou celui de votre pharmacie.";
  } else if (name.length > 120) {
    errors.name = "Le nom ne doit pas dépasser 120 caractères.";
  }

  const digits = phone.replace(/\D/g, "");
  if (
    !PHONE_PATTERN.test(phone) ||
    digits.length < 7 ||
    digits.length > 15
  ) {
    errors.phone =
      "Merci de saisir un numéro valide (ex.\u00A0: +237\u00A0650\u00A0355\u00A0326).";
  }

  if (!EMAIL_PATTERN.test(email)) {
    errors.email =
      "Merci de saisir une adresse e-mail valide (ex.\u00A0: vous@exemple.cm).";
  } else if (email.length > 254) {
    errors.email = "L’adresse e-mail est trop longue.";
  }

  if (message.length < 10) {
    errors.message =
      "Merci de détailler votre demande (10 caractères minimum).";
  } else if (message.length > 2000) {
    errors.message = "Votre message ne doit pas dépasser 2 000 caractères.";
  }

  return errors;
}

const BASE_FIELD_CLASS =
  "w-full rounded-xl border bg-white px-4 py-3 text-[0.95rem] text-ink shadow-[0_1px_0_rgba(15,23,42,0.03)] outline-hidden transition placeholder:text-slate-400 focus:ring-4";
const NORMAL_FIELD_CLASS =
  "border-slate-300 focus:border-ink focus:ring-ink/10";
const ERROR_FIELD_CLASS =
  "border-red-500 focus:border-red-600 focus:ring-red-500/10";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p
      id={id}
      className="mt-2 flex items-start gap-1.5 text-[0.82rem] font-medium leading-snug text-red-700"
    >
      <AlertCircle
        className="mt-0.5 h-3.5 w-3.5 shrink-0"
        strokeWidth={2.2}
        aria-hidden="true"
      />
      {message}
    </p>
  );
}

export default function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const uid = useId();
  const fieldId = (field: FieldName) => `${uid}-${field}`;
  const errorId = (field: FieldName) => `${uid}-${field}-error`;

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const field = event.target.name as FieldName | "website";
    const { value } = event.target;

    const nextValues = { ...values, [field]: value };
    setValues(nextValues);

    if (submitAttempted && field !== "website") {
      const nextErrors = validate(nextValues);
      setErrors((previous) => ({
        ...previous,
        [field]: nextErrors[field],
      }));
    }
  };

  const handleBlur = (field: FieldName) => {
    if (!values[field].trim() && !submitAttempted) return;
    const nextErrors = validate(values);
    setErrors((previous) => ({ ...previous, [field]: nextErrors[field] }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitAttempted(true);

    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      const refs = {
        name: nameRef,
        phone: phoneRef,
        email: emailRef,
        message: messageRef,
      };
      refs[firstInvalid].current?.focus();
      return;
    }

    // Champ piège invisible : si rempli, il s’agit probablement d’un robot.
    if (values.website.trim() !== "") {
      setStatus("sent");
      return;
    }

    const name = values.name.trim();
    const phone = values.phone.trim();
    const email = values.email.trim();
    const message = values.message.trim();

    const subject = `[Site LYZYCAM] Demande de démo — ${name}`;
    const body = [
      "Bonjour,",
      "",
      "Je souhaite échanger avec LYZYCAM Santé Numérique au sujet de MediSkip.",
      "",
      `Nom / Pharmacie\u00A0: ${name}`,
      `Téléphone ou WhatsApp\u00A0: ${phone}`,
      `E-mail\u00A0: ${email}`,
      "",
      "Message\u00A0:",
      message,
      "",
      "— Message préparé depuis le formulaire de contact du site LYZYCAM Santé Numérique.",
    ].join("\r\n");

    window.location.href = `mailto:${contact.emailProduct}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    setStatus("sent");
  };

  const resetForm = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmitAttempted(false);
    setStatus("idle");
  };

  if (status === "sent") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex h-full flex-col items-start justify-center py-2"
      >
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ink text-white">
          <CheckCircle2 className="h-7 w-7" strokeWidth={1.9} aria-hidden="true" />
        </span>
        <h3 className="mt-6 text-balance font-serif text-[1.9rem] leading-[1.15] tracking-[-0.015em] text-ink">
          Votre message est prêt à être envoyé.
        </h3>
        <p className="mt-4 max-w-lg text-[0.98rem] leading-[1.75] text-body">
          Votre logiciel de messagerie devrait s’ouvrir avec un e-mail
          prérempli à destination de{" "}
          <a
            href={`mailto:${contact.emailProduct}`}
            className="font-semibold text-ink underline decoration-slate-300 underline-offset-4"
          >
            {contact.emailProduct}
          </a>
          . Il ne reste qu’à vérifier le contenu, puis à cliquer sur
          «&nbsp;Envoyer&nbsp;».
        </p>
        <div className="mt-5 w-full rounded-2xl border border-slate-200 bg-paper p-4 text-[0.9rem] leading-relaxed text-body">
          <strong className="font-semibold text-ink">
            Rien ne s’est ouvert&nbsp;?
          </strong>{" "}
          Écrivez-nous directement à{" "}
          <a
            href={`mailto:${contact.emailProduct}`}
            className="font-semibold text-ink underline decoration-slate-300 underline-offset-4"
          >
            {contact.emailProduct}
          </a>{" "}
          ou sur WhatsApp au{" "}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-ink underline decoration-slate-300 underline-offset-4"
          >
            {contact.whatsapp.label}
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
            <span className="sr-only">(nouvelle fenêtre)</span>
          </a>
          .
        </div>
        <button
          type="button"
          onClick={resetForm}
          className="mt-7 inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-paper"
        >
          Rédiger un autre message
        </button>
      </div>
    );
  }

  const hasErrors =
    submitAttempted && FIELD_ORDER.some((field) => Boolean(errors[field]));

  return (
    <form onSubmit={handleSubmit} noValidate>
      {hasErrors ? (
        <div
          role="alert"
          className="mb-6 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-snug text-red-800"
        >
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0"
            strokeWidth={2.2}
            aria-hidden="true"
          />
          <span>
            Merci de corriger les champs signalés ci-dessous, puis de renvoyer
            le formulaire.
          </span>
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={fieldId("name")}
            className="mb-2 block text-[0.86rem] font-semibold text-ink"
          >
            Nom / Pharmacie{" "}
            <span aria-hidden="true" className="text-slate-400">
              *
            </span>
          </label>
          <input
            ref={nameRef}
            id={fieldId("name")}
            name="name"
            type="text"
            required
            autoComplete="name"
            maxLength={120}
            placeholder={"Ex.\u00A0: Pharmacie du Quartier, M. Ngono"}
            value={values.name}
            onChange={handleChange}
            onBlur={() => handleBlur("name")}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? errorId("name") : undefined}
            className={`${BASE_FIELD_CLASS} ${
              errors.name ? ERROR_FIELD_CLASS : NORMAL_FIELD_CLASS
            }`}
          />
          <FieldError id={errorId("name")} message={errors.name} />
        </div>

        <div>
          <label
            htmlFor={fieldId("phone")}
            className="mb-2 block text-[0.86rem] font-semibold text-ink"
          >
            Téléphone ou WhatsApp{" "}
            <span aria-hidden="true" className="text-slate-400">
              *
            </span>
          </label>
          <input
            ref={phoneRef}
            id={fieldId("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            maxLength={24}
            placeholder={"Ex.\u00A0: +237\u00A0650\u00A0355\u00A0326"}
            value={values.phone}
            onChange={handleChange}
            onBlur={() => handleBlur("phone")}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? errorId("phone") : undefined}
            className={`${BASE_FIELD_CLASS} ${
              errors.phone ? ERROR_FIELD_CLASS : NORMAL_FIELD_CLASS
            }`}
          />
          <FieldError id={errorId("phone")} message={errors.phone} />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor={fieldId("email")}
            className="mb-2 block text-[0.86rem] font-semibold text-ink"
          >
            Adresse e-mail{" "}
            <span aria-hidden="true" className="text-slate-400">
              *
            </span>
          </label>
          <input
            ref={emailRef}
            id={fieldId("email")}
            name="email"
            type="email"
            inputMode="email"
            required
            autoComplete="email"
            maxLength={254}
            placeholder="vous@exemple.cm"
            value={values.email}
            onChange={handleChange}
            onBlur={() => handleBlur("email")}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? errorId("email") : undefined}
            className={`${BASE_FIELD_CLASS} ${
              errors.email ? ERROR_FIELD_CLASS : NORMAL_FIELD_CLASS
            }`}
          />
          <FieldError id={errorId("email")} message={errors.email} />
        </div>

        <div className="sm:col-span-2">
          <div className="mb-2 flex items-baseline justify-between gap-4">
            <label
              htmlFor={fieldId("message")}
              className="block text-[0.86rem] font-semibold text-ink"
            >
              Votre message{" "}
              <span aria-hidden="true" className="text-slate-400">
                *
              </span>
            </label>
            <span
              aria-hidden="true"
              className="font-mono text-[0.7rem] text-slate-400"
            >
              {values.message.length}/2000
            </span>
          </div>
          <textarea
            ref={messageRef}
            id={fieldId("message")}
            name="message"
            rows={5}
            required
            maxLength={2000}
            placeholder={"Présentez-nous votre officine et votre besoin\u00A0: prise en main, démonstration, questions…"}
            value={values.message}
            onChange={handleChange}
            onBlur={() => handleBlur("message")}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? errorId("message") : undefined}
            className={`${BASE_FIELD_CLASS} min-h-[132px] resize-y ${
              errors.message ? ERROR_FIELD_CLASS : NORMAL_FIELD_CLASS
            }`}
          />
          <FieldError id={errorId("message")} message={errors.message} />
        </div>
      </div>

      {/* Champ piège anti-robot : masqué pour les humains et les lecteurs d’écran */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${uid}-website`}>Site web (ne pas remplir)</label>
        <input
          id={`${uid}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={handleChange}
        />
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="group inline-flex shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
        >
          Envoyer le message
          <Send
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            strokeWidth={2.1}
            aria-hidden="true"
          />
        </button>
        <p className="max-w-xs text-[0.78rem] leading-relaxed text-slate-500">
          L’envoi ouvre votre messagerie avec un e-mail prérempli à
          destination de {contact.emailProduct}.
        </p>
      </div>

      <p className="mt-5 border-t border-slate-200 pt-5 text-[0.8rem] leading-relaxed text-slate-500">
        Les informations transmises servent uniquement à répondre à votre
        demande. Pour en savoir plus, consultez notre{" "}
        <Link
          href="/confidentialite"
          className="font-semibold text-ink underline decoration-slate-300 underline-offset-2 transition-colors hover:decoration-ink"
        >
          politique de confidentialité
        </Link>
        .
      </p>
    </form>
  );
}
