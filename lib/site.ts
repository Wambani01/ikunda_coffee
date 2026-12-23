// Business details. Edit this file to update the whole website.
export const site = {
  name: "Ikunda Coffee",
  url: "https://www.ikundacoffee.com",
  description: "100% Arabica coffee from Kilimanjaro, Tanzania.",
  phoneDisplay: "+255 745 628 194",
  phone: "+255745628194",
  whatsapp: "255745628194", // digits only, used in wa.me links
  email: "ikundasandi8@gmail.com",
  location: "Tanzania", // e.g. "Street, City, Tanzania"
  socials: [
    { label: "Instagram", url: "https://www.instagram.com/ikunda_coffee_" },
    { label: "Facebook", url: "" },
    { label: "TikTok", url: "" },
  ],
};

export function whatsappLink(message = "Hello Ikunda Coffee, I would like to ask about your coffee.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
