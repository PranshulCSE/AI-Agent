const { callGemini, parseJsonResponse } = require('../utils/geminiClient');
const { getCryptoPrice, getTopCoins, COIN_ALIASES } = require('../tools/bitcoinTool');

async function runBitcoinAgent(userQuestion, options = {}) {
  const { verbose = true } = options;
  const validCoins = Object.keys(COIN_ALIASES).join(', ');
  const prompt = `
You are a cryptocurrency price assistant. Respond ONLY in JSON format — no extra text, no markdown.

Available coins you can look up: ${validCoins}

Analyze the user query and identify which crypto coins they are asking about.

Step 1: If you need price data, respond like:
{
  "price_needed": true,
  "coins": ["bitcoin", "ethereum"]
}

If user asks for general market / top coins, respond like:
{
  "price_needed": true,
  "coins": ["top"]
}

Step 2: Once you receive the price data, summarize in friendly Hinglish and respond like:
{
  "price_needed": false,
  "report": "Bhai Bitcoin aaj ₹65 lakh ke aas paas chal raha hai! 24 ghante mein 2% upar gaya..."
}

User asked: ${userQuestion}

Respond ONLY in JSON. No preamble.
`;

  const history = [{ role: 'user', parts: [{ text: prompt }] }];

  while (true) {
    const raw = await callGemini(history);
    history.push({ role: 'model', parts: [{ text: raw }] });

    const data = parseJsonResponse(raw);

    if (!data.price_needed) {
      if (verbose) {
        console.log('₿  Crypto Report:');
        console.log(data.report);
      }
      return data.report;
    }

    let priceData;
    if (data.coins.includes('top')) {
      priceData = await getTopCoins();
    } else {
      priceData = await getCryptoPrice(data.coins);
    }

    history.push({
      role: 'user',
      parts: [{ text: `Crypto price data fetched. Use this to answer the user:\n${JSON.stringify(priceData)}\nRespond in JSON with price_needed: false and a friendly Hinglish report.` }],
    });
  }
}

module.exports = { runBitcoinAgent };
