import { useState } from 'react';
import { Award, Check, Copy, Edit3, Stamp } from 'lucide-react';
import { UK_COUNTIES, type UKNation } from '../data/counties';
import type { ExplorerRank, PassportState, StampStatus } from '../hooks/usePassport';

interface CountyPassportProps {
  passport: PassportState;
  visitedCount: number;
  bucketCount: number;
  rank: ExplorerRank;
  onCycleStamp: (countyId: string) => StampStatus;
  onSetNote: (countyId: string, note: string) => void;
  onSetExplorerName: (name: string) => void;
  onNotify: (msg: string) => void;
}

const NATIONS: UKNation[] = ['England', 'Wales', 'Scotland', 'Northern Ireland'];

export function CountyPassport({
  passport,
  visitedCount,
  bucketCount,
  rank,
  onCycleStamp,
  onSetNote,
  onSetExplorerName,
  onNotify,
}: CountyPassportProps) {
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [copiedCard, setCopiedCard] = useState(false);

  const handleSharePassport = async () => {
    const visitedNames = UK_COUNTIES.filter((c) => passport.stamps[c.id] === 'visited').map(
      (c) => `${c.name} (${c.stampCode})`
    );
    const summary = [
      `🛂 SHIRE & HEARTH — UK COUNTY PASSPORT`,
      `Explorer: ${passport.explorerName}`,
      `Rank: ${rank.badge} ${rank.title}`,
      `Stamped Counties: ${visitedCount}/${UK_COUNTIES.length} | Bucket List: ${bucketCount}`,
      visitedNames.length > 0 ? `Visited: ${visitedNames.join(', ')}` : 'Ready for my first county stamp!',
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopiedCard(true);
      onNotify('Copied your UK Passport Badge Summary — share it anywhere!');
      setTimeout(() => setCopiedCard(false), 2200);
    } catch {
      onNotify('Passport summary ready!');
    }
  };

  return (
    <section className="section">
      <div className="container">
        {/* Passport Cover Header Card */}
        <div
          className="card card-pad"
          style={{
            background: 'var(--bg-forest)',
            color: '#faf5ea',
            border: '2px solid var(--accent-brass)',
            marginBottom: 26,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: 20,
              flexWrap: 'wrap',
            }}
          >
            <div>
              <span className="eyebrow" style={{ color: '#f1c774' }}>
                <Stamp size={14} /> Official UK Field Passport · Saved Locally
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 10, flexWrap: 'wrap' }}>
                <h2 style={{ color: '#fffaf0', fontSize: '2rem' }}>{passport.explorerName}</h2>
                <input
                  type="text"
                  value={passport.explorerName}
                  onChange={(e) => onSetExplorerName(e.target.value)}
                  aria-label="Edit explorer name"
                  style={{
                    background: 'rgba(255,255,255,0.1)',
                    border: '1px solid rgba(241,199,116,0.35)',
                    borderRadius: 999,
                    padding: '5px 12px',
                    color: '#fffaf0',
                    fontSize: '0.8rem',
                    width: 170,
                  }}
                  placeholder="Your explorer name"
                />
              </div>
              <p style={{ margin: '8px 0 0', opacity: 0.85, fontSize: '0.95rem' }}>
                Current Rank:{' '}
                <strong style={{ color: '#f4d28e' }}>
                  {rank.badge} {rank.title}
                </strong>
                {rank.nextAt
                  ? ` — stamp ${rank.nextAt - visitedCount} more ${rank.nextAt - visitedCount === 1 ? 'county' : 'counties'} to level up!`
                  : ' — You have conquered every Shire in the guide!'}
              </p>
            </div>

            <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
              <div
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  padding: '12px 18px',
                  borderRadius: 16,
                  textAlign: 'center',
                }}
              >
                <div className="metric-val">
                  {visitedCount}/{UK_COUNTIES.length}
                </div>
                <div className="metric-label">Stamped</div>
              </div>
              <div
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  padding: '12px 18px',
                  borderRadius: 16,
                  textAlign: 'center',
                }}
              >
                <div className="metric-val">{bucketCount}</div>
                <div className="metric-label">Bucket List</div>
              </div>
              <button className="btn btn-hearth btn-sm" onClick={handleSharePassport}>
                {copiedCard ? <Check size={15} /> : <Copy size={15} />}
                <span>{copiedCard ? 'Copied!' : 'Share My Passport'}</span>
              </button>
            </div>
          </div>

          {/* 4-Nation Progress Bars */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: 14,
              marginTop: 22,
              paddingTop: 18,
              borderTop: '1px solid rgba(250,245,234,0.16)',
            }}
          >
            {NATIONS.map((nation) => {
              const all = UK_COUNTIES.filter((c) => c.nation === nation);
              const done = all.filter((c) => passport.stamps[c.id] === 'visited').length;
              const pct = Math.round((done / all.length) * 100);
              return (
                <div key={nation}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.78rem',
                      fontFamily: 'var(--font-mono)',
                      marginBottom: 6,
                    }}
                  >
                    <span>{nation}</span>
                    <span style={{ color: '#f4d28e' }}>
                      {done}/{all.length}
                    </span>
                  </div>
                  <div
                    style={{
                      height: 7,
                      borderRadius: 999,
                      background: 'rgba(255,255,255,0.14)',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        width: `${pct}%`,
                        background: 'var(--accent-brass)',
                        borderRadius: 999,
                        transition: 'width 0.3s ease',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 16,
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          <p style={{ margin: 0, color: 'var(--ink-muted)', fontSize: '0.92rem' }}>
            <Award size={15} style={{ verticalAlign: '-2px', color: 'var(--accent-hearth)' }} /> Click
            any wax seal to cycle: <strong>Unvisited → Bucket List (★) → Stamped Visited (✓)</strong>.
          </p>
        </div>

        {/* Interactive Wax-Seal Stamp Grid */}
        <div className="stamp-grid">
          {UK_COUNTIES.map((county) => {
            const status = passport.stamps[county.id] ?? 'none';
            const note = passport.notes[county.id] ?? '';
            const isEditing = editingNoteId === county.id;

            return (
              <div key={county.id} className={`stamp-card ${status}`}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                  <div>
                    <div
                      className="font-mono"
                      style={{ fontSize: '0.68rem', color: 'var(--ink-subtle)' }}
                    >
                      {county.nation.toUpperCase()}
                    </div>
                    <h4 style={{ fontSize: '1.1rem', color: 'var(--bg-forest)', marginTop: 3 }}>
                      {county.name}
                    </h4>
                    <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginTop: 4 }}>
                      {status === 'visited'
                        ? 'Stamped & Conquered'
                        : status === 'bucket'
                          ? 'Saved on Bucket List'
                          : 'Awaiting your footsteps'}
                    </div>
                  </div>

                  <button
                    className={`wax-seal ${status}`}
                    onClick={() => {
                      const next = onCycleStamp(county.id);
                      if (next === 'visited') {
                        onNotify(`Wax seal stamped for ${county.name}!`);
                      } else if (next === 'bucket') {
                        onNotify(`Added ${county.name} to your Bucket List.`);
                      }
                    }}
                    title="Click to cycle stamp status"
                    aria-label={`Cycle stamp for ${county.name}`}
                  >
                    <span>{status === 'visited' ? '✓ SEAL' : status === 'bucket' ? '★ SOON' : 'STAMP'}</span>
                    <span style={{ fontSize: '0.62rem', opacity: 0.9 }}>{county.stampCode}</span>
                  </button>
                </div>

                {/* Personal Memory Log */}
                <div style={{ borderTop: '1px dashed var(--border-ink)', paddingTop: 10 }}>
                  {isEditing ? (
                    <div style={{ display: 'grid', gap: 6 }}>
                      <textarea
                        rows={2}
                        className="input-field"
                        style={{ fontSize: '0.8rem', padding: 8 }}
                        value={note}
                        onChange={(e) => onSetNote(county.id, e.target.value)}
                        placeholder="Best pub pint, muddy walk memory..."
                      />
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => setEditingNoteId(null)}
                      >
                        Save Field Note
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setEditingNoteId(county.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        padding: 0,
                        textAlign: 'left',
                        fontSize: '0.8rem',
                        color: note ? 'var(--ink-primary)' : 'var(--ink-subtle)',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 6,
                        width: '100%',
                      }}
                    >
                      <Edit3 size={12} style={{ marginTop: 3, flexShrink: 0 }} />
                      <span>{note || 'Add a personal memory or pub note...'}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
