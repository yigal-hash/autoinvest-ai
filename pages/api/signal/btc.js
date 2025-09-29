
export default async function handler(req, res) {
  try {
    // Fetch last 120 hourly candles for BTCUSDT
    const url = "https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=1h&limit=120";
    const r = await fetch(url);
    if (!r.ok) {
      throw new Error("Binance API non disponibile");
    }
    const klines = await r.json();
    // Close prices
    const closes = klines.map(k => parseFloat(k[4]));
    const times = klines.map(k => k[0]);

    if (closes.length < 100) {
      throw new Error("Dati insufficienti per MA100");
    }

    const ma = (arr, n) => {
      const start = arr.length - n;
      const slice = arr.slice(start);
      const sum = slice.reduce((a,b)=>a+b,0);
      return sum / n;
    };

    const ma20 = ma(closes, 20);
    const ma100 = ma(closes, 100);
    let signal = "HOLD";
    if (ma20 > ma100) signal = "LONG";
    if (ma20 < ma100) signal = "FLAT";

    const lastPrice = closes[closes.length - 1];
    const lastTime = times[times.length - 1];

    res.status(200).json({
      ok: true,
      symbol: "BTCUSDT",
      lastPrice,
      ma20: parseFloat(ma20.toFixed(2)),
      ma100: parseFloat(ma100.toFixed(2)),
      signal,
      lastCandleTime: new Date(lastTime).toISOString()
    });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
}
