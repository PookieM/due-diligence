const ETHICAL_KEYS = [
  { key: "fossiles", label: "Fossiles" },
  { key: "armement", label: "Armement" },
  { key: "elevage", label: "Élevage industriel" },
  { key: "palme", label: "Huile de palme" },
  { key: "lobbying", label: "Lobbying climatique" },
  { key: "scope3", label: "Scope 3" },
];

function Badge({ value }) {
  if (!value) return <span className="badge gray">—</span>;
  const v = value.toLowerCase();
  if (["aligné", "positif", "complet", "solide", "ok", "physique", "éligible", "oui", "faible", "n/a"].some(x => v.includes(x)))
    return <span className="badge green">{value}</span>;
  if (["partiel", "moyen", "élevé", "synthétique", "mixte"].some(x => v.includes(x)))
    return <span className="badge amber">{value}</span>;
  if (["non aligné", "problématique", "absent", "non", "fort", "négatif"].some(x => v.includes(x)))
    return <span className="badge red">{value}</span>;
  return <span className="badge gray">{value}</span>;
}

function ScoreBar({ score, label }) {
  const color = score >= 7 ? "#3B6D11" : score >= 5 ? "#BA7517" : "#A32D2D";
  const bg = score >= 7 ? "#EAF3DE" : score >= 5 ? "#FAEEDA" : "#FCEBEB";
  return (
    <div className="score-bar-wrap">
      <div className="score-bar-label">{label}</div>
      <div className="score-bar-track">
        <div className="score-bar-fill" style={{ width: `${score * 10}%`, background: color }} />
      </div>
      <div className="score-bar-value" style={{ color, background: bg }}>{score.toFixed(1)}</div>
    </div>
  );
}

export default function Compare({ items, onClear }) {
  if (items.length < 2) {
    return (
      <div className="empty-state">
        <div className="empty-icon">⇄</div>
        <h3>Comparaison</h3>
        <p>Analyse deux actifs et clique sur "Comparer" pour les voir côte à côte.</p>
        {items.length === 1 && <p className="hint">1 actif chargé : <strong>{items[0].name}</strong>. Analyse un deuxième actif.</p>}
      </div>
    );
  }

  const [a, b] = items;

  return (
    <div className="compare">
      <div className="compare-header">
        <h2>Comparaison</h2>
        <button className="btn-ghost small" onClick={onClear}>Effacer</button>
      </div>

      <div className="compare-names">
        <div className="compare-name-col">
          <div className="compare-asset-name">{a.name}</div>
          <span className="ticker-pill">{a.ticker}</span>
        </div>
        <div className="compare-vs">vs</div>
        <div className="compare-name-col right">
          <div className="compare-asset-name">{b.name}</div>
          <span className="ticker-pill">{b.ticker}</span>
        </div>
      </div>

      <div className="compare-scores-section">
        <h3 className="section-title">Scores globaux</h3>
        <div className="compare-scores-grid">
          <div>
            <ScoreBar score={a.score_ethique} label="Éthique" />
            <ScoreBar score={a.score_financier} label="Financier" />
            <ScoreBar score={a.score_global} label="Global" />
          </div>
          <div>
            <ScoreBar score={b.score_ethique} label="Éthique" />
            <ScoreBar score={b.score_financier} label="Financier" />
            <ScoreBar score={b.score_global} label="Global" />
          </div>
        </div>
      </div>

      <div className="compare-table-section">
        <h3 className="section-title">Critères éthiques</h3>
        <table className="compare-table">
          <thead>
            <tr>
              <th>Critère</th>
              <th>{a.ticker}</th>
              <th>{b.ticker}</th>
            </tr>
          </thead>
          <tbody>
            {ETHICAL_KEYS.map(({ key, label }) => (
              <tr key={key}>
                <td className="crit-col">{label}</td>
                <td><Badge value={a.ethical?.[key]?.status} /></td>
                <td><Badge value={b.ethical?.[key]?.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="compare-syntheses">
        <div className="synthese-block half">
          <div className="synthese-label">{a.name}</div>
          <p>{a.synthese}</p>
        </div>
        <div className="synthese-block half">
          <div className="synthese-label">{b.name}</div>
          <p>{b.synthese}</p>
        </div>
      </div>
    </div>
  );
}
