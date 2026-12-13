import { useState, type FormEvent } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Eye,
  Mail,
  ShieldCheck,
  Sparkles,
  Store,
  X,
} from 'lucide-react';
import { MONETIZATION_CONFIG } from '../config/monetization';
import { UK_COUNTIES } from '../data/counties';
import {
  FIELD_PACKS,
  GEAR_CATEGORIES,
  MUDDY_BOOTS_KIT,
  SPONSOR_TIERS,
  type FieldPack,
  type GearCategory,
} from '../data/weekendVault';

interface NewsletterBannerProps {
  onNotify: (msg: string) => void;
}

export function NewsletterBanner({ onNotify }: NewsletterBannerProps) {
  const [email, setEmail] = useState('');
  const [favCounty, setFavCounty] = useState('yorkshire');
  const [consentChecked, setConsentChecked] = useState(false); // MUST start unticked under UK GDPR!
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !consentChecked) return;

    // Save locally so the owner can see demo signups immediately; if newsletterEndpoint is configured, also POST.
    try {
      const existing = JSON.parse(localStorage.getItem('shire_post_subscribers') ?? '[]') as {
        email: string;
        favCounty: string;
        date: string;
      }[];
      existing.push({ email: email.trim(), favCounty, date: new Date().toISOString() });
      localStorage.setItem('shire_post_subscribers', JSON.stringify(existing));
    } catch {
      // Ignore storage errors
    }

    if (MONETIZATION_CONFIG.newsletterEndpoint) {
      fetch(MONETIZATION_CONFIG.newsletterEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email: email.trim(), favouriteCounty: favCounty, gdprConsent: true }),
      }).catch(() => {});
    }

    setSubmitted(true);
    onNotify('Welcome to The Shire Post! Your first Sunday County Dispatch is queued.');
  };

  return (
    <section className="section no-print" style={{ paddingTop: 12 }}>
      <div className="container">
        <div className="newsletter-banner">
          <div>
            <span className="eyebrow" style={{ color: '#f1c774' }}>
              <Mail size={14} /> Free Weekly UK Dispatch · Every Thursday at 5 PM
            </span>
            <h2 style={{ color: '#fffaf0', marginTop: 10, fontSize: 'clamp(1.65rem, 2.5vw, 2.2rem)' }}>
              The Shire Post: One Secret Walk &amp; One Fireside Pub, Every Week.
            </h2>
            <p style={{ margin: '10px 0 0', opacity: 0.86, fontSize: '0.95rem' }}>
              Join UK dog-walkers, slow travellers, and Sunday-roast hunters getting one hand-picked
              county itinerary straight to their inbox before the weekend—free forever.
            </p>
          </div>

          <div
            style={{
              background: 'rgba(255,253,248,0.08)',
              padding: 22,
              borderRadius: 18,
              border: '1px solid rgba(241,199,116,0.3)',
            }}
          >
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '14px 6px' }}>
                <CheckCircle2 size={34} color="#f1c774" style={{ marginBottom: 8 }} />
                <h3 style={{ color: '#fffaf0', fontSize: '1.35rem' }}>You’re on the Dispatch List!</h3>
                <p style={{ fontSize: '0.88rem', opacity: 0.86, margin: '8px 0 0' }}>
                  We’ve noted your home county preference. You can unsubscribe in a single click at
                  the bottom of any email.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
                <div>
                  <label
                    htmlFor="shire-post-email"
                    className="oracle-label"
                    style={{ color: '#f4d28e' }}
                  >
                    Email Address
                  </label>
                  <input
                    id="shire-post-email"
                    type="email"
                    required
                    className="input-field"
                    placeholder="you@example.co.uk"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div>
                  <label
                    htmlFor="shire-post-county"
                    className="oracle-label"
                    style={{ color: '#f4d28e' }}
                  >
                    Favourite Starting County
                  </label>
                  <select
                    id="shire-post-county"
                    className="input-field"
                    value={favCounty}
                    onChange={(e) => setFavCounty(e.target.value)}
                  >
                    {UK_COUNTIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* UK GDPR / PECR Explicit Active Opt-In (Never Pre-Ticked!) */}
                <label
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 10,
                    fontSize: '0.78rem',
                    lineHeight: 1.45,
                    color: 'rgba(250,245,234,0.88)',
                    cursor: 'pointer',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={consentChecked}
                    onChange={(e) => setConsentChecked(e.target.checked)}
                    required
                    style={{ marginTop: 3, width: 16, height: 16, accentColor: '#c4923a' }}
                  />
                  <span>
                    Yes, I explicitly opt in to receive the weekly <strong>Shire Post</strong> email
                    newsletter (including clearly marked #Ad local pub partners). Unsubscribe
                    anytime in one click.
                  </span>
                </label>

                <button
                  type="submit"
                  className="btn btn-hearth"
                  disabled={!consentChecked}
                  style={{ opacity: consentChecked ? 1 : 0.6 }}
                >
                  <Sparkles size={16} />
                  <span>Send Me Free Weekend Gems</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

interface FieldPacksViewProps {
  onNotify: (msg: string) => void;
  onOpenPlaybook: () => void;
}

export function FieldPacksView({ onNotify, onOpenPlaybook }: FieldPacksViewProps) {
  const [previewPack, setPreviewPack] = useState<FieldPack | null>(null);
  const [gearCategory, setGearCategory] = useState<'All' | GearCategory>('All');

  const visibleGear =
    gearCategory === 'All'
      ? MUDDY_BOOTS_KIT
      : MUDDY_BOOTS_KIT.filter((item) => item.category === gearCategory);

  const handleCheckoutClick = (pack: FieldPack) => {
    if (pack.checkoutUrl && pack.checkoutUrl.startsWith('http')) {
      window.open(pack.checkoutUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setPreviewPack(pack);
    onNotify('Live preview opened — link your free Ko-fi / Gumroad / Stripe URL in monetization.ts to accept payments!');
  };

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">
              <BookOpen size={13} /> The Weekend Vault · Instant Digital Downloads
            </span>
            <h2>Printable County Field Packs &amp; GPX Trails</h2>
            <p className="section-desc">
              Offline-ready PDF field books &amp; exact parking pins built for UK pockets where 4G
              vanishes. Pay once, keep forever—zero subscription required.
            </p>
          </div>
          <div className="pill" style={{ background: '#fdf5e6', borderColor: 'var(--accent-brass)' }}>
            £0 fixed platform cost via Ko-fi / Gumroad / Stripe
          </div>
        </div>

        <div className="vault-grid">
          {FIELD_PACKS.map((pack) => (
            <article key={pack.id} className="pack-card">
              <div className="pack-cover">
                <img src={pack.coverImage} alt={pack.title} />
                <span
                  className="pill"
                  style={{
                    position: 'absolute',
                    top: 12,
                    left: 12,
                    background: 'rgba(16,37,30,0.9)',
                    color: '#f5d896',
                    borderColor: 'rgba(245,216,150,0.4)',
                  }}
                >
                  {pack.badge}
                </span>
              </div>

              <div className="card-pad" style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 }}>
                  <h3 style={{ fontSize: '1.3rem', color: 'var(--bg-forest)' }}>{pack.title}</h3>
                  <span
                    className="font-serif"
                    style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--accent-hearth)' }}
                  >
                    {pack.price}
                  </span>
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)', margin: '10px 0 14px' }}>
                  {pack.subtitle}
                </p>

                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: '0 0 18px',
                    display: 'grid',
                    gap: 6,
                    fontSize: '0.84rem',
                    flex: 1,
                  }}
                >
                  {pack.highlights.map((h) => (
                    <li key={h} style={{ display: 'flex', gap: 7, alignItems: 'flex-start' }}>
                      <span style={{ color: 'var(--accent-hearth)', fontWeight: 700 }}>✓</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    className="btn btn-outline btn-sm"
                    style={{ flex: 1 }}
                    onClick={() => setPreviewPack(pack)}
                  >
                    <Eye size={14} />
                    <span>Peek Inside</span>
                  </button>
                  <button
                    className="btn btn-primary btn-sm"
                    style={{ flex: 1.2 }}
                    onClick={() => handleCheckoutClick(pack)}
                  >
                    <span>Get Pack {pack.price}</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* ASA-Compliant Affiliate Gear Shelf */}
        <div style={{ marginTop: 48 }}>
          <div className="section-head" style={{ marginBottom: 16 }}>
            <div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                <span className="pill pill-ad">#Ad · Affiliate Links</span>
                <span className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                  ASA CAP CODE TRANSPARENT DISCLOSURE
                </span>
              </div>
              <h2 style={{ marginTop: 8 }}>The Muddy-Boots Outfit &amp; Gear Boutique</h2>
              <p className="section-desc">
                Practical British walking coats, boots, dog gear &amp; wild-swim essentials we
                genuinely swear by. <strong>Disclosure (#Ad):</strong> Links below are affiliate
                links—if you buy through them, Shire &amp; Hearth may earn a small commission at
                zero extra cost to you. All items are sold, shipped &amp; supported directly by the
                named UK retailer (who handles sizing &amp; returns).
              </p>
            </div>
          </div>

          <div className="filter-strip">
            {GEAR_CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`chip ${gearCategory === cat ? 'active' : ''}`}
                onClick={() => setGearCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="kit-grid">
            {visibleGear.map((item) => (
              <div key={item.id} className="card card-pad" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <span className="pill pill-ad">#Ad · Affiliate</span>
                  <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--ink-subtle)' }}>
                    {item.retailer}
                  </span>
                </div>
                <div className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--accent-sea)', fontWeight: 600 }}>
                  {item.category.toUpperCase()}
                </div>
                <h4 style={{ fontSize: '1.1rem', color: 'var(--bg-forest)' }}>{item.name}</h4>
                <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-muted)', flex: 1 }}>
                  {item.whyWeLoveIt}
                </p>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingTop: 10,
                    borderTop: '1px dashed var(--border-ink)',
                  }}
                >
                  <span className="font-mono" style={{ fontSize: '0.78rem', fontWeight: 600 }}>
                    {item.typicalPrice}
                  </span>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="btn btn-outline btn-sm"
                  >
                    <span>Shop (#Ad)</span>
                    <ExternalLink size={13} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Pack Sample Preview Modal */}
      {previewPack && (
        <div className="modal-backdrop" onClick={() => setPreviewPack(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
              <div>
                <span className="eyebrow">Sample Field Card Inside Pack</span>
                <h3 style={{ fontSize: '1.6rem', color: 'var(--bg-forest)', marginTop: 6 }}>
                  {previewPack.title}
                </h3>
              </div>
              <button
                className="btn btn-outline btn-sm"
                onClick={() => setPreviewPack(null)}
                aria-label="Close preview"
              >
                <X size={16} />
              </button>
            </div>

            <div
              style={{
                marginTop: 18,
                padding: 20,
                borderRadius: 16,
                background: 'var(--bg-parchment)',
                border: '2px dashed var(--bg-forest)',
              }}
            >
              <div className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--accent-hearth)', fontWeight: 700 }}>
                SAMPLE ROUTE · {previewPack.samplePreview.county.toUpperCase()}
              </div>
              <h4 style={{ fontSize: '1.3rem', color: 'var(--bg-forest)', marginTop: 4 }}>
                {previewPack.samplePreview.routeTitle}
              </h4>
              <p className="font-mono" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', margin: '6px 0 12px' }}>
                {previewPack.samplePreview.distance}
              </p>
              <p style={{ margin: '0 0 10px', fontSize: '0.92rem' }}>
                <strong>Pub Stop:</strong> {previewPack.samplePreview.pubStop}
              </p>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-muted)' }}>
                {previewPack.samplePreview.notes}
              </p>
            </div>

            <div
              style={{
                marginTop: 18,
                padding: 14,
                borderRadius: 14,
                background: '#eef6f1',
                fontSize: '0.85rem',
                color: '#17332a',
              }}
            >
              <strong>Owner Setup Tip:</strong> To sell this pack for {previewPack.price} with £0
              monthly cost, create a free product on <strong>Ko-fi</strong> or{' '}
              <strong>Gumroad</strong> and set its URL in your Vercel Environment Variables (see{' '}
              <code>.env.example</code>)!
            </div>

            <div style={{ marginTop: 18, display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button className="btn btn-outline btn-sm" onClick={() => setPreviewPack(null)}>
                Close Preview
              </button>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => {
                  setPreviewPack(null);
                  onOpenPlaybook();
                }}
              >
                Open Owner Monetization Guide
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

interface LocalPubPartnersViewProps {
  onNotify: (msg: string) => void;
}

export function LocalPubPartnersView({ onNotify }: LocalPubPartnersViewProps) {
  const [bizName, setBizName] = useState('');
  const [bizCounty, setBizCounty] = useState('cornwall');
  const [bizEmail, setBizEmail] = useState('');
  const [perkOffer, setPerkOffer] = useState('Free dog biscuit & 10% off Sunday lunch when readers show Shire & Hearth');
  const [sent, setSent] = useState(false);

  const handleInquiry = (e: FormEvent) => {
    e.preventDefault();
    if (!bizName.trim() || !bizEmail.trim()) return;

    if (MONETIZATION_CONFIG.partnerInquiryEndpoint) {
      fetch(MONETIZATION_CONFIG.partnerInquiryEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          businessName: bizName.trim(),
          county: bizCounty,
          email: bizEmail.trim(),
          readerPerk: perkOffer.trim(),
        }),
      }).catch(() => {});
    }

    setSent(true);
    onNotify(`Partner inquiry recorded for ${bizName}! Ready to send your media kit.`);
  };

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">
              <Store size={13} /> Local UK B2B Partnerships · Transparent #Ad Format
            </span>
            <h2>Feature Your Country Pub, Farm Shop or Cottage</h2>
            <p className="section-desc">
              Put your independent business directly in front of UK dog-owners, hikers, and weekend
              explorers actively planning where to walk and eat in your exact county.
            </p>
          </div>
        </div>

        {/* Live ASA-Compliant Sponsored Card Mockup */}
        <div
          className="card card-pad"
          style={{
            marginBottom: 28,
            background: 'linear-gradient(135deg, #fffdf8 0%, #f9f1df 100%)',
            border: '2px solid var(--accent-brass)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <span className="pill pill-ad">#Ad · Official Local Partner Example</span>
            <span className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
              HOW YOUR SPOTLIGHT APPEARS TO READERS
            </span>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.3fr 1fr',
              gap: 20,
              marginTop: 14,
              alignItems: 'center',
            }}
          >
            <div>
              <h3 style={{ fontSize: '1.5rem', color: 'var(--bg-forest)' }}>
                {bizName.trim() || 'The Fox & Hound Country Inn'} —{' '}
                {UK_COUNTIES.find((c) => c.id === bizCounty)?.name ?? 'Your County'}
              </h3>
              <p style={{ margin: '8px 0', color: 'var(--ink-muted)', fontSize: '0.92rem' }}>
                Step straight off the muddy footpath into our 17th-century snug with roaring log
                fires, local cask ales, fresh dog towels at the door, and seasonal Sunday roasts.
              </p>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 14px',
                  borderRadius: 12,
                  background: 'var(--bg-forest)',
                  color: '#f6dc9c',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                }}
              >
                🎟️ Reader Perk: {perkOffer}
              </div>
            </div>
            <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', display: 'grid', gap: 6 }}>
              <div>
                <ShieldCheck size={14} style={{ verticalAlign: '-2px', color: 'var(--bg-forest)' }} />{' '}
                <strong>100% ASA CAP Code compliant:</strong> Always clearly badged as{' '}
                <code>#Ad</code> so readers trust both of us.
              </div>
              <div>
                <strong>Prove real footfall:</strong> Readers show your custom perk code at the bar
                so you can count every single pint and roast we send your way!
              </div>
            </div>
          </div>
        </div>

        {/* Pricing Tiers */}
        <div className="sponsor-grid">
          {SPONSOR_TIERS.map((tier) => (
            <div
              key={tier.id}
              className="card card-pad"
              style={{
                border: tier.highlighted ? '2px solid var(--accent-hearth)' : undefined,
                background: tier.highlighted ? '#fffaf3' : undefined,
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {tier.highlighted && (
                <span
                  className="eyebrow"
                  style={{ marginBottom: 8, color: 'var(--accent-hearth)' }}
                >
                  ★ Highest-Value Local Slot
                </span>
              )}
              <h3 style={{ fontSize: '1.35rem', color: 'var(--bg-forest)' }}>{tier.name}</h3>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, margin: '10px 0 6px' }}>
                <span className="font-serif" style={{ fontSize: '2.1rem', fontWeight: 700, color: 'var(--bg-forest)' }}>
                  {tier.price}
                </span>
                <span style={{ fontSize: '0.85rem', color: 'var(--ink-muted)' }}>{tier.cadence}</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--ink-muted)', margin: '0 0 14px' }}>
                Ideal for: {tier.idealFor}
              </p>
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: '0 0 18px',
                  display: 'grid',
                  gap: 8,
                  fontSize: '0.85rem',
                  flex: 1,
                }}
              >
                {tier.perks.map((p) => (
                  <li key={p} style={{ display: 'flex', gap: 8 }}>
                    <span style={{ color: 'var(--accent-hearth)', fontWeight: 700 }}>✓</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <a href="#partner-inquiry-form" className={`btn btn-sm ${tier.highlighted ? 'btn-hearth' : 'btn-primary'}`}>
                Enquire for Your County
              </a>
            </div>
          ))}
        </div>

        {/* Live Inquiry Form */}
        <div id="partner-inquiry-form" className="card card-pad" style={{ marginTop: 28 }}>
          <h3 style={{ fontSize: '1.45rem', color: 'var(--bg-forest)' }}>
            Test Your Live Spotlight &amp; Request a Media Kit
          </h3>
          <p style={{ color: 'var(--ink-muted)', fontSize: '0.9rem', margin: '6px 0 18px' }}>
            Type your pub or business name below to watch the live preview card above update in real
            time!
          </p>

          {sent ? (
            <div style={{ padding: 18, borderRadius: 14, background: '#e3f1e8', color: '#164b32' }}>
              <strong>Thank you!</strong> Your sponsorship enquiry for <strong>{bizName}</strong>{' '}
              has been captured. (Site owner: connect Formspree or your email in{' '}
              <code>src/config/monetization.ts</code> to receive these directly in your inbox!)
            </div>
          ) : (
            <form
              onSubmit={handleInquiry}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: 14,
              }}
            >
              <div>
                <label className="oracle-label" htmlFor="biz-name">
                  Pub / Business Name
                </label>
                <input
                  id="biz-name"
                  className="input-field"
                  required
                  placeholder="e.g. The Red Lion Inn"
                  value={bizName}
                  onChange={(e) => setBizName(e.target.value)}
                />
              </div>
              <div>
                <label className="oracle-label" htmlFor="biz-county">
                  Your UK County
                </label>
                <select
                  id="biz-county"
                  className="input-field"
                  value={bizCounty}
                  onChange={(e) => setBizCounty(e.target.value)}
                >
                  {UK_COUNTIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="oracle-label" htmlFor="biz-email">
                  Contact Email
                </label>
                <input
                  id="biz-email"
                  type="email"
                  required
                  className="input-field"
                  placeholder="landlord@yourpub.co.uk"
                  value={bizEmail}
                  onChange={(e) => setBizEmail(e.target.value)}
                />
              </div>
              <div>
                <label className="oracle-label" htmlFor="biz-perk">
                  Optional Reader Perk Code
                </label>
                <input
                  id="biz-perk"
                  className="input-field"
                  value={perkOffer}
                  onChange={(e) => setPerkOffer(e.target.value)}
                />
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <button type="submit" className="btn btn-primary">
                  Request County Sponsorship Pack
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
