"use client";

import { type FormEvent, useState } from "react";
import { z } from "zod";

import { type ContactField, contactSchema } from "@/lib/contact-schema";
import { siteConfig, whatsappLink } from "@/lib/site";

const field =
  "w-full rounded-[10px] border border-white/20 bg-transparent px-4 py-3 text-[16px] text-white placeholder:text-white/70 focus:border-emerald focus:outline-2 focus:outline-emerald/40 aria-invalid:border-[#ff8f80] aria-invalid:focus:outline-[#ff8f80]/40";

const fields: { name: ContactField; label: string; required?: boolean; type?: string; autoComplete?: string; wide?: boolean }[] = [
  { name: "name", label: "Name", required: true, autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "phone", label: "Phone", required: true, type: "tel", autoComplete: "tel", wide: true },
  { name: "message", label: "Message", wide: true },
];

type Errors = Partial<Record<ContactField, string>>;

const readForm = (form: HTMLFormElement) => {
  const data = new FormData(form);
  return Object.fromEntries(fields.map((f) => [f.name, String(data.get(f.name) ?? "").trim()])) as Record<ContactField, string>;
};

type Status = "idle" | "sending" | "sent" | "failed";

/**
 * Emails the message through EmailJS (ids in site.ts). Without them it opens
 * WhatsApp with the message typed in, and offers the same if sending fails.
 */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [whatsapp, setWhatsapp] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const { serviceId, templateId, publicKey } = siteConfig.emailjs;
  const canEmail = Boolean(serviceId && templateId && publicKey);

  const checkField = (name: ContactField, value: string) => {
    const result = contactSchema.shape[name].safeParse(value.trim());
    setErrors((prev) => ({ ...prev, [name]: result.success ? undefined : result.error.issues[0].message }));
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const parsed = contactSchema.safeParse(readForm(form));
    if (!parsed.success) {
      const byField = z.flattenError(parsed.error).fieldErrors;
      setErrors(Object.fromEntries(fields.map((f) => [f.name, byField[f.name]?.[0]])));
      const first = fields.find((f) => byField[f.name]);
      if (first) form.querySelector<HTMLElement>(`[name="${first.name}"]`)?.focus();
      return;
    }
    setErrors({});
    const { name, email, phone, message } = parsed.data;
    const link = whatsappLink(
      ["Hi Silver Slate, I am contacting you from your website.", `Name: ${name}`, `Phone: ${phone}`, email && `Email: ${email}`, message && `Message: ${message}`]
        .filter(Boolean)
        .join("\n"),
    );

    if (!canEmail) {
      window.open(link, "_blank", "noopener,noreferrer");
      return;
    }

    // Only bots fill in the hidden checkbox: look successful, send nothing
    if (new FormData(form).get("botcheck")) {
      form.reset();
      setStatus("sent");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: { name, phone, email, message: message || "(no message)" },
        }),
        signal: AbortSignal.timeout(20_000),
      });
      if (!res.ok) throw new Error(await res.text());
      form.reset();
      setStatus("sent");
    } catch {
      setWhatsapp(link);
      setStatus("failed");
    }
  };

  return (
    <form noValidate onSubmit={submit} aria-label="Send a message" className="reveal grid grid-cols-[1fr_1fr] content-start gap-4 mob:grid-cols-[1fr]">
      {fields.map((f) => {
        const error = errors[f.name];
        const props = {
          name: f.name,
          "aria-label": f.label,
          "aria-required": f.required,
          "aria-invalid": Boolean(error),
          "aria-describedby": error ? `contact-${f.name}-error` : undefined,
          placeholder: f.required ? `${f.label}*` : f.label,
          autoComplete: f.autoComplete,
          // Check when leaving a filled field; once it shows an error, recheck on every key
          onBlur: (e: { currentTarget: { value: string } }) => {
            if (e.currentTarget.value) checkField(f.name, e.currentTarget.value);
          },
          onChange: (e: { currentTarget: { value: string } }) => {
            if (error) checkField(f.name, e.currentTarget.value);
          },
        };
        return (
          <div key={f.name} className={f.wide ? "col-span-full" : undefined}>
            {f.name === "message" ? <textarea {...props} rows={5} className={`${field} block resize-y`} /> : <input {...props} type={f.type ?? "text"} className={field} />}
            {error && (
              <p id={`contact-${f.name}-error`} role="alert" className="mt-1 text-[13px] text-[#ffb3a7]">
                {error}
              </p>
            )}
          </div>
        );
      })}
      {/* Hidden from people; bots tick it and the message is dropped */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <button type="submit" disabled={status === "sending"} className="disabled:cursor-wait disabled:opacity-60 btn btn-primary col-span-full w-fit cursor-pointer text-[16px] mob:w-full mob:justify-center">
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      <p role="status" className="col-span-full min-h-[20px] text-[13px] text-dim">
        {!canEmail && "Opens WhatsApp with your message ready to send."}
        {status === "sent" && <b className="text-emerald">Thank you! Your message has been sent.</b>}
        {status === "failed" && (
          <span className="text-[#ffb3a7]">
            Sorry, your message could not be sent.{" "}
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="font-bold underline">
              Send it on WhatsApp
            </a>
          </span>
        )}
      </p>
    </form>
  );
}
