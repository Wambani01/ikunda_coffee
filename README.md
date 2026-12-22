# Ikunda Coffee

Website and shop for Ikunda Coffee, built with Next.js. Orders are sent to the business on WhatsApp.

```bash
npm install
npm run dev
```

## What to edit

| Change | File |
| --- | --- |
| Prices, product text, pack photos | `lib/products.ts` |
| Phone, WhatsApp, email, location, social links | `lib/site.ts` |
| Photography | `public/images/` and `lib/images.ts` |
| Founder story | `founderStory` in `app/about/page.tsx` |
| Payment options | `lib/payments.ts` |

The current prices are sample values, not real ones. Prices are in Tanzanian shillings. A product with `price: null` shows "Price on request".

## Not connected yet

- No online payment. M-Pesa and Airtel Money are listed as unavailable until a real integration exists.
- Orders and messages are not stored on the website; they arrive only when the customer presses send in WhatsApp.
- Pack artwork is a temporary mock-up until real packaging photographs are added.

## Photo credits

Temporary stock photography from [Unsplash](https://unsplash.com/license).
