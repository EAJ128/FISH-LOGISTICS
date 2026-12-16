# Fish Logistics

A web platform for fishing communities: live sea forecasts and safety information, a seafood marketplace with cart and payment menu, community pledges, and a Tamil / English language switch.

**Live site:** https://fish-logistics.vercel.app

![Home](docs/home.png)

## Features

- **Marketplace**: 50 products across Fresh Fish, Frozen, Processed, Equipment and Bait. Choose a quantity per product (kg, pack or piece), add to the cart and check out with a payment menu (Cash on Delivery, UPI on Delivery, and optional UPI pay-now).
- **Disaster Alerts**: live wave, wind, swell and rain forecast for six Tamil Nadu and Kerala harbours from [Open-Meteo](https://open-meteo.com/), a 72-hour chart and a simple risk rating. It is a rule of thumb, not an official warning: always check IMD and INCOIS before going to sea. Emergency numbers and safety checklists are included.
- **Donations**: pledge to community campaigns; totals update from recorded pledges.
- **Dashboard**: current conditions, listing / order / pledge totals and recent activity.
- **AI Assistant**: a scripted keyword assistant (no AI service is connected) that answers in English or Tamil.
- **Tamil and English**: switch with the button in the header; the choice is remembered.

![Marketplace](docs/marketplace.png)

![Marketplace in Tamil](docs/tamil.png)

## Tech stack

Vite 5, React 18, TypeScript, Tailwind CSS 3, React Router, Recharts, lucide-react. Records are stored with Supabase (plain REST) when configured, otherwise in the visitor's browser. Deployed on Vercel.

## Run locally

The app lives in `MatsyaN-EMPOWERING-FISHING-COMMUNITY-main/`.

```bash
cd MatsyaN-EMPOWERING-FISHING-COMMUNITY-main
npm install
npm run dev
```

## Configuration (optional)

Set these as environment variables (Vercel: Project Settings, Environment Variables):

| Variable | Purpose |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase project URL, so pledges, listings and orders are shared between visitors |
| `VITE_SUPABASE_ANON_KEY` | Supabase **anon** (public) key. Never use the service-role key |
| `VITE_UPI_ID` | Your UPI ID, to add a "UPI (pay now)" option |

Run `MatsyaN-EMPOWERING-FISHING-COMMUNITY-main/supabase.sql` once in the Supabase SQL Editor to create the tables. Delivery details are write-only for visitors; view them in the Supabase Table Editor.

## Notes

- Product prices and images in `src/catalogue.ts` are placeholders (drawn illustrations).
- No payment gateway is connected: the site does not take card payments and cannot confirm UPI payments.
- Tamil text was written without a native review.
- Weather data: Open-Meteo (free for non-commercial use, attribution required).
