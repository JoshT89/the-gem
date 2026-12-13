# Shire & Hearth — £0-Cost UK Side-Hustle Launch & Legal Playbook

Welcome to **Shire & Hearth** — your bespoke, 100% original UK County Weekend & Secret Day-Out web app.

This guide shows you how to **launch it for £0/month**, **stay 100% legal in the UK**, and **start earning real side-hustle income** from day one.

---

## 1. Why People in the UK Love This (Research-Backed)

Based on current UK weekend & travel trends, **Shire & Hearth** combines five high-demand obsessions into one joyful tool:

1. **Free-First & Value Days Out** — People want amazing weekends without £80 attraction tickets.
2. **Britain's Dog-Friendly Pub Walk Culture** — Millions of UK dog owners search every Friday for *"dog-friendly circular walk + cosy pub with log fire near me."*
3. **Slow / Analogue Travel & Hidden Gems** — Escaping overcrowded tourist traps (like Durdle Door or central Windermere) for quiet magic like *Three Shires Head*, *Firle Beacon*, *Barafundle Bay*, or *Kielder Dark Skies*.
4. **County Pride & Gamified Collecting** — The interactive **UK County Passport** lets people collect wax-seal stamps across all 4 UK Nations and share their rank on WhatsApp, Instagram & TikTok.
5. **Instant Utility (Zero Friction)** — The **Weekend Oracle ("Spin the Compass")** builds a printable, hour-by-hour day plan in 2 seconds.

---

## 2. How to Host & Run It for £0/Month Forever

This app is a pure static React + Vite site with **no paid server, no paid database, and no paid APIs**.

### Step A: Deploy Free in 3 Minutes
Choose any of these £0/month hosts:
- **Cloudflare Pages** (Free unlimited bandwidth, commercial use allowed)
- **Netlify** (Free tier — drag & drop the `dist/` folder after running `npm run build`, or connect GitHub)
- **Vercel** (Free Hobby tier — great for getting started; switch to Cloudflare Pages if you want zero commercial-tier restrictions)
- **GitHub Pages** (100% free)

To build your production files locally:
```bash
npm install
npm run build
```
Your finished website sits cleanly inside the `dist/` folder!

*(Optional later: Once you make your first £10, buy a `.co.uk` domain for ~£7/year on Cloudflare Registrar or Porkbun.)*

---

## 3. Four Ethical, Proven Ways to Make Money (All Built Into the App!)

Edit **one single file** — `src/config/monetization.ts` — to plug in your own links:

### Stream 1: Digital Field Packs ("The Weekend Vault") — £4.99 to £7.99
- **How to sell for £0/month:** Create a free seller page on **Ko-fi** (0% platform fee on shop sales on free tier, you only pay standard Stripe/PayPal card processing) or **Gumroad** / **Lemon Squeezy**.
- **How to create the PDFs fast:** Use the app's built-in **Weekend Oracle → Print / Save Vintage Field Card PDF** or Canva (Free) to compile 15–25 county field cards into a crisp downloadable PDF + free Google My Maps link!
- **Paste your checkout URLs** into `MONETIZATION_CONFIG.vaultLinks` in `src/config/monetization.ts`.

### Stream 2: Local Country Pub, Farm Shop & B&B Sponsorships — £49 to £119/month
- Country pubs, indie farm shops, dog groomers, and glamping huts happily pay **£49–£119/month** to get local weekend footfall!
- **Why they say YES:** Include a trackable reader perk (*"Show Shire & Hearth at the bar for a free dog biscuit or 10% off Thursday/Friday lunch"*). When 15 couples walk in mentioning your site, your £49/month pays for itself 10× over!
- **Simple Outreach Email Template (Legal B2B):**
  > **Subject:** Featured [Pub Name] in our [County] Dog-Friendly Pub Walk Guide 🐾
  >
  > Hi [Name],
  > I run **Shire & Hearth**, a free UK weekend & hidden-gem guide for dog walkers and slow travellers exploring [County]. We love what you're doing at [Pub Name]!
  >
  > We're opening 1 "Official Local Partner" spotlight for [County] next month (£49/mo, cancel anytime, clearly marked #Ad). We pair it with a simple reader perk (like a free dog treat or midweek coffee) so you can literally see the extra walkers coming through your door.
  >
  > Would you like me to send over a 1-minute preview of how your pub card would look?
  >
  > Cheers,
  > [Your Name]

