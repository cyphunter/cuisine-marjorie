"use client";

import { useId, useState, useTransition } from "react";
import { Check, Loader2, Send } from "lucide-react";
import { sendContactMessage } from "@/lib/actions/contact";
import { REQUEST_TYPES, type ContactInput } from "@/lib/schemas/contact";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success" }
  | { kind: "error"; message: string; fieldErrors?: Record<string, string> };

export function ContactForm() {
  const formId = useId();
  const [pending, startTransition] = useTransition();
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  function handleSubmit(formData: FormData) {
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      participants: String(formData.get("participants") ?? ""),
      requestType: String(formData.get("requestType") ?? ""),
      message: String(formData.get("message") ?? ""),
      consent: formData.get("consent") === "on",
      cuisinemarjorie_hp: String(formData.get("cuisinemarjorie_hp") ?? ""),
    } as unknown as ContactInput;

    setStatus({ kind: "submitting" });
    startTransition(async () => {
      const result = await sendContactMessage(payload);
      if (result.ok) {
        setStatus({ kind: "success" });
      } else {
        setStatus({ kind: "error", message: result.error, fieldErrors: result.fieldErrors });
      }
    });
  }

  if (status.kind === "success") {
    return (
      <div className="rounded-lg border border-brown-500 bg-noir-950 p-8 text-ivory shadow-[0_0_0_1px_rgba(205,159,72,0.15)] sm:p-10">
        <Check size={26} aria-hidden className="text-brown-300" />
        <h2 className="mt-6 font-display text-2xl text-ivory">Demande bien reçue, merci !</h2>
        <p className="mt-3 text-cream-100/85">
          Marjorie revient vers vous très rapidement. Pour toute urgence, appelez le{" "}
          {siteConfig.contact.phoneDisplay}.
        </p>
        <button
          type="button"
          onClick={() => setStatus({ kind: "idle" })}
          className="mt-6 inline-flex items-center gap-2 text-sm text-brown-300 underline-offset-4 hover:underline"
        >
          Envoyer une autre demande
        </button>
      </div>
    );
  }

  const isSubmitting = status.kind === "submitting" || pending;
  const errors = status.kind === "error" ? status.fieldErrors ?? {} : {};

  return (
    <form
      action={handleSubmit}
      className="space-y-5 rounded-lg border border-brown-500/70 bg-ivory p-6 shadow-[0_0_0_1px_rgba(205,159,72,0.12)] sm:p-8"
      noValidate
    >
      {/* Honeypot anti-spam (caché) */}
      <input
        type="hidden"
        name="cuisinemarjorie_hp"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={`${formId}-name`} name="name" label="Nom et prénom" required autoComplete="name" error={errors.name} />
        <Field id={`${formId}-email`} name="email" type="email" label="Email" required autoComplete="email" error={errors.email} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={`${formId}-phone`} name="phone" type="tel" label="Téléphone" autoComplete="tel" error={errors.phone} />
        <Field
          id={`${formId}-participants`}
          name="participants"
          label="Participants (si groupe)"
          placeholder="Ex : 12 personnes, en mars"
          error={errors.participants}
        />
      </div>

      <div>
        <FieldLabel htmlFor={`${formId}-requestType`} required>
          Votre demande
        </FieldLabel>
        <Select
          id={`${formId}-requestType`}
          name="requestType"
          required
          defaultValue=""
          invalid={Boolean(errors.requestType)}
          className="mt-1.5"
          aria-describedby={errors.requestType ? `${formId}-requestType-error` : undefined}
        >
          <option value="" disabled>
            Choisissez…
          </option>
          {REQUEST_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </Select>
        <FieldError id={`${formId}-requestType-error`} error={errors.requestType} />
      </div>

      <div>
        <FieldLabel htmlFor={`${formId}-message`} required>
          Votre message
        </FieldLabel>
        <Textarea
          id={`${formId}-message`}
          name="message"
          rows={6}
          required
          minLength={15}
          maxLength={5000}
          className="mt-1.5"
          placeholder="Parlez-nous de votre projet : l'atelier qui vous tente, l'âge de votre enfant, votre équipe, l'événement pour lequel vous aimeriez louer la cuisine…"
          invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${formId}-message-error` : undefined}
        />
        <FieldError id={`${formId}-message-error`} error={errors.message} />
      </div>

      <label className="flex items-start gap-3 text-sm text-stone-500">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-1 h-4 w-4 border-noir-900/30 text-brown-600 focus:ring-brown-500"
        />
        <span>
          J&apos;accepte que mes données soient utilisées pour être recontacté(e) au sujet de
          ma demande. Voir la{" "}
          <a
            href="/confidentialite"
            className="font-medium text-brown-700 underline-offset-4 hover:underline"
          >
            politique de confidentialité
          </a>
          .
        </span>
      </label>
      {errors.consent ? <p className="text-xs text-error">{errors.consent}</p> : null}

      {status.kind === "error" ? (
        <div role="alert" className="border-l-2 border-error bg-error/10 p-4 text-sm text-error">
          {status.message}
        </div>
      ) : null}

      <Button type="submit" size="lg" variant="accent" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? (
          <>
            <Loader2 size={16} aria-hidden className="animate-spin" />
            Envoi en cours…
          </>
        ) : (
          <>
            <Send size={16} aria-hidden />
            Envoyer ma demande
          </>
        )}
      </Button>
    </form>
  );
}

function FieldLabel({
  htmlFor,
  required,
  children,
}: {
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-medium text-ink">
      {children} {required ? <span className="text-error">*</span> : null}
    </label>
  );
}

function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={id} className="mt-1.5 text-xs text-error">
      {error}
    </p>
  );
}

function Field({
  id,
  name,
  label,
  type = "text",
  required = false,
  autoComplete,
  placeholder,
  error,
}: {
  id: string;
  name: string;
  label: string;
  type?: "text" | "email" | "tel";
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
  error?: string;
}) {
  return (
    <div>
      <FieldLabel htmlFor={id} required={required}>
        {label}
      </FieldLabel>
      <Input
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className="mt-1.5"
        invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      <FieldError id={`${id}-error`} error={error} />
    </div>
  );
}
