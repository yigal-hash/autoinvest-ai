
# AutoInvest AI — Starter (Paper Trading)

> MVP educativo per iniziare **subito**: landing + segnale BTC (MA20/MA100) e un endpoint per ordine **paper** su Alpaca.

## 0) Cosa ti serve
- Account **GitHub** (gratis)
- Account **Vercel** (gratis) per il deploy
- (Opzionale) Account **Alpaca** con **Paper Trading** attivo

## 1) Importa e deploya
1. Apri GitHub e crea un nuovo repository vuoto (nome suggerito: `autoinvest-ai`).
2. Scarica questo progetto (zip), estrailo e fai **upload** di tutti i file nel repo.
3. Vai su **vercel.com** → **Add New…** → **Project** → importa il tuo repo.
4. Build & Deploy: Vercel rileverà Next.js e pubblicherà il sito (URL temporaneo tipo `https://…vercel.app`).

## 2) Test segnale BTC (subito)
- Vai alla homepage del sito.
- Clicca **“Esegui segnale BTC”** → vedrai JSON con prezzo, MA20/MA100 e segnale `LONG/FLAT/HOLD`.

## 3) Attivare ordine demo su Alpaca (paper)
1. In Vercel → Project → **Settings** → **Environment Variables**:
   - `ALPACA_KEY` = la tua API Key ID (Paper)
   - `ALPACA_SECRET` = la tua Secret Key (Paper)
2. **Redeploy** del progetto (o “Retry with new env”).  
3. Tornando sul sito, clicca **“Ordine demo AAPL (paper)”** → ricevi risposta JSON dall’API Alpaca (ordine fittizio su paper account).

> Nota: questo sito **non** salva le chiavi lato server in questa versione base. Le chiavi lato client (se inserite nella UI) restano solo nel browser.

## 4) Prossimi passi (facoltativi)
- Aggiungere **Telegram Alerts**: crea un Bot Telegram e invia alert dal server (serverless function) → richiede un piccolo endpoint aggiuntivo.
- Aggiungere **Binance Testnet** (crypto) per ordini demo (richiede chiavi testnet e endpoint dedicati).
- Aggiungere **Supabase** per salvare utenti, strategie, P&L e log.
- Aggiungere **Stripe** per monetizzare (abbonamento base).

## Sicurezza & Compliance
- Progetto a scopo **educativo**; non è consulenza finanziaria.
- Solo **paper/demo** in questa fase.
- Se in futuro vorrai eseguire ordini reali per altri utenti, serve consulenza legale (licenze/regolamentazione).

Buon lavoro e buon divertimento!
