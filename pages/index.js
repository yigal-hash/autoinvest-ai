
import { useEffect, useState } from "react";

export default function Home() {
  const [btcSignal, setBtcSignal] = useState(null);
  const [loading, setLoading] = useState(false);
  const [alpacaKey, setAlpacaKey] = useState("");
  const [alpacaSecret, setAlpacaSecret] = useState("");

  useEffect(() => {
    // Restore keys from localStorage (client-only)
    if (typeof window !== "undefined") {
      setAlpacaKey(localStorage.getItem("ALPACA_KEY") || "");
      setAlpacaSecret(localStorage.getItem("ALPACA_SECRET") || "");
    }
  }, []);

  const saveKeys = () => {
    if (typeof window !== "undefined") {
      localStorage.setItem("ALPACA_KEY", alpacaKey);
      localStorage.setItem("ALPACA_SECRET", alpacaSecret);
      alert("Chiavi salvate localmente sul tuo browser (non sul server).");
    }
  };

  const runBtcSignal = async () => {
    setLoading(true);
    try {
      const r = await fetch("/api/signal/btc");
      const data = await r.json();
      setBtcSignal(data);
    } catch (e) {
      console.error(e);
      alert("Errore nel calcolo del segnale BTC.");
    } finally {
      setLoading(false);
    }
  };

  const paperBuyAAPL = async () => {
    setLoading(true);
    try {
      const r = await fetch("/api/paper/alpaca/aapl", {
        method: "POST"
      });
      const data = await r.json();
      alert(JSON.stringify(data, null, 2));
    } catch (e) {
      console.error(e);
      alert("Errore nell'ordine demo Alpaca.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={styles.main}>
      <div style={styles.card}>
        <h1>AutoInvest AI — Starter (Paper Trading)</h1>
        <p>
          MVP educativo: calcola un segnale BTC (MA20 vs MA100) e include un endpoint
          per un ordine paper su Alpaca (demo). Non è consulenza finanziaria.
        </p>

        <ol>
          <li>1) Clicca <b>Esegui segnale BTC</b> per vedere il segnale basato sui dati pubblici Binance.</li>
          <li>2) Configura le variabili d'ambiente su Vercel per usare Alpaca Paper.</li>
          <li>3) Quando pronto, prova <b>Ordine demo AAPL (paper)</b>.</li>
        </ol>

        <div style={styles.actions}>
          <button onClick={runBtcSignal} disabled={loading} style={styles.button}>
            {loading ? "Calcolo..." : "Esegui segnale BTC"}
          </button>
          <button onClick={paperBuyAAPL} disabled={loading} style={styles.buttonOutline}>
            Ordine demo AAPL (paper)
          </button>
        </div>

        {btcSignal && (
          <div style={styles.result}>
            <h3>Segnale BTC</h3>
            <pre style={styles.pre}>{JSON.stringify(btcSignal, null, 2)}</pre>
          </div>
        )}

        <hr style={{margin: "24px 0"}}/>

        <h2>Chiavi (solo locale)</h2>
        <p>Opzionale: salva qui le chiavi per promemoria personale (restano nel tuo browser).</p>
        <div style={styles.kv}>
          <label>ALPACA_KEY</label>
          <input value={alpacaKey} onChange={e => setAlpacaKey(e.target.value)} placeholder="Es: PK..."/>
        </div>
        <div style={styles.kv}>
          <label>ALPACA_SECRET</label>
          <input value={alpacaSecret} onChange={e => setAlpacaSecret(e.target.value)} placeholder="Es: ..."/>
        </div>
        <button onClick={saveKeys} style={styles.buttonSmall}>Salva localmente</button>

        <p style={{fontSize: 12, color: "#666", marginTop: 16}}>
          Disclaimer: questo progetto è educational e usa dati/testnet. Non offre consulenza finanziaria.
        </p>
      </div>
    </main>
  );
}

const styles = {
  main: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(180deg, #0f172a, #111827)",
    color: "white",
    padding: 24
  },
  card: {
    width: "100%",
    maxWidth: 800,
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.15)",
    borderRadius: 16,
    padding: 24,
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)"
  },
  actions: {
    display: "flex",
    gap: 12,
    marginTop: 12
  },
  button: {
    padding: "10px 14px",
    borderRadius: 10,
    background: "white",
    color: "black",
    border: "none",
    cursor: "pointer",
    fontWeight: 600
  },
  buttonOutline: {
    padding: "10px 14px",
    borderRadius: 10,
    background: "transparent",
    color: "white",
    border: "1px solid rgba(255,255,255,0.4)",
    cursor: "pointer",
    fontWeight: 600
  },
  result: {
    marginTop: 16,
    background: "rgba(0,0,0,0.3)",
    borderRadius: 12,
    padding: 12
  },
  pre: {
    whiteSpace: "pre-wrap",
    wordBreak: "break-word"
  },
  kv: {
    display: "grid",
    gridTemplateColumns: "140px 1fr",
    gap: 8,
    alignItems: "center",
    margin: "6px 0"
  },
  buttonSmall: {
    padding: "8px 12px",
    borderRadius: 8,
    background: "white",
    color: "black",
    border: "none",
    cursor: "pointer",
    fontWeight: 600
  }
};
