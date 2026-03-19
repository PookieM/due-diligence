import { useState } from "react";

const ETHICAL_CRITERIA = [
  { key: "fossiles", label: "Fossiles", desc: "Exposition aux énergies fossiles" },
  { key: "armement", label: "Armement", desc: "Contrats défense / armes" },
  { key: "elevage", label: "Élevage industriel", desc: "Élevage intensif / abattoirs" },
  { key: "palme", label: "Huile de palme", desc: "Production ou transformation" },
  { key: "lobbying", label: "Lobbying climatique", desc: "Activité politique anti-climat" },
  { key: "scope3", label: "Scope 3 reporté", desc: "Transparence carbone complète" },
];

const FINANCIAL_CRITERIA_ETF = [
  { key: "ter", label: "TER (frais annuels)", desc: "Total Expense Ratio" },
  { key: "encours", label: "Encours", desc: "Taille du fonds" },
  { key: "pea", label: "Éligibilité PEA", desc: "Enveloppe fiscale française" },
  { key: "replication", label: "Réplication", desc: "Physique vs synthétique" },
  { key: "rendement", label: "Rendement 5 ans", desc: "Performance historique" },
];

const FINANCIAL_CRITERIA_STOCK = [
  { key: "pe", label: "P/E ratio", desc: "Valorisation relative" },
  { key: "fcf", label: "Free cash flow", desc: "Génération de trésorerie" },
  { key: "dette", label: "Dette nette / EBITDA", desc: "Levier financier" },
  { key: "revenus", label: "Croissance revenus", desc: "Tendance sur 5 ans" },
  { key: "pea_eligible", label: "Éligibilité PEA", desc: "Enveloppe fiscale française" },
];

function ScoreBadge({ value }) {
  if (!value) return <span className="badge gray">—</span>;
  const v = value.toLowerCase();
  if (v === "aligné" || ["positif", "complet", "solide", "ok", "physique", "éligible", "oui", "faible", "n/a", "croissance", "excellente", "excellent"].some(x => v.includes(x)))
    return <span className="badge green">{value}</span>;
  if (["partiel", "moyen", "élevé", "synthétique", "mixte", "limité"].some(x => v.includes(x)))
    return <span className="badge amber">{value}</span>;
  if (["non aligné", "problématique", "absent", "négatif"].some(x => v.includes(x)) || v === "non")
    return <span className="badge red">{value}</span>;
  return <span className="badge gray">{value}</span>;
}

function ScoreCircle({ score }) {
  if (!score) return null;
  const color = score >= 7 ? "#3B6D11" : score >= 5 ? "#BA7517" : "#A32D2D";
  const bg = score >= 7 ? "#EAF3DE" : score >= 5 ? "#FAEEDA" : "#FCEBEB";
  return (
    <div className="score-circle" style={{ background: bg, color }}>
      <span className="score-num">{score.toFixed(1)}</span>
      <span className="score-label">/ 10</span>
    </div>
  );
}

