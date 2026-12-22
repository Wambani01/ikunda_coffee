// Business details. Edit this file to update the whole website.
export const site = {
  name: "Ikunda Coffee",
  description: "Coffee from Tanzania, in 250g, 500g and 1kg packs.",
  phoneDisplay: "+255 745 628 194",
  phone: "+255745628194",
  whatsapp: "255745628194", // digits only, used in wa.me links
  email: "", // e.g. "orders@yourdomain.co.tz"
  location: "Tanzania", // e.g. "Street, City, Tanzania"
  socials: [
    { label: "Instagram", url: "" },
    { label: "Facebook", url: "" },
    { label: "TikTok", url: "" },
  ],
};

export function whatsappLink(message = "Hello Ikunda Coffee, I would like to ask about your coffee.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
