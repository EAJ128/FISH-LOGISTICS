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

