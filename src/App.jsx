import { useState, useMemo, useRef } from "react"
import Lottie from "lottie-react"
import "./App.css"

const BENCHMARKS = {
  "E-commerce (tous)": { cpa: { low: 18, med: 45, high: 120 }, cvr: { low: 1.2, med: 2.8, high: 6.0 }, ctr: { med: 2.7 } },
  "E-commerce mode": { cpa: null, cvr: { low: 0.9, med: 1.8, high: 4.0 }, ctr: { med: 2.5 } },
  "E-commerce beauté": { cpa: null, cvr: { low: 1.2, med: 2.4, high: 5.5 }, ctr: { med: 2.5 } },
  "SaaS / Logiciel": { cpa: { low: 30, med: 90, high: 250 }, cvr: { low: 2.5, med: 4.5, high: 9.0 }, ctr: { med: 3.8 } },
  "Services B2B": { cpa: { low: 40, med: 120, high: 350 }, cvr: { low: 1.5, med: 3.2, high: 7.0 }, ctr: { med: 2.5 } },
  "Formation / Education": { cpa: { low: 20, med: 60, high: 180 }, cvr: { low: 1.0, med: 2.5, high: 6.0 }, ctr: { med: 3.0 } },
  "Immobilier": { cpa: { low: 50, med: 150, high: 400 }, cvr: { low: 1.0, med: 2.5, high: 5.0 }, ctr: { med: 2.8 } },
  "Santé / Bien-être": { cpa: null, cvr: { low: 1.5, med: 3.0, high: 6.5 }, ctr: { med: 2.9 } },
  "Retail généraliste": { cpa: { low: 15, med: 40, high: 100 }, cvr: { low: 1.0, med: 2.0, high: 4.5 }, ctr: { med: 2.7 } },
  "Finance / Assurance": { cpa: { low: 35, med: 100, high: 280 }, cvr: { low: 3.0, med: 5.5, high: 10.0 }, ctr: { med: 3.2 } },
}

const RESEAUX = ["Search", "Shopping", "Performance Max"]

function LottieButton({ href, children }) {
  const [animData, setAnimData] = useState(null)
  const lottieRef = useRef(null)

  const handleMouseEnter = () => {
    if (!animData) {
      fetch("/lottie-btn.json")
        .then(r => r.json())
        .then(data => {
          setAnimData(data)
          setTimeout(() => lottieRef.current?.play(), 50)
        })
        .catch(() => {})
    } else {
      lottieRef.current?.play()
    }
  }

  const handleMouseLeave = () => {
    lottieRef.current?.stop()
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="btn btn--primary lottie-btn"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {animData && (
        <Lottie
          lottieRef={lottieRef}
          animationData={animData}
          loop
          autoplay={false}
          style={{ width: 24, height: 24 }}
        />
      )}
      {children}
    </a>
  )
}

