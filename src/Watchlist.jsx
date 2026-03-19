function ScoreCircle({ score }) {
  if (!score) return null;
  const color = score >= 7 ? "#3B6D11" : score >= 5 ? "#BA7517" : "#A32D2D";
  const bg = score >= 7 ? "#EAF3DE" : score >= 5 ? "#FAEEDA" : "#FCEBEB";
  return (
    <div className="score-circle-sm" style={{ background: bg, color }}>
      {score.toFixed(1)}
    </div>
  );
}

export default function Watchlist({ items, onRemove, onCompare }) {
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">☆</div>
        <h3>Watchlist vide</h3>
        <p>Analyse un actif et clique sur "Watchlist +" pour le sauvegarder ici.</p>
      </div>
    );
  }

  return (
    <div className="watchlist">
      <div className="watchlist-header">
        <h2>Watchlist</h2>
        <span className="count-pill">{items.length} actif{items.length > 1 ? "s" : ""}</span>
      </div>
      <div className="watchlist-grid">
        {items.map((item, i) => (
          <div className="watch-card" key={i}>
            <div className="watch-top">
              <div>
                <div className="watch-name">{item.name}</div>
                <span className="ticker-pill small">{item.ticker}</span>
                <span className="type-pill">{item.type === "etf" ? "ETF" : "Action"}</span>
              </div>
              <ScoreCircle score={item.score_global} />
            </div>
            <p className="watch-synthese">{item.synthese?.slice(0, 140)}…</p>
            <div className="watch-actions">
              <button className="btn-secondary small" onClick={() => onCompare(item)}>Comparer</button>
              <button className="btn-ghost small" onClick={() => onRemove(item.ticker, item.type)}>Retirer</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
