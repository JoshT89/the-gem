import { useMemo, useState } from 'react';
import {
  BookmarkPlus,
  Check,
  Compass,
  Copy,
  Printer,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { UK_COUNTIES } from '../data/counties';
import {
  formatItineraryForShare,
  generateWeekendItinerary,
  type BudgetType,
  type GroupType,
  type PaceType,
  type WeatherVibe,
} from '../utils/oracleEngine';
import type { StampStatus } from '../hooks/usePassport';

interface WeekendOracleProps {
  initialCountyId?: string;
  onStampBucket: (countyId: string, status: StampStatus) => void;
  onNotify: (msg: string) => void;
}

export function WeekendOracle({
  initialCountyId = 'surprise',
  onStampBucket,
  onNotify,
}: WeekendOracleProps) {
  const [countyId, setCountyId] = useState<string>(initialCountyId);
  const [group, setGroup] = useState<GroupType>('dog');
  const [budget, setBudget] = useState<BudgetType>('pint');
  const [weather, setWeather] = useState<WeatherVibe>('crisp-fire');
  const [pace, setPace] = useState<PaceType>('hike');
  const [seed, setSeed] = useState<number>(42);
  const [isSpinning, setIsSpinning] = useState(false);
  const [copied, setCopied] = useState(false);

  const itinerary = useMemo(
    () =>
      generateWeekendItinerary({
        countyId,
        group,
        budget,
        weather,
        pace,
        seed,
      }),
    [countyId, group, budget, weather, pace, seed]
  );

  const handleSpin = () => {
    setIsSpinning(true);
    setSeed((prev) => prev + 1);
    setTimeout(() => setIsSpinning(false), 650);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formatItineraryForShare(itinerary));
      setCopied(true);
      onNotify('Copied full Weekend Field Card — ready to paste into WhatsApp or group chat!');
      setTimeout(() => setCopied(false), 2200);
    } catch {
      onNotify('Tip: Use Print / Save PDF to keep your Field Card offline.');
    }
  };

  return (
    <section className="section">
      <div className="container">
        <div className="section-head no-print">
          <div>
            <span className="eyebrow">
              <Sparkles size={13} /> Spin the Compass
            </span>
            <h2>The UK Weekend Oracle</h2>
            <p className="section-desc">
              Can’t decide where to escape this Saturday? Set your budget, who’s coming (including
              muddy dogs), and the British weather mood — we’ll craft a ready-to-go hour-by-hour
              Field Card.
            </p>
          </div>
          <button className="btn btn-hearth" onClick={handleSpin}>
            <RefreshCw size={16} className={isSpinning ? 'spinning' : ''} />
            <span>Spin for a Fresh Weekend</span>
          </button>
        </div>

        <div className="oracle-grid">
          {/* Controls Column */}
          <div className="card card-pad oracle-controls-col no-print">
            <div className="oracle-control-group">
              <label className="oracle-label" htmlFor="oracle-county-select">
                1. Destination County
              </label>
              <select
                id="oracle-county-select"
                className="input-field"
                value={countyId}
                onChange={(e) => setCountyId(e.target.value)}
              >
                <option value="surprise">🎲 Surprise Me Anywhere in the UK!</option>
                {UK_COUNTIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.nation})
                  </option>
                ))}
              </select>
            </div>

            <div className="oracle-control-group">
              <span className="oracle-label">2. Who’s Coming?</span>
              <div className="option-grid">
                {(
                  [
                    ['dog', '🐾 Dog & Muddy Boots'],
                    ['couple', '🥂 Couple’s Escape'],
                    ['solo', '📖 Solo Analogue Reset'],
                    ['family', '🎒 Family & Kids'],
                    ['friends', '🚗 Friends Roadtrip'],
                  ] as [GroupType, string][]
                ).map(([val, label]) => (
                  <button
                    key={val}
                    className={`option-btn ${group === val ? 'selected' : ''}`}
                    onClick={() => setGroup(val)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="oracle-control-group">
              <span className="oracle-label">3. Weekend Budget</span>
              <div className="option-grid">
                {(
                  [
                    ['free', '🪙 Free-First (£0–£6)'],
                    ['pint', '🍺 Pub & Pint (£18–£35)'],
                    ['splurge', '✨ Cosy Splurge (£55+)'],
                  ] as [BudgetType, string][]
                ).map(([val, label]) => (
                  <button
                    key={val}
                    className={`option-btn ${budget === val ? 'selected' : ''}`}
                    onClick={() => setBudget(val)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="oracle-control-group">
              <span className="oracle-label">4. Weather &amp; Season Vibe</span>
              <div className="option-grid">
                {(
                  [
                    ['crisp-fire', '🔥 Crisp & Fireside'],
                    ['sunny-coast', '🌊 Sunny Coastal'],
                    ['rainy-cosy', '🌧️ Rainy-Day Cosy'],
                    ['golden-stars', '✨ Dusk & Dark Skies'],
                  ] as [WeatherVibe, string][]
                ).map(([val, label]) => (
                  <button
                    key={val}
                    className={`option-btn ${weather === val ? 'selected' : ''}`}
                    onClick={() => setWeather(val)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="oracle-control-group" style={{ marginBottom: 0 }}>
              <span className="oracle-label">5. Preferred Pace</span>
              <div className="option-grid">
                {(
                  [
                    ['gentle', '🌿 Gentle Stroll'],
                    ['hike', '🥾 Proper Hike'],
                    ['craft', '🏺 Culture & Craft'],
                    ['foodie', '🥧 Foodie Trail'],
                  ] as [PaceType, string][]
                ).map(([val, label]) => (
                  <button
                    key={val}
                    className={`option-btn ${pace === val ? 'selected' : ''}`}
                    onClick={() => setPace(val)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Generated Printable Vintage Field Card */}
          <div className="field-card">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: 16,
                flexWrap: 'wrap',
                paddingBottom: 16,
                borderBottom: '2px dashed var(--border-strong)',
              }}
            >
              <div>
                <div className="eyebrow">
                  <Compass size={14} className={isSpinning ? 'spinning' : ''} />
                  Official Weekend Field Card · {itinerary.county.stampCode}
                </div>
                <h3 style={{ fontSize: '1.85rem', color: 'var(--bg-forest)', marginTop: 6 }}>
                  {itinerary.headline}
                </h3>
                <p style={{ margin: '6px 0 0', color: 'var(--ink-muted)', fontSize: '0.94rem' }}>
                  {itinerary.moodSummary}
                </p>
              </div>
              <div
                style={{
                  textAlign: 'right',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  color: 'var(--ink-muted)',
                }}
              >
                <div>{itinerary.county.nation.toUpperCase()}</div>
                <div>{itinerary.county.coordsLabel}</div>
                <div style={{ color: 'var(--accent-hearth)', fontWeight: 700, marginTop: 4 }}>
                  {itinerary.estimatedSpend}
                </div>
              </div>
            </div>

            {/* Hour-by-Hour Timeline */}
            <div className="timeline">
              {itinerary.stops.map((stop) => (
                <div key={stop.time} className="timeline-item">
                  <div>
                    <div className="timeline-time">{stop.time}</div>
                    <div
                      className="font-mono"
                      style={{ fontSize: '0.64rem', color: 'var(--ink-subtle)', marginTop: 2 }}
                    >
                      {stop.shortLabel}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-sea)' }}>
                      {stop.phase}
                    </div>
                    <h4 style={{ fontSize: '1.12rem', color: 'var(--bg-forest)', marginTop: 2 }}>
                      {stop.title}
                    </h4>
                    <p style={{ margin: '6px 0', fontSize: '0.9rem', color: 'var(--ink-primary)' }}>
                      {stop.detail}
                    </p>
                    <div
                      style={{
                        fontSize: '0.82rem',
                        color: 'var(--ink-muted)',
                        paddingLeft: 10,
                        borderLeft: '2px solid var(--accent-brass)',
                      }}
                    >
                      <strong>Field Note:</strong> {stop.tip}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Packing Checklist */}
            <div
              style={{
                padding: 16,
                borderRadius: 14,
                background: '#f4efe2',
                border: '1px solid var(--border-ink)',
                marginBottom: 20,
              }}
            >
              <div className="oracle-label" style={{ marginBottom: 8 }}>
                🎒 Muddy-Boots Packing List
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {itinerary.packingList.map((item) => (
                  <span key={item} className="pill">
                    ✓ {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Bar */}
            <div className="no-print" style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => {
                  onStampBucket(itinerary.county.id, 'bucket');
                  onNotify(`${itinerary.county.name} stamped onto your Passport Bucket List!`);
                }}
              >
                <BookmarkPlus size={15} />
                <span>Save County to Bucket List</span>
              </button>
              <button className="btn btn-outline btn-sm" onClick={handleCopy}>
                {copied ? <Check size={15} /> : <Copy size={15} />}
                <span>{copied ? 'Copied for WhatsApp!' : 'Copy Plan for Group Chat'}</span>
              </button>
              <button className="btn btn-outline btn-sm" onClick={() => window.print()}>
                <Printer size={15} />
                <span>Print / Save Vintage Field Card PDF</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
