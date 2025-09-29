
// Demo paper order for AAPL via Alpaca Paper API
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }
  const key = process.env.ALPACA_KEY;
  const secret = process.env.ALPACA_SECRET;

  if (!key || !secret) {
    return res.status(200).json({
      ok: false,
      message: "Imposta ALPACA_KEY e ALPACA_SECRET nelle variabili d'ambiente del progetto su Vercel."
    });
  }

  try {
    const order = {
      symbol: "AAPL",
      qty: 1,
      side: "buy",
      type: "market",
      time_in_force: "gtc"
    };

    const r = await fetch("https://paper-api.alpaca.markets/v2/orders", {
      method: "POST",
      headers: {
        "APCA-API-KEY-ID": key,
        "APCA-API-SECRET-KEY": secret,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(order)
    });

    const data = await r.json();
    const status = r.status;

    if (status >= 200 && status < 300) {
      return res.status(200).json({ ok: true, order: data });
    } else {
      return res.status(200).json({ ok: false, error: data });
    }
  } catch (e) {
    return res.status(500).json({ ok: false, error: e.message });
  }
}
