export default async function handler(req, res) {
  try {
    // 1) Prova Binance principale
    let r = await fetch("https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=1h&limit=120", { cache: "no-store" });
    // 2) Se fallisce, usa mirror ufficiale
    if (!r.ok) {
      r = await fetch("https://data-api.binance.vision/api/v3/klines?symbol=BTCUSDT&interval=1h&limit=120", { cache: "no-store" });
    }
    if (!r.ok) throw new Error("Dati non disponibili");

    const klines = await r.json();
    const closes = klines.map(k => parseFloat(k[4]));
    const times = klines.map(k => k[0]);
    if (closes.length < 100) throw new Error("Dati insufficienti per MA100");

    const ma = (arr, n) => arr.slice(-n).reduce((a,b)=>a+b,0) / n;
    const ma20 = ma(closes, 20), ma100 = ma(closes, 100);
    let signal = "HOLD";
    if (ma20 > ma100) signal = "LONG";
    if (ma20 < ma100) signal = "FLAT";

    res.status(200).json({
      ok: true,
      symbol: "BTCUSDT",
      lastPrice: +closes.at(-1),
      ma20: +ma20.toFixed(2),
      ma100: +ma100.toFixed(2),
      signal,
      lastCandleTime: new Date(times.at(-1)).toISOString()
    });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
}
