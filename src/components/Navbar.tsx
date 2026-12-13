import { BookOpen, Compass, Map, PoundSterling, Stamp, Store } from 'lucide-react';

export type ActiveTab = 'explore' | 'oracle' | 'passport' | 'vault' | 'pubs';

interface NavbarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  visitedCount: number;
  totalCounties: number;
  onOpenPlaybook: () => void;
}

export function Navbar({
  activeTab,
  onSelectTab,
  visitedCount,
  totalCounties,
  onOpenPlaybook,
}: NavbarProps) {
  const navItems: { id: ActiveTab; label: string; icon: typeof Map; badge?: string }[] = [
    { id: 'explore', label: 'UK Map', icon: Map },
    { id: 'oracle', label: 'Weekend Oracle', icon: Compass },
    {
      id: 'passport',
      label: 'Passport',
      icon: Stamp,
      badge: `${visitedCount}/${totalCounties}`,
    },
    { id: 'vault', label: 'Field Packs', icon: BookOpen },
    { id: 'pubs', label: 'For Local Pubs', icon: Store },
  ];

  return (
    <header className="masthead no-print">
      <div className="container masthead-inner">
        <button className="brand-lockup" onClick={() => onSelectTab('explore')} aria-label="Shire & Hearth Home">
          <div className="brand-seal">
            <Compass size={21} strokeWidth={2.2} />
          </div>
          <div>
            <div className="brand-name">Shire &amp; Hearth</div>
            <div className="brand-sub">UK County Field Guide</div>
          </div>
        </button>

        <nav className="nav-tabs" aria-label="Primary navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`nav-tab ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => onSelectTab(item.id)}
              >
                <Icon size={15} />
                <span>{item.label}</span>
                {item.badge && <span className="stamp-counter-pill">{item.badge}</span>}
              </button>
            );
          })}
        </nav>

        <button
          className="btn btn-outline btn-sm"
          onClick={onOpenPlaybook}
          title="Open the Owner Side-Hustle Revenue Calculator & UK Legal Launch Kit"
        >
          <PoundSterling size={14} />
          <span>Owner Playbook</span>
        </button>
      </div>
    </header>
  );
}
