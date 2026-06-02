import { useMemo, useState } from 'react';
import { phases, type Phase } from './devopsData';

function PhaseCard({
  phase,
  active,
  onSelect,
}: {
  phase: Phase;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <button className={`card ${active ? 'active' : ''}`} onClick={onSelect}>
      <div className="card-header">
        <span className="badge">{phase.id.toUpperCase()}</span>
        <h2>{phase.title}</h2>
      </div>
      <p>{phase.description}</p>
      <ul>
        {phase.practices.map((practice) => (
          <li key={practice}>{practice}</li>
        ))}
      </ul>
    </button>
  );
}

function App() {
  const [selectedId, setSelectedId] = useState(phases[0].id);
  const activePhase = useMemo(
    () => phases.find((phase) => phase.id === selectedId) ?? phases[0],
    [selectedId],
  );

  return (
    <div className="app-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">DevOps Lifecycle Training</p>
          <h1>Build, test, deploy, and learn with a React project</h1>
          <p className="hero-copy">
            Explore each DevOps phase, compare responsible practices, and track a simple checklist
            for hands-on learning.
          </p>
        </div>
      </header>

      <main>
        <section className="phase-grid">
          {phases.map((phase) => (
            <PhaseCard
              key={phase.id}
              phase={phase}
              active={phase.id === selectedId}
              onSelect={() => setSelectedId(phase.id)}
            />
          ))}
        </section>

        <section className="details">
          <h2>{activePhase.title}</h2>
          <p>{activePhase.description}</p>
          <div className="card detail-card">
            <h3>Primary focus</h3>
            <p>{activePhase.focus}</p>
            <h3>Checklist</h3>
            <ol>
              {activePhase.checklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <footer>
        <p>
          Use <strong>npm run dev</strong> to start locally, <strong>npm test</strong> to validate,
          and <strong>npm run build</strong> to package.
        </p>
      </footer>
    </div>
  );
}

export default App;
