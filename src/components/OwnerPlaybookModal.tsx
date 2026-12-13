import { useState } from 'react';
import { Calculator, CheckCircle2, Circle, PoundSterling, Scale, X } from 'lucide-react';
import { getMonetizationStatus } from '../config/monetization';

interface OwnerPlaybookModalProps {
  onClose: () => void;
}

export function OwnerPlaybookModal({ onClose }: OwnerPlaybookModalProps) {
  const [packSalesPerMonth, setPackSalesPerMonth] = useState(35);
  const [pubSponsors, setPubSponsors] = useState(4);
  const [cottageBookingsPerMonth, setCottageBookingsPerMonth] = useState(5);
  const [affiliateSalesPerMonth, setAffiliateSalesPerMonth] = useState(30);

  const status = getMonetizationStatus();

  const packRevenue = Math.round(packSalesPerMonth * 6.99);
  const sponsorRevenue = pubSponsors * 75;
  const cottageRevenue = cottageBookingsPerMonth * 35;
  const affiliateRevenue = Math.round(affiliateSalesPerMonth * 2.8);
  const monthlyTotal = packRevenue + sponsorRevenue + cottageRevenue + affiliateRevenue;
  const annualTotal = monthlyTotal * 12;

  const statusItems = [
    { label: 'Amazon UK Clothing & Gear Tag', ready: status.amazonReady, keyName: 'amazonUkTag' },
    { label: 'Awin Cottages & OS Maps ID', ready: status.awinReady, keyName: 'awinPublisherId' },
    { label: 'Digital Field Pack Checkout', ready: status.vaultReady, keyName: 'vaultLinks' },
    { label: 'Newsletter Capture Endpoint', ready: status.newsletterReady, keyName: 'newsletterEndpoint' },
  ];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
          <div>
            <span className="eyebrow">
              <PoundSterling size={13} /> Built-In Side-Hustle Blueprint
            </span>
            <h3 style={{ fontSize: '1.75rem', color: 'var(--bg-forest)', marginTop: 6 }}>
              Owner Playbook: £0 Cost &amp; 100% UK Legal
            </h3>
          </div>
          <button className="btn btn-outline btn-sm" onClick={onClose} aria-label="Close playbook">
            <X size={16} />
          </button>
        </div>

        {/* Live Config Status Bar */}
        <div
          style={{
            marginTop: 16,
            padding: 14,
            borderRadius: 14,
            background: '#fbf6ea',
            border: '1px dashed var(--accent-brass)',
          }}
        >
          <div className="oracle-label" style={{ marginBottom: 8 }}>
            LIVE MONETIZATION STATUS (SET VIA VERCEL ENV VARS / <code>.env.example</code>)
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 8 }}>
            {statusItems.map((item) => (
              <div
                key={item.keyName}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: '0.8rem',
                  color: item.ready ? '#164b32' : 'var(--ink-muted)',
                  fontWeight: 600,
                }}
              >
                {item.ready ? (
                  <CheckCircle2 size={15} color="#164b32" />
                ) : (
                  <Circle size={15} color="#b84a2e" />
                )}
                <span>
                  {item.label}: <strong>{item.ready ? 'LIVE' : 'Paste ID'}</strong>
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Side-Hustle Revenue Simulator */}
        <div
          style={{
            marginTop: 16,
            padding: 20,
            borderRadius: 18,
            background: 'var(--bg-forest)',
            color: '#faf5ea',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <Calculator size={16} color="#f1c774" />
            <span className="font-mono" style={{ fontSize: '0.76rem', color: '#f1c774', letterSpacing: '0.08em' }}>
              REALISTIC SIDE-HUSTLE REVENUE SIMULATOR
            </span>
          </div>

          <div style={{ display: 'grid', gap: 13 }}>
            <label style={{ display: 'grid', gap: 4, fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>UK Cottage / Cabin Affiliate Bookings (~£35 avg commission)</span>
                <strong style={{ color: '#f4d28e' }}>
                  {cottageBookingsPerMonth} stays = £{cottageRevenue}/mo
                </strong>
              </div>
              <input
                type="range"
                min={0}
                max={40}
                value={cottageBookingsPerMonth}
                onChange={(e) => setCottageBookingsPerMonth(Number(e.target.value))}
                style={{ accentColor: '#c4923a' }}
              />
            </label>

            <label style={{ display: 'grid', gap: 4, fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Clothing, Boots &amp; Dog Gear Affiliate Orders (~£2.80 avg)</span>
                <strong style={{ color: '#f4d28e' }}>
                  {affiliateSalesPerMonth} orders = £{affiliateRevenue}/mo
                </strong>
              </div>
              <input
                type="range"
                min={0}
                max={200}
                value={affiliateSalesPerMonth}
                onChange={(e) => setAffiliateSalesPerMonth(Number(e.target.value))}
                style={{ accentColor: '#c4923a' }}
              />
            </label>

            <label style={{ display: 'grid', gap: 4, fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Digital Field Packs sold / month (£6.99 avg)</span>
                <strong style={{ color: '#f4d28e' }}>
                  {packSalesPerMonth} packs = £{packRevenue}/mo
                </strong>
              </div>
              <input
                type="range"
                min={0}
                max={200}
                value={packSalesPerMonth}
                onChange={(e) => setPackSalesPerMonth(Number(e.target.value))}
                style={{ accentColor: '#c4923a' }}
              />
            </label>

            <label style={{ display: 'grid', gap: 4, fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Local UK Pub / B&amp;B Sponsors (£75/mo avg)</span>
                <strong style={{ color: '#f4d28e' }}>
                  {pubSponsors} partners = £{sponsorRevenue}/mo
                </strong>
              </div>
              <input
                type="range"
                min={0}
                max={18}
                value={pubSponsors}
                onChange={(e) => setPubSponsors(Number(e.target.value))}
                style={{ accentColor: '#c4923a' }}
              />
            </label>
          </div>

          <div
            style={{
              marginTop: 16,
              paddingTop: 14,
              borderTop: '1px solid rgba(250,245,234,0.18)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            <div>
              <div style={{ fontSize: '0.76rem', opacity: 0.78 }}>ESTIMATED GROSS REVENUE</div>
              <div className="font-serif" style={{ fontSize: '2rem', color: '#f4d28e', fontWeight: 700 }}>
                £{monthlyTotal.toLocaleString()}/mo{' '}
                <span style={{ fontSize: '1rem', fontWeight: 400 }}>
                  (£{annualTotal.toLocaleString()}/yr)
                </span>
              </div>
            </div>
            <div style={{ fontSize: '0.78rem', maxWidth: 270, opacity: 0.9 }}>
              {annualTotal <= 1000 ? (
                <span>
                  ✅ Under the UK <strong>£1,000 HMRC Trading Allowance</strong> — no Self
                  Assessment needed while gross trading income stays ≤ £1,000/tax year!
                </span>
              ) : (
                <span>
                  📋 Above £1,000/yr gross: Register for free UK <strong>HMRC Self Assessment</strong>{' '}
                  by 5 October after the tax year ends (you can still claim the £1,000 allowance or
                  expenses).
                </span>
              )}
            </div>
          </div>
        </div>

        {/* 100% Free Hosting & UK Legal Checklist */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 14,
            marginTop: 18,
          }}
        >
          <div style={{ padding: 16, borderRadius: 16, background: 'var(--bg-parchment)' }}>
            <h4 style={{ fontSize: '1.05rem', color: 'var(--bg-forest)', display: 'flex', gap: 6, alignItems: 'center' }}>
              <CheckCircle2 size={16} color="#17332a" /> Zero Returns &amp; £0 Hosting
            </h4>
            <ul style={{ paddingLeft: 18, margin: '10px 0 0', fontSize: '0.84rem', display: 'grid', gap: 6 }}>
              <li><strong>Zero returns:</strong> Retailers (Amazon UK, Cotswold Outdoor, Sykes) handle all delivery, sizing &amp; refunds.</li>
              <li><strong>1-Line Tagging:</strong> Set <code>VITE_AMAZON_UK_TAG</code> &amp; <code>VITE_AWIN_PUBLISHER_ID</code> in Vercel Env Vars (see <code>.env.example</code>).</li>
              <li><strong>Hosting:</strong> Cloudflare Pages / Netlify Free Tier (£0/mo).</li>
            </ul>
          </div>

          <div style={{ padding: 16, borderRadius: 16, background: 'var(--bg-parchment)' }}>
            <h4 style={{ fontSize: '1.05rem', color: 'var(--bg-forest)', display: 'flex', gap: 6, alignItems: 'center' }}>
              <Scale size={16} color="#b84a2e" /> Stay 100% Legal in the UK
            </h4>
            <ul style={{ paddingLeft: 18, margin: '10px 0 0', fontSize: '0.84rem', display: 'grid', gap: 6 }}>
              <li><strong>HMRC:</strong> £1,000 gross Trading Allowance; register Self Assessment once exceeded.</li>
              <li><strong>ASA CAP Code:</strong> Every gear &amp; cottage link is already badged <code>#Ad</code> upfront.</li>
              <li><strong>UK GDPR:</strong> Newsletter opt-in starts unticked with 1-click unsubscribe.</li>
            </ul>
          </div>
        </div>

        <p style={{ margin: '16px 0 0', fontSize: '0.8rem', color: 'var(--ink-subtle)' }}>
          Step-by-step affiliate sign-up instructions are saved in{' '}
          <code>AFFILIATE_SETUP_GUIDE.md</code> and full launch tactics in{' '}
          <code>LAUNCH_AND_MONETIZATION_PLAYBOOK.md</code>. (General information only—not formal tax
          or legal advice.)
        </p>
      </div>
    </div>
  );
}
