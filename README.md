# Ikunda Coffee

Website and shop for Ikunda Coffee, built with Next.js. Checkout opens WhatsApp with the order written out.

```bash
npm install
npm run dev
```

## What to edit

| Change | File |
| --- | --- |
| Price, product text, pack photos | `lib/products.ts` |
| Phone, WhatsApp, email, location, social links | `lib/site.ts` |
| Photography | `public/images/` and `lib/images.ts` |
| Founder story | `founderStory` in `app/about/page.tsx` |

## Not connected

- No online payment.
- Orders are not stored on the website; they arrive only when the customer presses send in WhatsApp.