export default function Analyzer({ onSave, onCompare }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("action");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [saved, setSaved] = useState(false);

  const analyze = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);
    setSaved(false);

    const isETF = type === "etf";
    const financialCriteria = isETF ? FINANCIAL_CRITERIA_ETF : FINANCIAL_CRITERIA_STOCK;

    const prompt = `Tu es un expert en investissement éthique et en analyse financière, spécialisé dans le marché français et européen.

Analyse cet actif : "${query}" (type: ${isETF ? "ETF / fonds indiciel" : "action individuelle"})

Réponds UNIQUEMENT en JSON valide, sans backticks, sans commentaires, exactement dans ce format :

{
  "name": "Nom complet officiel",
  "ticker": "TICKER",
  "type": "${type}",
  "score_ethique": 7.2,
  "score_financier": 6.8,
  "score_global": 7.0,
  "ethical": {
    "fossiles": { "status": "Aligné|Partiel|Non aligné|N/A", "detail": "explication courte" },
    "armement": { "status": "Aligné|Partiel|Non aligné|N/A", "detail": "explication courte" },
    "elevage": { "status": "Aligné|Partiel|Non aligné|N/A", "detail": "explication courte" },
    "palme": { "status": "Aligné|Partiel|Non aligné|N/A", "detail": "explication courte" },
    "lobbying": { "status": "Positif|Neutre|Négatif|N/A", "detail": "explication courte" },
    "scope3": { "status": "Complet|Partiel|Absent|N/A", "detail": "explication courte" }
  },
  "financial": {
${isETF ? `    "ter": { "status": "string", "detail": "ex: 0.18% — faible" },
    "encours": { "status": "string", "detail": "montant et évaluation" },
    "pea": { "status": "Éligible|Non éligible", "detail": "explication" },
    "replication": { "status": "Physique|Synthétique|Mixte", "detail": "explication" },
    "rendement": { "status": "string", "detail": "rendement 5 ans annualisé estimé" }` : `    "pe": { "status": "string", "detail": "valeur et interprétation" },
    "fcf": { "status": "Solide|Moyen|Faible", "detail": "tendance" },
    "dette": { "status": "OK|Élevé|Critique", "detail": "ratio x EBITDA" },
    "revenus": { "status": "string", "detail": "croissance annualisée 5 ans" },
    "pea_eligible": { "status": "Éligible|Non éligible", "detail": "explication" }`}
  },
  "synthese": "Paragraphe de 4-6 phrases. Analyse directe : alignement éthique réel, solidité financière, risques principaux, verdict pour un investisseur éthique français avec horizon 20 ans.",
  "risques": ["risque 1 concis", "risque 2 concis", "risque 3 concis"],
  "alternatives": [
    {
      "name": "Nom de l'alternative",
      "ticker": "TICKER",
      "raison": "En 1-2 phrases : pourquoi cette alternative est plus vertueuse et comparable financièrement",
      "score_ethique_estime": 7.5
    },
    {
      "name": "Deuxième alternative",
      "ticker": "TICKER2",
      "raison": "Explication courte",
      "score_ethique_estime": 8.0
    },
    {
      "name": "Troisième alternative",
      "ticker": "TICKER3",
      "raison": "Explication courte",
      "score_ethique_estime": 7.2
    }
  ],
  "sources": [
    { "label": "Sustainalytics", "url": "https://www.sustainalytics.com/esg-ratings" },
    { "label": "InfluenceMap", "url": "https://influencemap.org" },
    { "label": "Macrotrends", "url": "https://www.macrotrends.net" },
    { "label": "justETF", "url": "https://www.justetf.com" },
    { "label": "Rapport annuel", "url": "https://www.google.com/search?q=${encodeURIComponent(query)}+rapport+annuel+investor+relations" }
  ]
}

Les alternatives doivent être dans le même univers (action→action, ETF→ETF), accessibles depuis un PEA ou CTO français, et genuinement plus alignées sur : pas de fossiles, pas d'armement, pas d'élevage industriel, pas de lobbying négatif. Sois précis, factuel, signale les estimations.`;

    try {
      const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 2000,
          messages: [{ role: "user", content: prompt }],
        }),
      });

      const data = await response.json();
      const text = data.content?.map(b => b.text || "").join("") || "";
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setResult(parsed);
    } catch (e) {
      setError("Erreur lors de l'analyse. Vérifie que le nom est correct et réessaie.");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = () => {
    if (result) {
      onSave(result);
      setSaved(true);
    }
  };

  const financialCriteria = type === "etf" ? FINANCIAL_CRITERIA_ETF : FINANCIAL_CRITERIA_STOCK;

  return (
    <div className="analyzer">
      <div className="search-card">
        <div className="search-row">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && analyze()}
            placeholder="Ex: Schneider Electric, LVMH, Amundi MSCI Europe SRI PAB..."
          />
          <div className="seg">
            <button className={type === "action" ? "active" : ""} onClick={() => setType("action")}>Action</button>
            <button className={type === "etf" ? "active" : ""} onClick={() => setType("etf")}>ETF</button>
          </div>
          <button className="btn-analyze" onClick={analyze} disabled={loading || !query.trim()}>
            {loading ? <span className="spinner" /> : "Analyser →"}
          </button>
        </div>
        <p className="search-hint">Nom complet, ticker boursier, ou nom de fonds — en français ou anglais</p>
      </div>

      {loading && (
        <div className="loading-state">
          <div className="loading-dots"><span /><span /><span /></div>
          <p>Analyse en cours…</p>
        </div>
      )}

      {error && <div className="error-msg">{error}</div>}

      {result && (
        <div className="result">
          <div className="result-header">
            <div>
              <h2>{result.name}</h2>
              <span className="ticker-pill">{result.ticker}</span>
            </div>
            <div className="scores-row">
              <div className="score-block">
                <div className="score-label-sm">Éthique</div>
                <ScoreCircle score={result.score_ethique} />
              </div>
              <div className="score-block">
                <div className="score-label-sm">Financier</div>
                <ScoreCircle score={result.score_financier} />
              </div>
              <div className="score-block">
                <div className="score-label-sm">Global</div>
                <ScoreCircle score={result.score_global} />
              </div>
            </div>
          </div>

          <div className="two-col">
            <section>
              <h3 className="section-title">Filtrage éthique</h3>
              {ETHICAL_CRITERIA.map((c) => {
                const d = result.ethical?.[c.key];
                return (
                  <div className="criterion" key={c.key}>
                    <div className="crit-left">
                      <div className="crit-name">{c.label}</div>
                      {d?.detail && <div className="crit-detail">{d.detail}</div>}
                    </div>
                    <ScoreBadge value={d?.status} />
                  </div>
                );
              })}
            </section>

            <section>
              <h3 className="section-title">Analyse financière</h3>
              {financialCriteria.map((c) => {
                const d = result.financial?.[c.key];
                return (
                  <div className="criterion" key={c.key}>
                    <div className="crit-left">
                      <div className="crit-name">{c.label}</div>
                      {d?.detail && <div className="crit-detail">{d.detail}</div>}
                    </div>
                    <ScoreBadge value={d?.status} />
                  </div>
                );
              })}
            </section>
          </div>

          <div className="synthese-block">
            <div className="synthese-label">Synthèse IA</div>
            <p>{result.synthese}</p>
          </div>

          {result.risques?.length > 0 && (
            <div className="risques-block">
              <div className="synthese-label">Risques principaux</div>
              <ul>
                {result.risques.map((r, i) => <li key={i}>{r}</li>)}
              </ul>
            </div>
          )}

          {result.alternatives?.length > 0 && (
            <div className="alternatives-block">
              <div className="synthese-label">Alternatives recommandées</div>
              <div className="alt-grid">
                {result.alternatives.map((alt, i) => (
                  <div className="alt-card" key={i}>
                    <div className="alt-top">
                      <div>
                        <div className="alt-name">{alt.name}</div>
                        <span className="ticker-pill small">{alt.ticker}</span>
                      </div>
                      <div className="alt-score" style={{
                        background: alt.score_ethique_estime >= 7 ? "#EAF3DE" : alt.score_ethique_estime >= 5 ? "#FAEEDA" : "#FCEBEB",
                        color: alt.score_ethique_estime >= 7 ? "#3B6D11" : alt.score_ethique_estime >= 5 ? "#BA7517" : "#A32D2D"
                      }}>
                        {alt.score_ethique_estime?.toFixed(1)} éthique
                      </div>
                    </div>
                    <p className="alt-raison">{alt.raison}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bottom-row">
            <div className="sources-row">
              {result.sources?.map((s, i) => (
                <a key={i} href={s.url} target="_blank" rel="noopener noreferrer" className="source-link">{s.label} →</a>
              ))}
            </div>
            <div className="action-btns">
              <button className="btn-secondary" onClick={() => onCompare(result)}>Comparer</button>
              <button className="btn-primary" onClick={handleSave} disabled={saved}>
                {saved ? "Sauvegardé ✓" : "Watchlist +"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
