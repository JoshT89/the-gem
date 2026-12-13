import { useState } from 'react';
import { BookOpen, Compass, Map, Sparkles, Stamp } from 'lucide-react';
import { CountyPassport } from './components/CountyPassport';
import { LegalFooter } from './components/LegalFooter';
import {
  FieldPacksView,
  LocalPubPartnersView,
  NewsletterBanner,
} from './components/MonetizationHub';
import { Navbar, type ActiveTab } from './components/Navbar';
import { OwnerPlaybookModal } from './components/OwnerPlaybookModal';
import { UKMapExplorer } from './components/UKMapExplorer';
import { WeekendOracle } from './components/WeekendOracle';
import { UK_COUNTIES } from './data/counties';
import { usePassport } from './hooks/usePassport';

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('explore');
  const [selectedCountyId, setSelectedCountyId] = useState<string>('yorkshire');
  const [oracleCountyId, setOracleCountyId] = useState<string>('surprise');
  const [playbookOpen, setPlaybookOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const passport = usePassport();

  const notify = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((curr) => (curr === msg ? null : curr));
    }, 3400);
  };

  const handlePlanCountyInOracle = (countyId: string) => {
    setOracleCountyId(countyId);
    setActiveTab('oracle');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        visitedCount={passport.visitedCount}
        totalCounties={UK_COUNTIES.length}
        onOpenPlaybook={() => setPlaybookOpen(true)}
      />

      <main>
        {/* Editorial Hero on Explore Tab */}
        {activeTab === 'explore' && (
          <section className="hero-wrap no-print">
            <div className="container">
              <div className="hero-card">
                <div className="hero-content">
                  <span className="eyebrow" style={{ color: '#f1c774' }}>
                    <Sparkles size={13} /> Britain Beyond the Tourist Traps
                  </span>
                  <h1>
                    Secret UK Counties, <em>Muddy-Boots Walks</em> &amp; Fireside Pubs.
                  </h1>
                  <p className="hero-lead">
                    Escape the crowded honeypots. Explore 18 hand-picked counties across England,
                    Wales, Scotland &amp; Northern Ireland—with free-first outings, dog-friendly
                    hearths, an instant Weekend Oracle, and your own collectable wax-seal Passport.
                  </p>
                  <div className="hero-actions">
                    <button
                      className="btn btn-hearth"
                      onClick={() => {
                        setOracleCountyId('surprise');
                        handleSelectTab('oracle');
                      }}
                    >
                      <Compass size={17} />
                      <span>Spin the Weekend Oracle</span>
                    </button>
                    <a href="#uk-explorer" className="btn btn-outline">
                      <Map size={17} />
                      <span>Explore the UK Map</span>
                    </a>
                    <button
                      className="btn btn-outline"
                      onClick={() => handleSelectTab('passport')}
                    >
                      <Stamp size={17} />
                      <span>Open My Passport</span>
                    </button>
                  </div>

                  <div className="hero-metrics">
                    <div>
                      <div className="metric-val">18 Counties</div>
                      <div className="metric-label">All 4 UK Nations</div>
                    </div>
                    <div>
                      <div className="metric-val">54 Gems</div>
                      <div className="metric-label">Real &amp; Free-First</div>
                    </div>
                    <div>
                      <div className="metric-val">18 Pubs</div>
                      <div className="metric-label">Dog &amp; Fire Verified</div>
                    </div>
                    <div>
                      <div className="metric-val" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <BookOpen size={18} /> £0
                      </div>
                      <div className="metric-label">Free Atlas &amp; Oracle</div>
                    </div>
                  </div>
                </div>

                <div className="hero-art">
                  <img
                    src="/images/hero-countryside.jpg"
                    alt="Illustrated British countryside with rolling misty hills, packhorse bridge, cosy country pub, hikers and dog"
                  />
                  <div className="hero-stamp-badge">
                    <div>FIELD FOLIO · EDITION 2026</div>
                    <div style={{ color: 'var(--accent-hearth)', fontWeight: 700 }}>
                      FREE-FIRST · DOG-FRIENDLY · SLOW TRAVEL
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'explore' && (
          <UKMapExplorer
            selectedCountyId={selectedCountyId}
            onSelectCounty={setSelectedCountyId}
            getStampStatus={passport.getStatus}
            onSetStamp={passport.setStamp}
            onPlanCountyInOracle={handlePlanCountyInOracle}
            onNotify={notify}
          />
        )}

        {activeTab === 'oracle' && (
          <WeekendOracle
            key={oracleCountyId}
            initialCountyId={oracleCountyId}
            onStampBucket={passport.setStamp}
            onNotify={notify}
          />
        )}

        {activeTab === 'passport' && (
          <CountyPassport
            passport={passport.state}
            visitedCount={passport.visitedCount}
            bucketCount={passport.bucketCount}
            rank={passport.rank}
            onCycleStamp={passport.cycleStamp}
            onSetNote={passport.setNote}
            onSetExplorerName={passport.setExplorerName}
            onNotify={notify}
          />
        )}

        {activeTab === 'vault' && (
          <FieldPacksView
            onNotify={notify}
            onOpenPlaybook={() => setPlaybookOpen(true)}
          />
        )}

        {activeTab === 'pubs' && <LocalPubPartnersView onNotify={notify} />}

        {/* Weekly Free Newsletter Capture on all tabs */}
        <NewsletterBanner onNotify={notify} />
      </main>

      <LegalFooter onOpenPlaybook={() => setPlaybookOpen(true)} />

      {playbookOpen && <OwnerPlaybookModal onClose={() => setPlaybookOpen(false)} />}

      {toastMsg && (
        <div className="toast no-print" role="status" aria-live="polite">
          <Sparkles size={16} color="#f1c774" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
}

export default App;
