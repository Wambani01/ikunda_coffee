import type { Metadata } from "next";
import { page } from "@/lib/seo";
import { ContactForm } from "@/components/contact-form";
import { Socials } from "@/components/socials";
import { WhatsAppIcon } from "@/components/whatsapp";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = page(
  "Contact and WhatsApp Orders",
  "Order Ikunda Coffee or ask a question on WhatsApp or by phone on +255 745 628 194, or by email.",
  "/contact",
);

export default function Contact() {
  return (
    <section className="section wrap">
      <header className="head">
        <h1>Contact Us</h1>
        <p>Questions, orders or wholesale enquiries: we would love to hear from you.</p>
      </header>
      <div className="two">
        <div className="details">
          <a className="btn" href={whatsappLink()} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> Chat on WhatsApp</a>
          <dl>
            <dt>Phone</dt><dd><a href={`tel:${site.phone}`}>{site.phoneDisplay}</a></dd>
            <dt>Email</dt><dd>{site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : "Coming soon"}</dd>
            <dt>Location</dt><dd>{site.location}</dd>
            <dt>Social</dt><dd><Socials /></dd>
          </dl>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
