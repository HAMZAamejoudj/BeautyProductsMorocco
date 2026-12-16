"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Plus, Trash2, Send, AlertCircle, MessageCircle, Mail } from "lucide-react";
import type { AppLocale } from "@/i18n/routing";
import { ALL_PRODUCTS } from "@/data/products";
import { useQuoteShortlist } from "./QuoteContext";
import { SITE_CONFIG } from "@/lib/site-config";

import { QUOTE_LABELS, DOC_OPTIONS } from "./quote-labels";

export function RequestQuoteClient({ locale }: { locale: AppLocale }) {
  const labels = QUOTE_LABELS[locale];
  const { items, addItem, updateItem, removeItem, clearItems } = useQuoteShortlist();

  const [productToAdd, setProductToAdd] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [destinationCountry, setDestinationCountry] = useState("");
  const [privateLabel, setPrivateLabel] = useState(false);
  const [docs, setDocs] = useState<string[]>(["COA", "SDS"]);
  const [notes, setNotes] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMsg, setServerMsg] = useState("");

  const handleAddFromDropdown = () => {
    const prod = ALL_PRODUCTS.find((p) => p.slug === productToAdd);
    if (!prod) return;
    addItem({
      slug: prod.slug,
      name: prod.locales[locale].name,
      format: prod.packagingOptions[0] || "Standard",
      quantity: "50",
      unit: prod.formatType === "oil" || prod.formatType === "hydrosol" ? "units / L" : "units / kg",
      packaging: prod.packagingOptions[0] || "Wholesale",
    });
    setProductToAdd("");
  };

  const toggleDoc = (doc: string) => {
    setDocs((prev) =>
      prev.includes(doc) ? prev.filter((d) => d !== doc) : [...prev, doc]
    );
  };

  const buildSummaryText = () => {
    const lines = [
      `Quotation Request — Beauty Products Morocco`,
      `Name: ${name}`,
      `Company: ${company || "-"}`,
      `Email: ${email}`,
      `Phone: ${phone || "-"}`,
      `Destination: ${destinationCountry}`,
      `Private Label: ${privateLabel ? "Yes" : "No"}`,
      `Documentation: ${docs.join(", ") || "None"}`,
      `Products:`,
      ...items.map(
        (i) => `- ${i.name} | ${i.quantity} ${i.unit} | Packaging: ${i.packaging}`
      ),
      `Notes: ${notes || "-"}`,
    ];
    return lines.join("\n");
  };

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
          phone,
          destinationCountry,
          privateLabel,
          documentationRequested: docs,
          notes,
          items,
          website: honeypot,
        }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setStatus("success");
        setServerMsg(data.message);
        clearItems();
      } else {
        setStatus("error");
        setServerMsg(data.message || "Unable to submit quotation request.");
      }
    } catch {
      setStatus("error");
      setServerMsg("Network error while submitting quotation.");
    }
  };

  const summaryEncoded = encodeURIComponent(buildSummaryText());

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {/* Selected Products */}
      <div className="rounded-3xl border border-[#DED8CE] bg-white p-6 sm:p-8">
        <h2 className="font-serif text-2xl font-semibold text-[#292B28]">
          {labels.selectedProducts} ({items.length})
        </h2>

        {items.length === 0 ? (
          <p className="mt-4 rounded-2xl bg-[#FAF6F0] p-4 text-sm text-[#696B64]">
            {labels.emptyShortlist}
          </p>
        ) : (
          <div className="mt-5 space-y-4">
            {items.map((item) => {
              const prod = ALL_PRODUCTS.find((p) => p.slug === item.slug);
              return (
                <div
                  key={item.slug}
                  className="grid gap-3 rounded-2xl border border-[#DED8CE] bg-[#FAF6F0] p-4 sm:grid-cols-12 sm:items-end"
                >
                  <div className="sm:col-span-4">
                    <p className="text-sm font-semibold text-[#292B28]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#696B64]">
                      {prod?.botanicalOrMaterialName}
                    </p>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-semibold text-[#696B64]">
                      {labels.qty}
                    </label>
                    <input
                      type="text"
                      value={item.quantity}
                      onChange={(e) =>
                        updateItem(item.slug, { quantity: e.target.value })
                      }
                      className="mt-1 w-full rounded-lg border border-[#DED8CE] bg-white px-3 py-1.5 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-semibold text-[#696B64]">
                      {labels.unit}
                    </label>
                    <input
                      type="text"
                      value={item.unit}
                      onChange={(e) =>
                        updateItem(item.slug, { unit: e.target.value })
                      }
                      className="mt-1 w-full rounded-lg border border-[#DED8CE] bg-white px-3 py-1.5 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block text-[11px] font-semibold text-[#696B64]">
                      {labels.packaging}
                    </label>
                    <select
                      value={item.packaging}
                      onChange={(e) =>
                        updateItem(item.slug, { packaging: e.target.value })
                      }
                      className="mt-1 w-full rounded-lg border border-[#DED8CE] bg-white px-2.5 py-1.5 text-xs"
                    >
                      {(prod?.packagingOptions || [item.packaging]).map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex justify-end sm:col-span-1">
                    <button
                      type="button"
                      onClick={() => removeItem(item.slug)}
                      aria-label={`Remove ${item.name}`}
                      className="rounded-lg p-2 text-[#AE7862] hover:bg-white"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Add Product Selector */}
        <div className="mt-5 flex flex-wrap gap-2">
          <select
            value={productToAdd}
            onChange={(e) => setProductToAdd(e.target.value)}
            className="flex-1 rounded-full border border-[#DED8CE] bg-[#FAF6F0] px-4 py-2.5 text-sm text-[#292B28]"
          >
            <option value="">{labels.chooseProduct}</option>
            {ALL_PRODUCTS.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.locales[locale].name} ({p.skuPrefix})
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={handleAddFromDropdown}
            disabled={!productToAdd}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#394B40] px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-40"
          >
            <Plus className="h-4 w-4" />
            <span>{labels.addProduct}</span>
          </button>
        </div>
      </div>

      {/* Buyer Details */}
      <div className="rounded-3xl border border-[#DED8CE] bg-white p-6 sm:p-8">
        <h2 className="font-serif text-2xl font-semibold text-[#292B28]">
          {labels.contactDetails}
        </h2>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-[#292B28]">
              {labels.name}
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#DED8CE] bg-[#FAF6F0] px-4 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#292B28]">
              {labels.company}
            </label>
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#DED8CE] bg-[#FAF6F0] px-4 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#292B28]">
              {labels.email}
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#DED8CE] bg-[#FAF6F0] px-4 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#292B28]">
              {labels.phone}
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#DED8CE] bg-[#FAF6F0] px-4 py-2.5 text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[#292B28]">
              {labels.country}
            </label>
            <input
              type="text"
              required
              value={destinationCountry}
              onChange={(e) => setDestinationCountry(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#DED8CE] bg-[#FAF6F0] px-4 py-2.5 text-sm"
            />
          </div>
        </div>

        <label className="mt-5 flex items-center gap-2.5 text-sm font-medium text-[#292B28]">
          <input
            type="checkbox"
            checked={privateLabel}
            onChange={(e) => setPrivateLabel(e.target.checked)}
            className="h-4 w-4 accent-[#394B40]"
          />
          <span>{labels.privateLabelCheck}</span>
        </label>

        <div className="mt-5">
          <p className="text-xs font-semibold text-[#292B28]">
            {labels.docsNeeded}
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {DOC_OPTIONS.map((doc) => (
              <button
                key={doc}
                type="button"
                onClick={() => toggleDoc(doc)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  docs.includes(doc)
                    ? "bg-[#394B40] text-white"
                    : "border border-[#DED8CE] bg-[#FAF6F0] text-[#292B28]"
                }`}
              >
                {doc}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <label className="block text-xs font-semibold text-[#292B28]">
            {labels.notes}
          </label>
          <textarea
            rows={4}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#DED8CE] bg-[#FAF6F0] px-4 py-2.5 text-sm"
          />
        </div>

        {/* Status Feedback */}
        {status === "error" && (
          <div className="mt-5 rounded-2xl border border-[#AE7862] bg-[#AE7862]/10 p-4 text-sm text-[#292B28]">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#AE7862]" />
              <div>
                <p className="font-semibold">{serverMsg}</p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  <a
                    href={`https://wa.me/${SITE_CONFIG.contact.phoneHref.replace("+", "")}?text=${summaryEncoded}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#394B40] px-4 py-2 text-xs font-semibold text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>{labels.whatsappFallback}</span>
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent("Quotation Request — Beauty Products Morocco")}&body=${summaryEncoded}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#394B40] bg-white px-4 py-2 text-xs font-semibold text-[#394B40]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>{labels.emailFallback}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {status === "success" && (
          <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#394B40] bg-[#394B40]/10 p-4 text-sm text-[#292B28]">
            <Image src="/images/icons/verified-badge.webp" alt="" width={20} height={20} className="mt-0.5 h-5 w-5 shrink-0 object-contain" />
            <p className="font-semibold">{serverMsg}</p>
          </div>
        )}

        <div className="mt-6">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex items-center gap-2 rounded-full bg-[#394B40] px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1C4F3B] disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
            <span>
              {status === "submitting" ? labels.submitting : labels.submitBtn}
            </span>
          </button>
        </div>
      </div>
    </form>
  );
}
