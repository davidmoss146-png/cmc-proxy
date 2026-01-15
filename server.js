 
import express from "express";
import fetch from "node-fetch";

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => res.json({ ok: true }));

app.get("/cmc/quotes/latest", async (req, res) => {
  const symbol = req.query.symbol || "BTC";
  const convert = req.query.convert || "USD";

  const url = new URL("https://pro-api.coinmarketcap.com/v1/cryptocurrency/quotes/latest");
  url.searchParams.set("symbol", symbol);
  url.searchParams.set("convert", convert);

  const r = await fetch(url.toString(), {
    headers: {
      "X-CMC_PRO_API_KEY": process.env.CMC_API_KEY
    }
  });

  const data = await r.json();
  res.status(r.status).json(data);
});

app.listen(PORT, () => console.log("RUNNING"));
