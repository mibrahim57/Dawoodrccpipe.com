"use client";

import { useState } from "react";
import { SIZES, whatsappUrl } from "../data/pipes";
import { FORMSPREE_ENDPOINT } from "../data/site";
import { WhatsAppIcon } from "./Icons";

const PRODUCTS = [
  "ASTM C-76 Class II",
  "ASTM C-76 Class III",
  "ASTM C-76 Class IV",
  "Not sure – please advise"
];

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "done"; emailed: boolean; waOpened: boolean; waUrl: string };

function buildMessage(f: Record<string, string>): string {
  const details = [
    `Name: ${f.name}`,
    f.company && `Company: ${f.company}`,
    `Phone/WhatsApp: ${f.phone}`,
    f.email && `Email: ${f.email}`,
    `Product: ${f.product || "Not specified"}`,
    `Diameter: ${f.diameter || "Not specified"}`,
    f.quantity && `Quantity: ${f.quantity}`,
    f.message && `Project details: ${f.message}`
  ].filter(Boolean);
  return `Assalam o Alaikum, I would like a quotation for RCC pipes.\n\n${details.join("\n")}`;
}

export default function QuoteForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [diameter, setDiameter] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.kind === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    if (String(data.get("_gotcha") ?? "") !== "") return;

    const f: Record<string, string> = {};
    for (const key of ["name", "company", "email", "phone", "product", "quantity", "message"]) {
      f[key] = String(data.get(key) ?? "").trim();
    }
    const dia = String(data.get("diameter") ?? "");
    f.diameter = dia === "Other" ? String(data.get("diameterOther") ?? "").trim() || "Other" : dia;

    // Open WhatsApp synchronously inside the submit gesture so popup blockers allow it.
    const waUrl = whatsappUrl(buildMessage(f));
    const win = window.open(waUrl, "_blank");
    if (win) win.opener = null;

    setStatus({ kind: "sending" });

    let emailed = false;
    try {
      const body = new FormData();
      body.set("_subject", `Quote request: ${f.product || "RCC pipes"} ${f.diameter}`.trim());
      if (f.email) body.set("_replyto", f.email);
      for (const [k, v] of Object.entries(f)) body.set(k, v);
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 10000);
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body,
        signal: controller.signal
      });
      clearTimeout(timer);
      emailed = res.ok;
    } catch {
      emailed = false;
    }

    setStatus({ kind: "done", emailed, waOpened: Boolean(win), waUrl });
    if (emailed || win) {
      form.reset();
      setDiameter("");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4" aria-describedby="quote-status">
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" hidden />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="q-name" className="field-label">Full Name *</label>
          <input id="q-name" className="field" type="text" name="name" placeholder="Ahmed Khan" maxLength={100} required autoComplete="name" />
        </div>
        <div>
          <label htmlFor="q-company" className="field-label">Company</label>
          <input id="q-company" className="field" type="text" name="company" placeholder="Your organisation" maxLength={150} autoComplete="organization" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="q-phone" className="field-label">Phone / WhatsApp *</label>
          <input id="q-phone" className="field" type="tel" name="phone" placeholder="+92 300 000 0000" maxLength={40} required autoComplete="tel" inputMode="tel" />
        </div>
        <div>
          <label htmlFor="q-email" className="field-label">Email Address *</label>
          <input id="q-email" className="field" type="email" name="email" placeholder="ahmed@company.pk" maxLength={254} required autoComplete="email" />
        </div>
      </div>

      <div>
        <label htmlFor="q-product" className="field-label">Product Required</label>
        <select id="q-product" className="field" name="product" defaultValue="">
          <option value="">Select pipe class…</option>
          {PRODUCTS.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="q-diameter" className="field-label">Diameter Required</label>
          <select
            id="q-diameter"
            className="field"
            name="diameter"
            value={diameter}
            onChange={(e) => setDiameter(e.target.value)}
          >
            <option value="">Select diameter…</option>
            {SIZES.map((s) => (
              <option key={s.in} value={`${s.in}"`}>
                {s.in}&quot; ({s.mm} mm)
              </option>
            ))}
            <option value="Other">Other</option>
          </select>
        </div>
        <div>
          <label htmlFor="q-quantity" className="field-label">Quantity</label>
          <input id="q-quantity" className="field" type="text" name="quantity" placeholder="e.g. 150 pipes / 350 m" maxLength={80} />
        </div>
      </div>

      {diameter === "Other" && (
        <div>
          <label htmlFor="q-diameter-other" className="field-label">Other Diameter</label>
          <input id="q-diameter-other" className="field" type="text" name="diameterOther" placeholder="Please specify size" maxLength={60} />
        </div>
      )}

      <div>
        <label htmlFor="q-message" className="field-label">Project Details</label>
        <textarea
          id="q-message"
          className="field min-h-[120px]"
          name="message"
          placeholder="Project location, application, timeline, consultant specification…"
          maxLength={3000}
        />
      </div>

      <button type="submit" className="btn btn-gold w-full sm:w-auto sm:justify-self-start sm:px-10" disabled={status.kind === "sending"}>
        {status.kind === "sending" ? "Sending…" : "Send Quote Request →"}
      </button>
      <p className="-mt-1 text-[13px] text-muted">
        Opens WhatsApp with your details filled in, and sends a copy to info@dawoodrccpipe.com.
      </p>

      <div id="quote-status" aria-live="polite" role="status">
        {status.kind === "done" && (status.waOpened || status.emailed) && (
          <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-[15px] text-green-900">
            <b>Thank you, your quote request is ready.</b>{" "}
            {status.waOpened ? "Please press send in WhatsApp. " : ""}
            {status.emailed ? "A copy has been emailed to our team. " : ""}
            We usually reply within one working day.
            {!status.waOpened && (
              <a href={status.waUrl} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp mt-3 w-full">
                <WhatsAppIcon /> Open WhatsApp
              </a>
            )}
          </div>
        )}
        {status.kind === "done" && !status.waOpened && !status.emailed && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[15px] text-red-900">
            We could not send your request automatically. Please send it on WhatsApp or call{" "}
            <a className="font-bold underline" href="tel:+923002607710">+92 300-2607710</a>.
            <a href={status.waUrl} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp mt-3 w-full">
              <WhatsAppIcon /> Send on WhatsApp
            </a>
          </div>
        )}
      </div>
    </form>
  );
}
