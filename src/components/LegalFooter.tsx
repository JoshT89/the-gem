import { useState } from 'react';
import { Compass, ShieldCheck, X } from 'lucide-react';
import { MONETIZATION_CONFIG } from '../config/monetization';

type LegalDoc = 'privacy' | 'affiliate' | 'terms' | null;

export function LegalFooter({ onOpenPlaybook }: { onOpenPlaybook: () => void }) {
  const [openDoc, setOpenDoc] = useState<LegalDoc>(null);

  return (
    <>
      <footer className="site-footer no-print">
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: 24,
              flexWrap: 'wrap',
            }}
          >
            <div style={{ maxWidth: 420 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Compass size={20} color="#f1c774" />
                <span className="font-serif" style={{ fontSize: '1.3rem', color: '#fffaf0', fontWeight: 700 }}>
                  {MONETIZATION_CONFIG.brandName}
                </span>
              </div>
              <p style={{ fontSize: '0.86rem', marginTop: 10, opacity: 0.82 }}>
                Celebrating Britain’s quietest hidden gems, muddy-boots dog walks, free-first days
                out, and independent country pubs across England, Wales, Scotland &amp; Northern
                Ireland.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.84rem' }}>
              <span className="font-mono" style={{ fontSize: '0.72rem', color: '#f1c774', letterSpacing: '0.1em' }}>
                UK COMPLIANCE &amp; TRANSPARENCY
              </span>
              <button
                onClick={() => setOpenDoc('privacy')}
                style={{ background: 'none', border: 'none', color: 'inherit', textAlign: 'left', padding: 0, textDecoration: 'underline' }}
              >
                Privacy Policy (UK GDPR &amp; Local Storage)
              </button>
              <button
                onClick={() => setOpenDoc('affiliate')}
                style={{ background: 'none', border: 'none', color: 'inherit', textAlign: 'left', padding: 0, textDecoration: 'underline' }}
              >
                Affiliate &amp; Sponsorship Disclosure (UK ASA CAP Code)
              </button>
              <button
                onClick={() => setOpenDoc('terms')}
                style={{ background: 'none', border: 'none', color: 'inherit', textAlign: 'left', padding: 0, textDecoration: 'underline' }}
              >
                Countryside Code &amp; Terms of Use
              </button>
              <button
                onClick={onOpenPlaybook}
                style={{ background: 'none', border: 'none', color: '#f1c774', textAlign: 'left', padding: 0, fontWeight: 600 }}
              >
                Owner Side-Hustle Playbook &amp; Calculator →
              </button>
            </div>
          </div>

          <div
            style={{
              marginTop: 28,
              paddingTop: 18,
              borderTop: '1px solid rgba(250,245,234,0.14)',
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 12,
              fontSize: '0.78rem',
              opacity: 0.72,
            }}
          >
            <span>© {new Date().getFullYear()} Shire &amp; Hearth. Respect the Countryside Code &amp; Leave No Trace.</span>
            <span>
              <ShieldCheck size={13} style={{ verticalAlign: '-2px' }} /> Zero tracking cookies ·
              Passport stored privately in your browser
            </span>
          </div>
        </div>
      </footer>

      {openDoc && (
        <div className="modal-backdrop" onClick={() => setOpenDoc(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 style={{ fontSize: '1.5rem', color: 'var(--bg-forest)' }}>
                {openDoc === 'privacy'
                  ? 'Privacy Policy (UK GDPR)'
                  : openDoc === 'affiliate'
                    ? 'Affiliate & Sponsored Content Disclosure (ASA)'
                    : 'Countryside Code & Terms of Use'}
              </h3>
              <button className="btn btn-outline btn-sm" onClick={() => setOpenDoc(null)}>
                <X size={16} />
              </button>
            </div>

            {openDoc === 'privacy' && (
              <div style={{ display: 'grid', gap: 10, fontSize: '0.9rem', color: 'var(--ink-muted)' }}>
                <p>
                  <strong>1. Local Passport Data:</strong> Your UK County Passport stamps and
                  personal notes are stored exclusively in your own browser’s{' '}
                  <code>localStorage</code>. We do not track you with third-party ad cookies.
                </p>
                <p>
                  <strong>2. Newsletter Consent:</strong> If you actively tick the opt-in box for
                  The Shire Post, we collect only your email address and optional favourite county
                  solely to send our weekly UK weekend guide. You can withdraw consent and
                  unsubscribe instantly via the link in every email or by emailing{' '}
                  <code>{MONETIZATION_CONFIG.contactEmail}</code>.
                </p>
                <p>
                  <strong>3. Your Rights:</strong> Under UK GDPR you have the right to access,
                  correct, export, or erase your personal data at any time.
                </p>
              </div>
            )}

            {openDoc === 'affiliate' && (
              <div style={{ display: 'grid', gap: 10, fontSize: '0.9rem', color: 'var(--ink-muted)' }}>
                <p>
                  In accordance with the UK <strong>Advertising Standards Authority (ASA)</strong>{' '}
                  and <strong>CAP Code</strong>, we believe in crystal-clear commercial
                  transparency:
                </p>
                <p>
                  • Every affiliate link (such as outdoor gear or OS Maps in <em>The Muddy-Boots Kit</em>)
                  is prominently labelled <strong>#Ad</strong> or <strong>Affiliate Link</strong>{' '}
                  before you click. If you make a purchase, we may earn a small commission at zero
                  extra cost to you.
                </p>
                <p>
                  • Paid local business listings (pubs, farm shops, cottages) are always clearly
                  badged as <strong>#Ad · Local Partner</strong>. Editorial hidden gems are never
                  sold for undisclosed payment.
                </p>
              </div>
            )}

            {openDoc === 'terms' && (
              <div style={{ display: 'grid', gap: 10, fontSize: '0.9rem', color: 'var(--ink-muted)' }}>
                <p>
                  <strong>Outdoor Safety:</strong> Walking times, tide windows, parking fees, and
                  pub opening hours can change seasonally. Always check live tide tables, Met Office
                  weather forecasts, and current pub hours before travelling, and carry proper
                  navigation equipment.
                </p>
                <p>
                  <strong>Countryside &amp; Access Codes:</strong> Always follow the Countryside
                  Code (England &amp; Wales), Scottish Outdoor Access Code, and Leave No Trace
                  principles—keep dogs under control around livestock and take all litter home.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