function MetricGauge({ label, unit, low, med, high, userValue, isLowerBetter = false }) {
  const rangeMin = low != null ? low * 0.8 : med * 0.5
  const rangeMax = high != null ? high * 1.1 : med * 2

  const toPercent = (val) => Math.max(0, Math.min(100, ((val - rangeMin) / (rangeMax - rangeMin)) * 100))

  const lowPct = low != null ? toPercent(low) : null
  const medPct = toPercent(med)
  const highPct = high != null ? toPercent(high) : null
  const userPct = userValue != null ? toPercent(userValue) : null

  let userLabel = null
  let userColor = null
  if (userValue != null) {
    if (isLowerBetter) {
      if (userValue <= med * 0.8) { userLabel = "Top performer"; userColor = "var(--color-green)" }
      else if (userValue <= med) { userLabel = "Dans la médiane"; userColor = "var(--color-green)" }
      else if (userValue <= high) { userLabel = "En dessous de la médiane"; userColor = "#f59e0b" }
      else { userLabel = "Sous la norme"; userColor = "#ef4444" }
    } else {
      if (userValue >= med * 1.2) { userLabel = "Top performer"; userColor = "var(--color-green)" }
      else if (userValue >= med) { userLabel = "Dans la médiane"; userColor = "var(--color-green)" }
      else if (userValue >= low) { userLabel = "En dessous de la médiane"; userColor = "#f59e0b" }
      else { userLabel = "Sous la norme"; userColor = "#ef4444" }
    }
  }

  const ecart = userValue != null && userValue !== med
    ? Math.round(Math.abs((userValue - med) / med) * 100)
    : null
  const isWorse = userValue != null && (isLowerBetter ? userValue > med : userValue < med)

  return (
    <div className="gauge-block">
      <div className="gauge-header">
        <span className="gauge-label">{label}</span>
        {userLabel && (
          <span className="gauge-badge" style={{ color: userColor, borderColor: userColor, background: userColor + "15" }}>
            {userLabel}
          </span>
        )}
      </div>

      <div className="gauge-track">
        <div className="gauge-fill" style={{ width: `${highPct ?? medPct}%` }} />
        {lowPct != null && (
          <div className="gauge-marker gauge-marker--low" style={{ left: `${lowPct}%` }}>
            <div className="gauge-marker-line" />
            <span className="gauge-marker-label">Bas de gamme<br />{low}{unit}</span>
          </div>
        )}
        <div className="gauge-marker gauge-marker--med" style={{ left: `${medPct}%` }}>
          <div className="gauge-marker-line gauge-marker-line--med" />
          <span className="gauge-marker-label gauge-marker-label--med">Médiane<br />{med}{unit}</span>
        </div>
        {highPct != null && (
          <div className="gauge-marker gauge-marker--high" style={{ left: `${highPct}%` }}>
            <div className="gauge-marker-line" />
            <span className="gauge-marker-label">Top performer<br />{high}{unit}</span>
          </div>
        )}
        {userPct != null && (
          <div className="gauge-marker gauge-marker--user" style={{ left: `${userPct}%` }}>
            <div className="gauge-marker-line gauge-marker-line--user" />
            <span className="gauge-marker-label gauge-marker-label--user">Toi<br />{userValue}{unit}</span>
          </div>
        )}
      </div>

      {userValue != null && ecart !== null && (
        <div className="gauge-insight">
          {isWorse ? (
            <>
              <span className="gauge-insight-warn">
                Ton {label} est {ecart}% {isLowerBetter ? "au-dessus" : "en dessous"} de la médiane.
              </span>
              {isLowerBetter
                ? <span> Si tu atteignais la médiane, ton {label} passerait de {userValue}{unit} à {med}{unit}.</span>
                : <span> Si tu atteignais la médiane, ton {label} passerait de {userValue}{unit} à {med}{unit}.</span>
              }
            </>
          ) : (
            <span className="gauge-insight-ok">
              Tu es {ecart > 0 ? `${ecart}% au-dessus de` : "dans"} la médiane. Bien joué !
            </span>
          )}
        </div>
      )}
    </div>
  )
}

