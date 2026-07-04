import { useMemo, useState } from 'react';

const navItems = ['Proof', 'Console', 'Route', 'Sprint'];

const proofPoints = [
  ['10 days', 'readiness sprint'],
  ['6 artifacts', 'board packet output'],
  ['0 paid APIs', 'local prototype'],
  ['1 owner map', 'policy to product'],
];

const bentoItems = [
  {
    title: 'Exposure first',
    body: 'Inventory AI use cases, shadow workflows, vendor data paths, and model touchpoints before strategy language hardens.',
    image: '/assets/risk-ledger.jpg',
  },
  {
    title: 'Governance that operators can run',
    body: 'Translate legal, security, product, and finance concerns into named decisions, review gates, and owner handoffs.',
    image: '/assets/operator-briefing.jpg',
  },
  {
    title: 'Executive altitude',
    body: 'A concise board narrative with confidence levels, investment choices, and the few controls that actually change risk.',
    image: '/assets/boardroom-map.jpg',
  },
];

const routes = [
  ['01', 'Map', 'Use cases, data paths, vendors, and operating constraints.'],
  ['02', 'Score', 'Readiness heat, governance gaps, risk posture, and velocity blockers.'],
  ['03', 'Decide', 'Named policy calls, investment sequence, and accountable owners.'],
  ['04', 'Package', 'Board-ready sprint packet, route map, and 30 day operating cadence.'],
];

function App() {
  const [consoleMode, setConsoleMode] = useState('loading');

  const consoleCopy = useMemo(
    () => ({
      loading: {
        label: 'Loading',
        title: 'Ingesting evidence',
        detail: 'Signal Foundry is reconciling policies, vendor lists, and product interviews into a readiness queue.',
      },
      empty: {
        label: 'Empty',
        title: 'No unowned decisions',
        detail: 'Every flagged AI workflow has an accountable owner, review date, and governance route.',
      },
      error: {
        label: 'Error',
        title: 'Access gap detected',
        detail: 'The vendor register is missing data retention terms. Assign Legal Ops before scoring can close.',
      },
    }),
    [],
  );

  const active = consoleCopy[consoleMode];

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Signal Foundry home">
          <span className="brand-mark" aria-hidden="true">SF</span>
          <span>Signal Foundry</span>
        </a>
        <nav className="nav-links" aria-label="Page sections">
          {navItems.map((item) => (
            <a href={`#${item.toLowerCase()}`} key={item}>
              {item}
            </a>
          ))}
        </nav>
        <a className="nav-cta" href="#sprint">
          Start sprint
        </a>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-copy reveal">
            <h1 id="hero-title">Make AI readiness board-safe in ten working days</h1>
            <p>
              Signal Foundry helps executive teams map exposure, operating model, and governance decisions before pilots turn into policy debt.
            </p>
            <div className="hero-actions" aria-label="Primary actions">
              <a className="button primary" href="#sprint">
                Start the sprint
              </a>
              <a className="button secondary" href="#console">
                See readiness console
              </a>
            </div>
          </div>
          <figure className="hero-media reveal delay-1">
            <img
              src="/assets/hero.jpg"
              alt="Executive strategy room with governance notes and architectural light"
            />
          </figure>
        </section>

        <section className="proof-strip" id="proof" aria-label="Signal Foundry proof points">
          {proofPoints.map(([value, label]) => (
            <div className="proof-item" key={value}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </section>

        <section className="bento-section section-shell" aria-labelledby="bento-title">
          <div className="section-kicker">What the sprint resolves</div>
          <div className="section-heading">
            <h2 id="bento-title">A sharper operating picture before the next AI committee meeting.</h2>
            <p>
              The sprint turns scattered ambition into an inspectable readiness model, with enough precision for executives and enough practicality for operators.
            </p>
          </div>
          <div className="bento-grid">
            {bentoItems.map((item, index) => (
              <article className={`bento-tile tile-${index + 1}`} key={item.title}>
                <img src={item.image} alt="" aria-hidden="true" />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="console-section section-shell" id="console" aria-labelledby="console-title">
          <div className="console-copy">
            <div className="section-kicker">Readiness console</div>
            <h2 id="console-title">Stateful governance work, not theater.</h2>
            <p>
              The sprint produces an operator-readable console model with live-state examples for evidence intake, decision coverage, and blocked inputs.
            </p>
          </div>
          <div className="console-panel" aria-label="Readiness console demonstration">
            <div className="console-topbar">
              <span>Signal Console</span>
              <span>Cycle 04</span>
            </div>
            <div className="mode-tabs" role="tablist" aria-label="Console states">
              {Object.keys(consoleCopy).map((mode) => (
                <button
                  className={consoleMode === mode ? 'active' : ''}
                  key={mode}
                  type="button"
                  role="tab"
                  aria-selected={consoleMode === mode}
                  onClick={() => setConsoleMode(mode)}
                >
                  {consoleCopy[mode].label}
                </button>
              ))}
            </div>
            <div className={`state-card state-${consoleMode}`} role="status" aria-live="polite">
              <div className="state-orbit" aria-hidden="true">
                <span />
                <span />
              </div>
              <div>
                <p className="state-label">{active.label} state</p>
                <h3>{active.title}</h3>
                <p>{active.detail}</p>
              </div>
            </div>
            <div className="console-grid" aria-label="Readiness indicators">
              <div>
                <span>Evidence</span>
                <strong>74%</strong>
              </div>
              <div>
                <span>Controls</span>
                <strong>18</strong>
              </div>
              <div>
                <span>Owners</span>
                <strong>12</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="route-section section-shell" id="route" aria-labelledby="route-title">
          <figure className="route-image">
            <img
              src="/assets/governance-route.jpg"
              alt="Abstract planning table with route lines and executive documents"
            />
          </figure>
          <div className="route-copy">
            <div className="section-kicker">Route</div>
            <h2 id="route-title">A ten day path from uncertainty to accountable motion.</h2>
            <div className="route-list">
              {routes.map(([number, title, body]) => (
                <article key={number}>
                  <span>{number}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="final-cta" id="sprint" aria-labelledby="cta-title">
          <div>
            <p className="section-kicker">Sprint intake</p>
            <h2 id="cta-title">Bring one executive sponsor, two operators, and the messy truth.</h2>
          </div>
          <a className="button primary" href="mailto:hello@signalfoundry.example?subject=Signal%20Foundry%20sprint">
            Request a sprint brief
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <span>Signal Foundry</span>
        <span>AI readiness, governance, and executive operating design.</span>
      </footer>
    </>
  );
}

export default App;
