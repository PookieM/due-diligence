import { useState } from "react";
import Analyzer from "./Analyzer";
import Watchlist from "./Watchlist";
import Compare from "./Compare";

export default function App() {
  const [tab, setTab] = useState("analyze");
  const [watchlist, setWatchlist] = useState([]);
  const [compareItems, setCompareItems] = useState([]);

  const addToWatchlist = (item) => {
    setWatchlist((prev) => {
      const exists = prev.find((w) => w.ticker === item.ticker && w.type === item.type);
      if (exists) return prev;
      return [...prev, item];
    });
  };

  const removeFromWatchlist = (ticker, type) => {
    setWatchlist((prev) => prev.filter((w) => !(w.ticker === ticker && w.type === type)));
  };

  const addToCompare = (item) => {
    setCompareItems((prev) => {
      if (prev.length >= 2) return [prev[1], item];
      if (prev.find((w) => w.ticker === item.ticker)) return prev;
      return [...prev, item];
    });
    setTab("compare");
  };

  return (
    <div className="app">
      <header>
        <div className="header-inner">
          <div>
            <h1>Due Diligence</h1>
            <p className="subtitle">Analyse éthique &amp; financière d'actifs</p>
          </div>
          <nav>
            <button className={tab === "analyze" ? "active" : ""} onClick={() => setTab("analyze")}>Analyser</button>
            <button className={tab === "watchlist" ? "active" : ""} onClick={() => setTab("watchlist")}>
              Watchlist {watchlist.length > 0 && <span className="badge-count">{watchlist.length}</span>}
            </button>
            <button className={tab === "compare" ? "active" : ""} onClick={() => setTab("compare")}>
              Comparer {compareItems.length > 0 && <span className="badge-count">{compareItems.length}</span>}
            </button>
          </nav>
        </div>
      </header>

      <main>
        {tab === "analyze" && (
          <Analyzer onSave={addToWatchlist} onCompare={addToCompare} />
        )}
        {tab === "watchlist" && (
          <Watchlist items={watchlist} onRemove={removeFromWatchlist} onCompare={addToCompare} onAnalyze={(item) => { setTab("analyze"); }} />
        )}
        {tab === "compare" && (
          <Compare items={compareItems} onClear={() => setCompareItems([])} />
        )}
      </main>
    </div>
  );
}
