"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AlertCircle, Mail, MessageCircle, Send } from "lucide-react";
import type { AppLocale } from "@/i18n/routing";
import { SITE_CONFIG } from "@/lib/site-config";

const CONTACT_FORM_LABELS: Record<
  AppLocale,
  {
    title: string;
    name: string;
    company: string;
    email: string;
    country: string;
    message: string;
    submit: string;
    submitting: string;
    whatsapp: string;
    emailBtn: string;
  }
> = {
  en: {
    title: "Send a Commercial Inquiry",
    name: "Full Name *",
    company: "Company / Brand",
    email: "Business Email *",
    country: "Destination Country *",
    message: "Message / Inquiry Details *",
    submit: "Send Message",
    submitting: "Sending...",
    whatsapp: "Send via WhatsApp",
    emailBtn: "Open in Email",
  },
  fr: {
    title: "Envoyer un Message Commercial",
    name: "Nom Complet *",
    company: "Entreprise / Marque",
    email: "Email Professionnel *",
    country: "Pays de Destination *",
    message: "Message / Détails de la demande *",
    submit: "Envoyer le Message",
    submitting: "Envoi...",
    whatsapp: "Envoyer via WhatsApp",
    emailBtn: "Ouvrir par Email",
  },
  ar: {
    title: "أرسل استفساراً تجارياً",
    name: "الاسم الكامل *",
    company: "الشركة / العلامة التجارية",
    email: "البريد الإلكتروني للعمل *",
    country: "بلد الوجهة *",
    message: "تفاصيل الرسالة أو الاستفسار *",
    submit: "إرسال الرسالة",
    submitting: "جاري الإرسال...",
    whatsapp: "إرسال عبر واتساب",
    emailBtn: "فتح في البريد",
  },
  es: {
    title: "Enviar Consulta Comercial",
    name: "Nombre Completo *",
    company: "Empresa / Marca",
    email: "Correo Profesional *",
    country: "País de Destino *",
    message: "Mensaje / Detalles de la consulta *",
    submit: "Enviar Mensaje",
    submitting: "Enviando...",
    whatsapp: "Enviar por WhatsApp",
    emailBtn: "Abrir en Correo",
  },
};

export function ContactFormClient({ locale }: { locale: AppLocale }) {
  const l = CONTACT_FORM_LABELS[locale];
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMsg, setServerMsg] = useState("");

  const summary = encodeURIComponent(
    `Inquiry — Beauty Products Morocco\nName: ${name}\nCompany: ${company || "-"}\nEmail: ${email}\nCountry: ${country}\nMessage: ${message}`
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setServerMsg("");

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          company,
          email,
          destinationCountry: country,
          notes: message,
          items: [],
          website: honeypot,
        }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setStatus("success");
        setServerMsg(data.message);
      } else {
        setStatus("error");
        setServerMsg(data.message || "Unable to send inquiry.");
      }
    } catch {
      setStatus("error");
      setServerMsg("Network error while sending inquiry.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-[#DCE4CE] bg-[#FFFEF7] p-8 shadow-sm sm:p-10 lg:p-12"
    >
      <div className="hidden" aria-hidden="true">
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <h2 className="font-serif text-3xl font-bold text-[#153B24] sm:text-4xl">{l.title}</h2>

      <div className="mt-7 grid gap-6 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-semibold text-[#153B24]">{l.name}</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-2 w-full rounded-xl border border-[#DCE4CE] bg-[#F9F8F5] px-4 py-3.5 text-base"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-[#153B24]">{l.company}</label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="mt-2 w-full rounded-xl border border-[#DCE4CE] bg-[#F9F8F5] px-4 py-3.5 text-base"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-[#153B24]">{l.email}</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-2 w-full rounded-xl border border-[#DCE4CE] bg-[#F9F8F5] px-4 py-3.5 text-base"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-[#153B24]">{l.country}</label>
          <input
            type="text"
            required
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="mt-2 w-full rounded-xl border border-[#DCE4CE] bg-[#F9F8F5] px-4 py-3.5 text-base"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm font-semibold text-[#153B24]">{l.message}</label>
          <textarea
            rows={7}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="mt-2 w-full rounded-xl border border-[#DCE4CE] bg-[#F9F8F5] px-4 py-3.5 text-base"
          />
        </div>
      </div>

      {status === "error" && (
        <div className="mt-5 rounded-2xl border border-[#D4A032] bg-[#FAF5EC] p-4 text-sm text-[#153B24]">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#A87F12]" />
            <div>
              <p className="font-semibold">{serverMsg}</p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                <a
                  href={`https://wa.me/${SITE_CONFIG.contact.phoneHref.replace("+", "")}?text=${summary}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#153B24] px-4 py-2 text-xs font-semibold text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>{l.whatsapp}</span>
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent("Commercial Inquiry — Beauty Products Morocco")}&body=${summary}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#153B24] bg-white px-4 py-2 text-xs font-semibold text-[#153B24]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>{l.emailBtn}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {status === "success" && (
        <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#2E6A41] bg-[#F5F7EC] p-4 text-sm text-[#153B24]">
          <Image src="/images/icons/verified-badge.webp" alt="" width={20} height={20} className="mt-0.5 h-5 w-5 shrink-0 object-contain" />
          <p className="font-semibold">{serverMsg}</p>
        </div>
      )}

      <div className="mt-8">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="organica-gold-btn inline-flex items-center gap-2.5 rounded-xl px-9 py-4 text-base font-bold shadow-sm transition hover:brightness-105 disabled:opacity-50"
        >
          <Send className="h-4 w-4" />
          <span>{status === "submitting" ? l.submitting : l.submit}</span>
        </button>
      </div>
    </form>
  );
}
