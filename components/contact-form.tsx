"use client";
import { useState } from "react";
import { whatsappLink } from "@/lib/site";

export function ContactForm() {
  const [link, setLink] = useState("");
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const url = whatsappLink(`Hello Ikunda Coffee,\n\n${f.get("message")}\n\nName: ${f.get("name")}\nPhone: ${f.get("phone")}`);
    setLink(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }
  return (
    <form className="form" onSubmit={submit} onChange={() => setLink("")}>
      <label>Your name<input name="name" required autoComplete="name" /></label>
      <label>Phone number<input name="phone" type="tel" required autoComplete="tel" placeholder="+255 7XX XXX XXX" /></label>
      <label>Message<textarea name="message" rows={5} required /></label>
      <button type="submit" className="btn">Send via WhatsApp</button>
      <p className="note">This opens WhatsApp with your message ready. Press send there to reach us.</p>
      {link && <p className="note" role="status">WhatsApp didn’t open? <a className="link" href={link} target="_blank" rel="noopener noreferrer">Open it here</a>.</p>}
    </form>
  );
}
