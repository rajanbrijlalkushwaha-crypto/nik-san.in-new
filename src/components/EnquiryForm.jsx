import { useState } from "react";
import { useLocation } from "react-router-dom";
import { CATEGORIES, COMPANY } from "../data/site.js";
import Icon from "./icons.jsx";
import { Social } from "./ui.jsx";

export function ContactCards() {
  const wa = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent("Hello Nik-San, I have an enquiry.")}`;
  const items = [
    { icon: "phone", k: "Call us", v: COMPANY.phone, href: `tel:${COMPANY.phoneRaw}` },
    { icon: "mail", k: "Email", v: COMPANY.email, href: `mailto:${COMPANY.email}` },
    { wa: true, k: "WhatsApp", v: "Chat with sales", href: wa, ext: true },
    { icon: "pin", k: "Visit", v: "Naroda, Ahmedabad, Gujarat", href: "https://maps.google.com/?q=The+Newyork+Empire+Naroda+Ahmedabad", ext: true }
  ];
  return (
    <div className="ccards">
      {items.map((it, i) => (
        <a key={it.k} className="ccard reveal" href={it.href} style={{ transitionDelay: `${i * 0.06}s` }}
           {...(it.ext ? { target: "_blank", rel: "noopener" } : {})}>
          <span className={`ccard__ico ${it.wa ? "is-wa" : ""}`}>{it.wa ? Social.whatsapp : <Icon name={it.icon} size={20} />}</span>
          <span className="ccard__txt"><small>{it.k}</small><b>{it.v}</b></span>
          <Icon name="arrow" size={16} className="ccard__go" />
        </a>
      ))}
    </div>
  );
}

export default function EnquiryForm() {
  const { search } = useLocation();
  const preset = new URLSearchParams(search).get("product") || "";
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body =
      `Name: ${d.get("name")}\nCompany: ${d.get("company") || "-"}\nEmail: ${d.get("email")}\nPhone: ${d.get("phone")}\n` +
      `City: ${d.get("city") || "-"}\nProduct: ${d.get("product") || "-"}\n\nRequirement:\n${d.get("message")}`;
    window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent("Website enquiry — " + (d.get("product") || "General"))}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form className={`qform reveal ${sent ? "is-sent" : ""}`} onSubmit={submit}>
      <div className="qform__head">
        <div>
          <h3>Request a quote</h3>
          <p>We reply within one working day · No obligation</p>
        </div>
        <span className="qform__badge"><Icon name="doc" size={20} /></span>
      </div>
      <div className="qform__grid">
        <label>Full name *<input name="name" required /></label>
        <label>Company<input name="company" /></label>
        <label>Email *<input name="email" type="email" required /></label>
        <label>Phone *<input name="phone" type="tel" required /></label>
        <label>City<input name="city" /></label>
        <label>Product
          <select name="product" defaultValue={preset}>
            <option value="">Select a category</option>
            {CATEGORIES.map((c) => <option key={c.id}>{c.name}</option>)}
          </select>
        </label>
        <label className="full">Requirement *
          <textarea name="message" required rows="4" placeholder="Size, pressure class, material, quantity…" />
        </label>
      </div>
      <button type="submit" className="sbtn sbtn--solid sbtn--lg sbtn--block">Submit Inquiry <Icon name="send" size={16} /></button>
      <p className="qform__ok">Thank you. Your email app is now open with the enquiry ready. Just press send.</p>
    </form>
  );
}
