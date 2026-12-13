/**
 * SHIRE & HEARTH — VERCEL-READY MONETIZATION & AFFILIATE CONFIG
 * -------------------------------------------------------------
 * All settings read directly from Vercel Environment Variables (VITE_*)
 * or your local `.env.local` file — zero code edits needed after deploy!
 *
 * Copy `.env.example` straight into Vercel -> Project Settings -> Environment Variables.
 */

const env = import.meta.env;
const readEnv = (value: string | undefined, fallback = ''): string =>
  (value ?? fallback).trim();

export const MONETIZATION_CONFIG = {
  brandName: readEnv(env.VITE_BRAND_NAME, 'Shire & Hearth'),
  tagline: 'The Field Guide to Secret UK Weekends',
  contactEmail: readEnv(env.VITE_CONTACT_EMAIL, 'hello@shireandhearth.example.co.uk'),

  // 1. NEWSLETTER & PARTNER FORMS (Free on Formspree, Beehiiv, Buttondown, or Substack)
  newsletterEndpoint: readEnv(env.VITE_NEWSLETTER_ENDPOINT),
  partnerInquiryEndpoint: readEnv(env.VITE_PARTNER_INQUIRY_ENDPOINT),

  // 2. DIGITAL FIELD PACKS (Free Ko-fi, Gumroad, Lemon Squeezy, or Stripe Payment Links)
  vaultLinks: {
    firesidePubWalks: readEnv(env.VITE_VAULT_PUB_WALKS_URL),
    wildSwimsCoves: readEnv(env.VITE_VAULT_WILD_SWIMS_URL),
    freeFirstBritain: readEnv(env.VITE_VAULT_FREE_BRITAIN_URL),
    allAccessPass: readEnv(env.VITE_VAULT_ALL_ACCESS_URL),
  },

  // 3. ONE-LINE AFFILIATE AUTO-TAGGING (Zero stock, zero shipping, zero returns!)
  affiliates: {
    // Amazon Associates UK Tracking ID (e.g. 'shirehearth-21')
    amazonUkTag: readEnv(env.VITE_AMAZON_UK_TAG),

    // Awin Publisher ID (numbers only, e.g. '1234567')
    awinPublisherId: readEnv(env.VITE_AWIN_PUBLISHER_ID),

    // Optional custom override URLs (leave blank to auto-generate with your IDs above)
    overrides: {
      osMaps: readEnv(env.VITE_OVERRIDE_OS_MAPS_URL),
      sykesCottagesBase: readEnv(env.VITE_OVERRIDE_SYKES_URL),
      canopyAndStarsBase: readEnv(env.VITE_OVERRIDE_CANOPY_URL),
      cotswoldOutdoorBase: readEnv(env.VITE_OVERRIDE_COTSWOLD_URL),
    },
  },
};

/**
 * Automatically turns any UK product search into your live Amazon Associates UK link
 * as soon as `VITE_AMAZON_UK_TAG` is set in Vercel (or `.env.local`).
 */
export function buildAmazonUkUrl(searchKeywords: string): string {
  const params = new URLSearchParams({ k: searchKeywords });
  const tag = MONETIZATION_CONFIG.affiliates.amazonUkTag;
  if (tag) {
    params.set('tag', tag);
  }
  return `https://www.amazon.co.uk/s?${params.toString()}`;
}

/**
 * Wraps a UK retailer destination URL in Awin's official deep-link format
 * once `VITE_AWIN_PUBLISHER_ID` is set. Otherwise links cleanly to the destination.
 * Note: Confirm each merchant's current Awin Merchant ID (mid) in your Awin dashboard once approved.
 */
export function buildAwinUrl(merchantId: string, destinationUrl: string, overrideUrl?: string): string {
  if (overrideUrl && overrideUrl.startsWith('http')) {
    return overrideUrl;
  }
  const pubId = MONETIZATION_CONFIG.affiliates.awinPublisherId;
  if (!pubId || !merchantId) {
    return destinationUrl;
  }
  return `https://www.awin1.com/cread.php?awinmid=${encodeURIComponent(merchantId)}&awinaffid=${encodeURIComponent(pubId)}&ued=${encodeURIComponent(destinationUrl)}`;
}

/**
 * Builds county-specific UK holiday cottage & cabin stay links (#Ad).
 * UK holiday stays typically earn £20-£60+ commission per booking with zero customer support!
 */
export function getCountyStayLinks(countyName: string) {
  const cleanRegion = countyName.split(' & ')[0];
  const encoded = encodeURIComponent(cleanRegion);

  return [
    {
      id: 'cottages',
      title: `Dog-Friendly Cottages in ${cleanRegion}`,
      partner: 'Sykes Holiday Cottages',
      subtitle: 'Hand-picked rural stone cottages with enclosed gardens & fires.',
      url: buildAwinUrl(
        '3783',
        `https://www.sykescottages.co.uk/search.html?location=${encoded}&pets=1`,
        MONETIZATION_CONFIG.affiliates.overrides.sykesCottagesBase
      ),
    },
    {
      id: 'cabins',
      title: `Cosy Cabins & Shepherd’s Huts in ${cleanRegion}`,
      partner: 'Canopy & Stars',
      subtitle: 'Analogue slow-travel treehouses, cabins & wood-fired hot tubs.',
      url: buildAwinUrl(
        '16695',
        `https://www.canopyandstars.co.uk/search?query=${encoded}`,
        MONETIZATION_CONFIG.affiliates.overrides.canopyAndStarsBase
      ),
    },
  ];
}

export function getMonetizationStatus() {
  return {
    amazonReady: MONETIZATION_CONFIG.affiliates.amazonUkTag.length > 0,
    awinReady: MONETIZATION_CONFIG.affiliates.awinPublisherId.length > 0,
    newsletterReady: MONETIZATION_CONFIG.newsletterEndpoint.length > 0,
    vaultReady: Object.values(MONETIZATION_CONFIG.vaultLinks).some((v) => v.startsWith('http')),
  };
}