### Stream 3: The Shire Post Weekly Newsletter (Free to Start!)
- Sign up for a free **Beehiiv**, **Buttondown**, or **Substack** account (all £0 to start).
- Paste your signup endpoint into `MONETIZATION_CONFIG.newsletterEndpoint`.
- Every Thursday at 5 PM, send one crisp email: *1 Hidden Walk + 1 Fireside Pub + 1 Free County Gem*. Once you hit 500–2,000 local UK subscribers, newsletter classified ads (£29/issue) and Beehiiv Boosts/sponsors become effortless recurring income.

### Stream 4: Transparent Affiliate Gear ("The Muddy-Boots Kit")
- Join **Amazon Associates UK** (free) and/or **Awin** (for Ordnance Survey / Cotswold Outdoor / National Trust / pet brands).
- Replace the URLs in `MONETIZATION_CONFIG.affiliateLinks`.
- Every affiliate link in this app already carries prominent **`#Ad · Affiliate Link`** badges!

---

## 4. Staying 100% Legal in the UK (Don't Skip This!)

*Disclaimer: General UK guidance for educational purposes — always verify against GOV.UK / HMRC / ICO for your personal circumstances.*

1. **HMRC & The £1,000 UK Trading Allowance**
   - In the UK, you have a **£1,000 tax-free Trading Allowance** per tax year (6 April – 5 April) on *gross* side-hustle income (total revenue before expenses).
   - If your combined side-hustle gross income stays **£1,000 or under**, you normally don't even need to register for Self Assessment!
   - Once your gross income crosses **£1,000**, register for **HMRC Self Assessment** online (free) by **5 October** following the end of that tax year. Keep a simple spreadsheet of every £ earned and spent.

2. **ASA CAP Code (Affiliate Links & Sponsored Pubs)**
   - Under UK Advertising Standards Authority rules, readers must know **before clicking** if a link or listing is commercial.
   - This app already labels every affiliate product and local pub partner clearly with **`#Ad`** — always keep those labels visible!

3. **UK GDPR & PECR (Email Newsletters)**
   - Never pre-tick newsletter consent checkboxes (this app starts the box **unticked** and requires active opt-in).
   - Always include an instant 1-click unsubscribe link in every email (Beehiiv/Substack/Buttondown handle this automatically).
   - Do not add people to your email list without their explicit consent.

4. **Copyright & Trademarks (Zero Trouble!)**
   - Every line of code, every county write-up, the vintage SVG UK map, and all three editorial gouache illustrations in `public/images/` were freshly created for you — **zero scraped photos, zero stolen text, zero stock-photo licence traps**.

---

## 5. Free Organic Growth Playbook (First 1,000 Users for £0)

1. **Local County Facebook Groups:** Post a genuinely helpful weekend walk write-up (e.g., *"Quiet 4-mile circular walk near Kirkby Lonsdale that skips Windermere traffic + dog-friendly pub"*) and leave your Shire & Hearth link in the comments if group rules allow.
2. **Short-Form Video (TikTok / Instagram Reels / YouTube Shorts):** Screen-record yourself spinning the **Weekend Oracle** for a viewer's county: *"Comment your UK county and I'll spin the Shire & Hearth compass for your Saturday pub walk!"* — insane engagement magnet!
3. **Printable QR Coasters & Noticeboards:** Put a free QR code linking to your site on community noticeboards in local pet shops, cafés, and cooperating dog-friendly pubs.
4. **Passport Challenge:** Challenge friends & UK hiking subreddits (`r/UKHiking`, `r/CasualUK` where permitted) to see how many of the 18 UK County Wax Seals they've already stamped!