export default function App() {
  const [secteur, setSecteur] = useState("")
  const [reseau, setReseau] = useState("Search")
  const [userCpa, setUserCpa] = useState("")
  const [userCvr, setUserCvr] = useState("")
  const [userCtr, setUserCtr] = useState("")

  const benchmarks = useMemo(() => secteur ? BENCHMARKS[secteur] : null, [secteur])

  const errCvr = userCvr !== "" && Number(userCvr) > 100 ? "Le CVR ne peut pas dépasser 100%." : null
  const errCtr = userCtr !== "" && Number(userCtr) > 100 ? "Le CTR ne peut pas dépasser 100%." : null

  const hasUserData = userCpa !== "" || userCvr !== "" || userCtr !== ""

  const aboveMedian = useMemo(() => {
    if (!benchmarks || !hasUserData) return null
    if (userCpa !== "" && benchmarks.cpa) {
      return parseFloat(userCpa) > benchmarks.cpa.med
    }
    if (userCvr !== "" && benchmarks.cvr) {
      return parseFloat(userCvr) < benchmarks.cvr.med
    }
    return false
  }, [benchmarks, userCpa, userCvr, hasUserData])

  return (
    <div className="tool-wrapper">
      <div className="grain-overlay" />
      <div className="tool-container">

        {/* Header */}
        <header className="tool-header">
          <img
            src="https://cdn.prod.website-files.com/68b6be52d4cf251987cb0b82/68b7ba9e3b082f85f53e7e3e_lutie-logo.svg"
            alt="Lutie"
            height="32"
            className="tool-logo"
          />
          <h1 className="tool-title">Est-ce que tes résultats Google Ads sont bons&nbsp;?</h1>
          <p className="tool-subtitle">Sélectionne ton secteur. On affiche les benchmarks réels — et où tu te situes.</p>
        </header>

        {/* STEP 1 — Secteur + Réseau */}
        <div className="card step-card">
          <div className="step-label">Étape 1 — Ton secteur</div>
          <div className="grid-2 step-selects">
            <div className="input-group">
              <label className="input-label">Secteur d'activité</label>
              <select value={secteur} onChange={e => setSecteur(e.target.value)}>
                <option value="">Choisir un secteur…</option>
                {Object.keys(BENCHMARKS).map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div className="input-group">
              <label className="input-label">Réseau publicitaire</label>
              <select value={reseau} onChange={e => setReseau(e.target.value)}>
                {RESEAUX.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
          </div>

          {reseau === "Performance Max" && (
            <p className="warning-msg pmax-warning">
              Les benchmarks PMax sont moins stables — les comparaisons Search sont plus fiables.
            </p>
          )}
        </div>

        {/* Benchmarks display — visible as soon as sector selected */}
        {benchmarks && (
          <div className="card benchmarks-card">
            <div className="benchmarks-header">
              <h2 className="benchmarks-title">Benchmarks {secteur}</h2>
              <span className="benchmarks-source">Source : WordStream Industry Benchmarks 2024–2025</span>
            </div>

            {benchmarks.cpa && (
              <MetricGauge
                label="CPA"
                unit="€"
                low={benchmarks.cpa.low}
                med={benchmarks.cpa.med}
                high={benchmarks.cpa.high}
                userValue={userCpa !== "" ? parseFloat(userCpa) : null}
                isLowerBetter={true}
              />
            )}

            {benchmarks.cvr && (
              <MetricGauge
                label="CVR"
                unit="%"
                low={benchmarks.cvr.low}
                med={benchmarks.cvr.med}
                high={benchmarks.cvr.high}
                userValue={userCvr !== "" ? parseFloat(userCvr) : null}
                isLowerBetter={false}
              />
            )}

            {benchmarks.ctr && (
              <MetricGauge
                label="CTR"
                unit="%"
                low={null}
                med={benchmarks.ctr.med}
                high={null}
                userValue={userCtr !== "" ? parseFloat(userCtr) : null}
                isLowerBetter={false}
              />
            )}
          </div>
        )}

        {/* STEP 2 — User values */}
        {benchmarks && (
          <div className="card step-card">
            <div className="step-label">Étape 2 — Tes métriques (optionnel)</div>
            <p className="step-desc">
              {benchmarks?.cvr
                ? <>La médiane {secteur} est à <strong>{benchmarks.cvr.med}%</strong> de CVR. <strong>Tu es au-dessus ou en dessous ?</strong></>
                : <>La médiane {secteur} est à <strong>{benchmarks?.cpa?.med} €</strong> de CPA. <strong>Tu es au-dessus ou en dessous ?</strong></>
              }
            </p>
            <div className="grid-3">
              {benchmarks.cpa && (
                <div className="input-group">
                  <label className="input-label">Mon CPA (€)</label>
                  <input
                    type="number"
                    placeholder={`Ex : ${benchmarks.cpa.med}`}
                    value={userCpa}
                    onChange={e => setUserCpa(e.target.value)}
                    min="0"
                  />
                </div>
              )}
              {benchmarks.cvr && (
                <div className="input-group">
                  <label className="input-label">Mon CVR (%)</label>
                  <input
                    type="number"
                    placeholder={`Ex : ${benchmarks.cvr.med}`}
                    value={userCvr}
                    onChange={e => setUserCvr(e.target.value)}
                    min="0"
                    max="100"
                    step="0.1"
                  />
                  {errCvr && <span className="error-msg">{errCvr}</span>}
                </div>
              )}
              {benchmarks.ctr && (
                <div className="input-group">
                  <label className="input-label">Mon CTR (%)</label>
                  <input
                    type="number"
                    placeholder={`Ex : ${benchmarks.ctr.med}`}
                    value={userCtr}
                    onChange={e => setUserCtr(e.target.value)}
                    min="0"
                    max="100"
                    step="0.1"
                  />
                  {errCtr && <span className="error-msg">{errCtr}</span>}
                </div>
              )}
            </div>
          </div>
        )}

        {/* CTA */}
        {benchmarks && hasUserData && (
          <div className="cta-block card">
            <p className="cta-text">
              {aboveMedian
                ? "Ton CPA est au-dessus de la médiane. On peut changer ça."
                : "Tu es dans la norme. Voilà comment aller encore plus loin."}
            </p>
            <LottieButton href="https://lutie.webflow.io/contact">
              {aboveMedian ? "On peut changer ça — parlons-en" : "Aller encore plus loin"}
            </LottieButton>
          </div>
        )}

        {/* Footer */}
        <footer className="tool-footer">
          Outil gratuit par <a href="https://lutie.webflow.io" target="_blank" rel="noopener noreferrer">Lutie</a> — Agence Google Ads &amp; Meta Ads
        </footer>
      </div>
    </div>
  )
}
