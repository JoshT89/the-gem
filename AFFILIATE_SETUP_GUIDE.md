# 5-Minute UK Affiliate Setup Guide (Zero Stock, Zero Returns!)

Your entire **Shire & Hearth** affiliate engine is already coded and ready across:
- **12 UK outdoor clothing, boots, dog-walk & wild-swim products** (in the **Field Packs** tab → *The Muddy-Boots Outfit & Gear Boutique*)
- **36 county-targeted UK cottage & cosy cabin stay links** (2 inside every one of the 18 UK counties on the **UK Map** tab!)

Every single link is already tagged **`#Ad`** for full UK ASA compliance, and **you NEVER deal with shipping, sizing swaps, refunds, or customer complaints** — the retailer handles all of it.

---

## Step 1: Put Your Site Live for £0 First
Affiliate networks ask for your live website URL when you sign up:
1. Run `npm run build` in this folder.
2. Upload the `dist/` folder for free to **Cloudflare Pages** (https://pages.cloudflare.com) or **Netlify Drop** (https://app.netlify.com/drop).
3. You'll get a free live URL like `https://shire-and-hearth.pages.dev` in 2 minutes.

---

## Step 2: Join Amazon Associates UK (£0 — Takes 3 Minutes)
Covers **9 of your 12 clothing, dog gear, wild-swim & trail items** (waxed jackets, rain shells, merino socks, dog drying coats, hands-free leads, paw washers, dry robes, swim boots, flasks, boot bags).

1. Go to **https://affiliate-program.amazon.co.uk/** and click **Sign Up** using your Amazon account.
2. Enter your live Shire & Hearth URL as your website.
3. Choose a Store ID (e.g., `shirehearth`) — Amazon gives you a **Tracking ID** ending in `-21` (for example: `shirehearth-21`).
4. Open `src/config/monetization.ts` and paste it on **one single line**:
   ```ts
   amazonUkTag: 'shirehearth-21',
   ```
5. **Done!** Every Amazon UK clothing & gear link across the entire site automatically turns into your live commission link.

*(Tip: Amazon UK asks you to make 3 qualifying sales within your first 180 days to stay approved — share your site with friends/family or post a county walk on Facebook/TikTok to hit that fast! Note: don't click your own affiliate links to buy things yourself, as Amazon forbids self-referrals.)*

---

## Step 3: Join Awin UK for Cottages, Boots & OS Maps (Highest Payouts!)
UK holiday cottage bookings (**Sykes Holiday Cottages**, **Canopy & Stars**) pay **£20–£60+ per single weekend booking**, and **Cotswold Outdoor** / **Ordnance Survey** pay higher commissions than Amazon on hiking boots and maps!

1. Go to **https://www.awin.com/gb/publishers** and sign up as a Publisher (Awin takes a refundable £1 card verification check to prevent spam, then refunds it to your account).
2. Inside Awin, search **Advertisers → Join Programmes** and click **Join** on:
   - **Sykes Holiday Cottages**
   - **Canopy & Stars** (or **Holidaycottages.co.uk**)
   - **Cotswold Outdoor** (or **Mountain Warehouse** / **Millets**)
   - **Ordnance Survey**
3. Copy your **Awin Publisher ID** (the number shown at the top of your Awin dashboard) and paste it into `src/config/monetization.ts`:
   ```ts
   awinPublisherId: '1234567',
   ```
4. Once each advertiser approves you, quickly double-check their **Merchant ID (MID)** in Awin (or paste custom deep links into `affiliates.overrides` inside `src/config/monetization.ts`).

---

## Step 4: Rebuild & Re-Deploy (30 Seconds)
1. Save `src/config/monetization.ts`.
2. Click **Owner Playbook** in your app to verify all green **LIVE** checkmarks!
3. Run `npm run build` and re-upload `dist/` (or push to GitHub for automatic deploys).

---

## Quick Reminders So You Never Get in Trouble
- **Keep `#Ad` labels intact:** Already built onto every product & stay card for UK ASA CAP Code compliance.
- **No self-buying:** Never purchase through your own affiliate links.
- **Zero customer service:** If someone buys a jacket that's too small, they return it straight to Amazon / Cotswold Outdoor — you never touch a parcel or email.
- **HMRC £1,000 Trading Allowance:** Track your monthly payouts in a simple spreadsheet; once your total gross side-hustle earnings exceed **£1,000 in a UK tax year (6 April–5 April)**, register for free Self Assessment by 5 October.
