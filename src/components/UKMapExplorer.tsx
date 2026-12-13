import { useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Compass,
  Dog,
  ExternalLink,
  Flame,
  Footprints,
  Home,
  MapPin,
  Search,
  Sparkles,
  Train,
  Utensils,
} from 'lucide-react';
import { getCountyStayLinks } from '../config/monetization';
import {
  UK_COUNTIES,
  VIBE_META,
  type UKCounty,
  type UKNation,
  type VibeTag,
} from '../data/counties';
import type { StampStatus } from '../hooks/usePassport';

interface UKMapExplorerProps {
  selectedCountyId: string;
  onSelectCounty: (id: string) => void;
  getStampStatus: (countyId: string) => StampStatus;
  onSetStamp: (countyId: string, status: StampStatus) => void;
  onPlanCountyInOracle: (countyId: string) => void;
  onNotify: (msg: string) => void;
}

const NATIONS: ('All' | UKNation)[] = ['All', 'England', 'Wales', 'Scotland', 'Northern Ireland'];

export function UKMapExplorer({
  selectedCountyId,
  onSelectCounty,
  getStampStatus,
  onSetStamp,
  onPlanCountyInOracle,
  onNotify,
}: UKMapExplorerProps) {
  const [nationFilter, setNationFilter] = useState<'All' | UKNation>('All');
  const [vibeFilter, setVibeFilter] = useState<'all' | VibeTag>('all');
  const [freeOnly, setFreeOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredCountyId, setHoveredCountyId] = useState<string | null>(null);

  const filteredCounties = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return UK_COUNTIES.filter((county) => {
      if (nationFilter !== 'All' && county.nation !== nationFilter) return false;
      if (vibeFilter !== 'all' && !county.vibes.includes(vibeFilter)) return false;
      if (freeOnly && !county.gems.some((g) => g.costType === 'Free')) return false;
      if (!q) return true;
      const blob = [
        county.name,
        county.regionLabel,
        county.nation,
        county.tagline,
        county.featuredPub.name,
        ...county.gems.map((g) => `${g.name} ${g.area} ${g.summary}`),
      ]
        .join(' ')
        .toLowerCase();
      return blob.includes(q);
    });
  }, [nationFilter, vibeFilter, freeOnly, searchQuery]);

  const activeCounty: UKCounty = useMemo(() => {
    return (
      filteredCounties.find((c) => c.id === selectedCountyId) ??
      UK_COUNTIES.find((c) => c.id === selectedCountyId) ??
      filteredCounties[0] ??
      UK_COUNTIES[0]
    );
  }, [filteredCounties, selectedCountyId]);

  const activeStatus = getStampStatus(activeCounty.id);

  const handleToggleStamp = (target: StampStatus) => {
    const next = activeStatus === target ? 'none' : target;
    onSetStamp(activeCounty.id, next);
    if (next === 'visited') {
      onNotify(`Wax seal stamped! ${activeCounty.name} (${activeCounty.stampCode}) added to your Passport.`);
    } else if (next === 'bucket') {
      onNotify(`${activeCounty.name} saved to your Weekend Bucket List.`);
    } else {
      onNotify(`Removed ${activeCounty.name} stamp.`);
    }
  };

  return (
    <section className="section" id="uk-explorer">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">
              <MapPin size={13} /> Interactive Four-Nation Atlas
            </span>
            <h2>Explore 18 UK Counties &amp; 54 Secret Gems</h2>
            <p className="section-desc">
              Click any brass pin on the vintage chart to open a county’s hidden gems, muddy-boots
              walks, dog-friendly fireside pubs, and free-first days out.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', minWidth: 240 }}>
              <Search
                size={15}
                style={{
                  position: 'absolute',
                  left: 13,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--ink-subtle)',
                }}
              />
              <input
                type="search"
                className="input-field"
                style={{ paddingLeft: 38, borderRadius: 999 }}
                placeholder="Search county, pub, cove..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search UK counties and gems"
              />
            </div>
            <button
              className={`chip ${freeOnly ? 'active' : ''}`}
              onClick={() => setFreeOnly((prev) => !prev)}
            >
              🪙 Free-First Only
            </button>
          </div>
        </div>

        {/* Nation & Vibe Filter Chips */}
        <div className="filter-strip">
          {NATIONS.map((n) => (
            <button
              key={n}
              className={`chip ${nationFilter === n ? 'active' : ''}`}
              onClick={() => setNationFilter(n)}
            >
              {n}
            </button>
          ))}
          <span style={{ width: 1, background: 'var(--border-ink)', margin: '4px 4px' }} />
          <button
            className={`chip ${vibeFilter === 'all' ? 'active' : ''}`}
            onClick={() => setVibeFilter('all')}
          >
            All Vibes
          </button>
          {(Object.keys(VIBE_META) as VibeTag[]).map((vibe) => (
            <button
              key={vibe}
              className={`chip ${vibeFilter === vibe ? 'active' : ''}`}
              onClick={() => setVibeFilter(vibeFilter === vibe ? 'all' : vibe)}
            >
              <span>{VIBE_META[vibe].emoji}</span>
              <span>{VIBE_META[vibe].label}</span>
            </button>
          ))}
        </div>

        <div className="explorer-grid">
          {/* Left: Vintage Interactive Cartographic UK SVG Map */}
          <div className="map-panel">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 12,
              }}
            >
              <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                ORDNANCE FOLIO · {filteredCounties.length} COUNTIES SHOWN
              </span>
              <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--accent-hearth)' }}>
                CLICK A PIN
              </span>
            </div>

            <div className="map-svg-wrap">
              <svg
                viewBox="0 0 500 540"
                role="img"
                aria-label="Interactive UK County Map"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              >
                <defs>
                  <pattern id="seaGrid" width="32" height="32" patternUnits="userSpaceOnUse">
                    <path
                      d="M 32 0 L 0 0 0 32"
                      fill="none"
                      stroke="rgba(23,51,42,0.08)"
                      strokeWidth="0.7"
                    />
                  </pattern>
                  <filter id="landShadow" x="-10%" y="-10%" width="120%" height="120%">
                    <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#17332a" floodOpacity="0.18" />
                  </filter>
                </defs>

                {/* Vintage Sea Chart Grid */}
                <rect width="500" height="540" fill="url(#seaGrid)" />

                {/* Decorative Latitude/Longitude Arcs */}
                <circle cx="260" cy="310" r="190" fill="none" stroke="rgba(23,51,42,0.08)" strokeDasharray="4 6" />
                <circle cx="260" cy="310" r="120" fill="none" stroke="rgba(23,51,42,0.07)" strokeDasharray="2 5" />

                {/* Sea Labels */}
                <text x="58" y="340" fill="rgba(23,51,42,0.34)" fontSize="10" fontFamily="JetBrains Mono" letterSpacing="3">
                  CELTIC SEA
                </text>
                <text x="366" y="246" fill="rgba(23,51,42,0.34)" fontSize="10" fontFamily="JetBrains Mono" letterSpacing="3">
                  NORTH SEA
                </text>
                <text x="278" y="514" fill="rgba(23,51,42,0.34)" fontSize="10" fontFamily="JetBrains Mono" letterSpacing="3">
                  ENGLISH CHANNEL
                </text>

                {/* Stylized Cartographic UK Landmass: Scotland, England & Wales */}
                <g filter="url(#landShadow)">
                  {/* Scotland */}
                  <path
                    d="M 218 46 L 260 36 L 296 52 L 314 78 L 296 108 L 324 128 L 310 162 L 326 184 L 288 198 L 254 198 L 222 184 L 194 176 L 182 146 L 200 116 L 184 94 L 196 64 Z"
                    fill="#dce5d4"
                    stroke="#17332a"
                    strokeWidth="1.6"
                  />
                  {/* England */}
                  <path
                    d="M 254 198 L 288 198 L 326 184 L 348 228 L 368 278 L 376 312 L 424 328 L 438 364 L 418 400 L 428 424 L 382 444 L 312 456 L 246 462 L 192 486 L 146 492 L 154 466 L 200 434 L 236 410 L 244 374 L 240 318 L 244 268 L 232 232 Z"
                    fill="#e6e8d5"
                    stroke="#17332a"
                    strokeWidth="1.6"
                  />
                  {/* Wales */}
                  <path
                    d="M 240 302 L 192 298 L 172 326 L 190 356 L 148 378 L 152 406 L 196 412 L 236 402 L 244 366 Z"
                    fill="#d7e3d0"
                    stroke="#17332a"
                    strokeWidth="1.6"
                  />
                  {/* Northern Ireland */}
                  <path
                    d="M 102 184 L 144 182 L 166 208 L 158 238 L 122 246 L 94 224 Z"
                    fill="#dce5d4"
                    stroke="#17332a"
                    strokeWidth="1.6"
                  />
                </g>

                {/* Vintage Compass Rose */}
                <g transform="translate(74, 92)" opacity="0.72">
                  <circle cx="0" cy="0" r="24" fill="rgba(255,253,248,0.65)" stroke="#17332a" strokeWidth="1" />
                  <polygon points="0,-20 5,0 0,5 -5,0" fill="#b84a2e" />
                  <polygon points="0,20 5,0 0,-5 -5,0" fill="#17332a" />
                  <polygon points="-20,0 0,-4 4,0 0,4" fill="#17332a" />
                  <polygon points="20,0 0,-4 -4,0 0,4" fill="#17332a" />
                  <text x="-4" y="-27" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono" fill="#17332a">
                    N
                  </text>
                </g>

                {/* Interactive County Pins */}
                {UK_COUNTIES.map((county) => {
                  const isVisible = filteredCounties.some((c) => c.id === county.id);
                  const isSelected = activeCounty.id === county.id;
                  const isHovered = hoveredCountyId === county.id;
                  const status = getStampStatus(county.id);

                  return (
                    <g
                      key={county.id}
                      className="map-pin"
                      opacity={isVisible ? 1 : 0.22}
                      onClick={() => onSelectCounty(county.id)}
                      onMouseEnter={() => setHoveredCountyId(county.id)}
                      onMouseLeave={() => setHoveredCountyId(null)}
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${county.name}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectCounty(county.id);
                        }
                      }}
                    >
                      {isSelected && (
                        <circle
                          cx={county.mapPos.x}
                          cy={county.mapPos.y}
                          r="16"
                          fill="rgba(184,74,46,0.22)"
                          stroke="#b84a2e"
                          strokeWidth="1.5"
                        />
                      )}
                      <circle
                        className="pin-core"
                        cx={county.mapPos.x}
                        cy={county.mapPos.y}
                        r={isSelected ? 8.5 : 6.5}
                        fill={
                          isSelected
                            ? '#b84a2e'
                            : status === 'visited'
                              ? '#c4923a'
                              : '#17332a'
                        }
                        stroke="#fffdf8"
                        strokeWidth="2"
                      />
                      {(isSelected || isHovered) && (
                        <g transform={`translate(${county.mapPos.x}, ${county.mapPos.y - 16})`}>
                          <rect
                            x="-64"
                            y="-20"
                            width="128"
                            height="21"
                            rx="10"
                            fill="#10251e"
                            stroke="#c4923a"
                            strokeWidth="1"
                          />
                          <text
                            x="0"
                            y="-6"
                            textAnchor="middle"
                            fontSize="9.5"
                            fontWeight="600"
                            fontFamily="Plus Jakarta Sans"
                            fill="#faf5ea"
                          >
                            {county.name.split(' & ')[0]}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Quick County Selector Pills below map */}
            <div style={{ marginTop: 14, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {filteredCounties.map((c) => {
                const st = getStampStatus(c.id);
                return (
                  <button
                    key={c.id}
                    onClick={() => onSelectCounty(c.id)}
                    style={{
                      padding: '5px 10px',
                      borderRadius: 999,
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      border:
                        activeCounty.id === c.id
                          ? '1px solid var(--accent-hearth)'
                          : '1px solid var(--border-ink)',
                      background:
                        activeCounty.id === c.id ? 'var(--accent-hearth)' : 'rgba(255,253,248,0.85)',
                      color: activeCounty.id === c.id ? '#fffaf3' : 'var(--ink-primary)',
                    }}
                  >
                    {st === 'visited' ? '✓ ' : st === 'bucket' ? '★ ' : ''}
                    {c.name.split(' & ')[0]}
                  </button>
                );
              })}
              {filteredCounties.length === 0 && (
                <p style={{ fontSize: '0.85rem', color: 'var(--ink-muted)', margin: '6px 0' }}>
                  No counties matched those filters—try clearing a filter chip!
                </p>
              )}
            </div>
          </div>

          {/* Right: Deep-Dive County Field Dossier */}
          <article className="card card-pad">
            <div className="dossier-header">
              <div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                  <span className="pill" style={{ background: 'var(--bg-parchment)' }}>
                    {activeCounty.nation} · {activeCounty.regionLabel}
                  </span>
                  <span className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--ink-subtle)' }}>
                    {activeCounty.stampCode} · {activeCounty.coordsLabel}
                  </span>
                </div>
                <h3 style={{ fontSize: '2.05rem', color: 'var(--bg-forest)', marginTop: 10 }}>
                  {activeCounty.name}
                </h3>
                <p style={{ margin: '8px 0 0', color: 'var(--ink-muted)', maxWidth: 620 }}>
                  {activeCounty.tagline}
                </p>
              </div>

              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button
                  className={`btn btn-sm ${activeStatus === 'bucket' ? 'btn-hearth' : 'btn-outline'}`}
                  onClick={() => handleToggleStamp('bucket')}
                >
                  <Bookmark size={14} />
                  <span>{activeStatus === 'bucket' ? 'On Bucket List' : 'Bucket List'}</span>
                </button>
                <button
                  className={`btn btn-sm ${activeStatus === 'visited' ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => handleToggleStamp('visited')}
                >
                  <CheckCircle2 size={14} />
                  <span>{activeStatus === 'visited' ? 'Stamped!' : 'Stamp Visited'}</span>
                </button>
              </div>
            </div>

            {/* County Quick Facts Strip */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
                gap: 12,
                marginTop: 18,
              }}
            >
              <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-parchment)' }}>
                <div className="oracle-label" style={{ marginBottom: 4 }}>
                  <Train size={12} style={{ verticalAlign: '-2px' }} /> Rail Gateway
                </div>
                <div style={{ fontSize: '0.86rem', fontWeight: 600 }}>{activeCounty.trainHub}</div>
              </div>
              <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-parchment)' }}>
                <div className="oracle-label" style={{ marginBottom: 4 }}>
                  <Utensils size={12} style={{ verticalAlign: '-2px' }} /> County Classic
                </div>
                <div style={{ fontSize: '0.86rem', fontWeight: 600 }}>{activeCounty.signatureDish}</div>
              </div>
              <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-parchment)' }}>
                <div className="oracle-label" style={{ marginBottom: 4 }}>
                  <Sparkles size={12} style={{ verticalAlign: '-2px' }} /> Best Seasons
                </div>
                <div style={{ fontSize: '0.86rem', fontWeight: 600 }}>
                  {activeCounty.bestSeasons.join(' · ')}
                </div>
              </div>
            </div>

            {/* Secret Local Tip */}
            <div
              style={{
                marginTop: 16,
                padding: '13px 16px',
                borderRadius: 14,
                background: '#fdf5e6',
                border: '1px dashed var(--accent-brass)',
                fontSize: '0.9rem',
              }}
            >
              <strong style={{ color: '#7a4d09' }}>Local Secret: </strong>
              <span>{activeCounty.localSecret}</span>
            </div>

            {/* 3 Curated County Hidden Gems */}
            <div className="gem-list">
              {activeCounty.gems.map((gem) => (
                <div key={gem.id} className="gem-card">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: 10,
                      flexWrap: 'wrap',
                    }}
                  >
                    <div>
                      <div
                        className="font-mono"
                        style={{ fontSize: '0.72rem', color: 'var(--accent-hearth)', fontWeight: 600 }}
                      >
                        {gem.area.toUpperCase()}
                      </div>
                      <h4 style={{ fontSize: '1.22rem', color: 'var(--bg-forest)', marginTop: 3 }}>
                        {gem.name}
                      </h4>
                    </div>
                    <span className={`pill ${gem.costType === 'Free' ? 'pill-free' : ''}`}>
                      {gem.costType}
                    </span>
                  </div>

                  <p style={{ margin: '8px 0 12px', fontSize: '0.92rem', color: 'var(--ink-primary)' }}>
                    {gem.summary}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
                    <span className="pill">
                      <Footprints size={12} /> {gem.walkDistance}
                    </span>
                    <span className="pill">🥾 {gem.mudRating}</span>
                    <span className="pill">
                      <Dog size={12} /> {gem.dogRating}
                    </span>
                    {gem.trainFriendly && <span className="pill pill-free">🚆 Train-Friendly</span>}
                  </div>

                  <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', display: 'grid', gap: 4 }}>
                    <div>
                      <strong>Insider Tip:</strong> {gem.insiderTip}
                    </div>
                    <div>
                      <strong>County Lore:</strong> <em>{gem.folkloreOrFact}</em>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Featured Fireside Pub Pitstop */}
            <div className="pub-callout">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 12,
                  flexWrap: 'wrap',
                }}
              >
                <span className="eyebrow" style={{ color: '#f1c774' }}>
                  <Flame size={14} /> Paired Fireside Pub Pitstop
                </span>
                {activeCounty.featuredPub.openFire && (
                  <span
                    className="pill"
                    style={{
                      background: 'rgba(241,199,116,0.18)',
                      color: '#f8dca2',
                      borderColor: 'rgba(241,199,116,0.4)',
                    }}
                  >
                    🔥 Real Log Fire
                  </span>
                )}
              </div>

              <h4 style={{ fontSize: '1.35rem', color: '#fffaf0', marginTop: 8 }}>
                {activeCounty.featuredPub.name}{' '}
                <span style={{ fontSize: '0.95rem', fontWeight: 400, opacity: 0.78 }}>
                  — {activeCounty.featuredPub.village}
                </span>
              </h4>
              <p style={{ margin: '8px 0', fontSize: '0.92rem', opacity: 0.9 }}>
                {activeCounty.featuredPub.vibe}
              </p>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: 10,
                  marginTop: 12,
                  fontSize: '0.84rem',
                }}
              >
                <div style={{ background: 'rgba(255,255,255,0.08)', padding: 10, borderRadius: 10 }}>
                  <strong style={{ color: '#f1c774' }}>🐾 Dog Perks:</strong>{' '}
                  {activeCounty.featuredPub.dogPerks}
                </div>
                <div style={{ background: 'rgba(255,255,255,0.08)', padding: 10, borderRadius: 10 }}>
                  <strong style={{ color: '#f1c774' }}>🍽️ Must Order:</strong>{' '}
                  {activeCounty.featuredPub.mustOrder}
                </div>
              </div>

              <div style={{ marginTop: 16 }}>
                <button
                  className="btn btn-hearth btn-sm"
                  onClick={() => onPlanCountyInOracle(activeCounty.id)}
                >
                  <Compass size={15} />
                  <span>Build a Full Hour-by-Hour Day Plan for {activeCounty.name}</span>
                </button>
              </div>
            </div>

            {/* High-Value County Holiday Stays Affiliate Box (#Ad) */}
            <div
              style={{
                marginTop: 18,
                padding: 18,
                borderRadius: 18,
                background: '#fbf6ea',
                border: '1px solid rgba(196, 146, 58, 0.4)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 10,
                  flexWrap: 'wrap',
                  marginBottom: 12,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Home size={16} color="#17332a" />
                  <strong style={{ color: 'var(--bg-forest)', fontSize: '0.98rem' }}>
                    Make a Weekend of It: Stay in {activeCounty.name.split(' & ')[0]}
                  </strong>
                </div>
                <span className="pill pill-ad">#Ad · Affiliate Links</span>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                  gap: 12,
                }}
              >
                {getCountyStayLinks(activeCounty.name).map((stay) => (
                  <a
                    key={stay.id}
                    href={stay.url}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: 8,
                      padding: 14,
                      borderRadius: 14,
                      background: '#fffdf8',
                      border: '1px solid var(--border-ink)',
                      textDecoration: 'none',
                    }}
                  >
                    <div>
                      <div className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--ink-subtle)' }}>
                        {stay.partner.toUpperCase()} · #AD
                      </div>
                      <div style={{ fontWeight: 700, color: 'var(--bg-forest)', marginTop: 3, fontSize: '0.92rem' }}>
                        {stay.title}
                      </div>
                      <p style={{ margin: '4px 0 0', fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                        {stay.subtitle}
                      </p>
                    </div>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        color: 'var(--accent-hearth)',
                      }}
                    >
                      <span>Browse Stays (#Ad)</span>
                      <ExternalLink size={12} />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
