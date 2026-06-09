const { callGemini, parseJsonResponse } = require('../utils/geminiClient');
const { getTopHeadlines } = require('../tools/newsTool');

async function runNewsAgent(userQuestion) {
  const prompt = `
You are a news assistant. Respond ONLY in JSON format — no extra text, no markdown.

Analyze the user query and identify what news topic they want.

Step 1: If you need news data, respond like:
{
  "news_needed": true,
  "topic": "AI technology",
  "country": "in"
}

For general top news, set topic as empty string "".
For country, use "in" for India, "us" for USA, etc.

Step 2: Once you receive the news data, give a friendly Hinglish summary and respond like:
{
  "news_needed": false,
  "report": "Bhai aaj ki badi khabren:\n1. AI ki duniya mein...\n2. India mein aaj...\n3. ..."
}

User asked: ${userQuestion}

Respond ONLY in JSON. No preamble.
`;

  const history = [{ role: 'user', parts: [{ text: prompt }] }];

  while (true) {
    const raw = await callGemini(history);
    history.push({ role: 'model', parts: [{ text: raw }] });

    const data = parseJsonResponse(raw);

    if (!data.news_needed) {
      console.log('📰  News Report:');
      console.log(data.report);
      break;
    }

    const articles = await getTopHeadlines(data.topic || '', data.country || 'in');

    history.push({
      role: 'user',
      parts: [{ text: `News articles fetched. Use this to answer the user:\n${JSON.stringify(articles)}\nRespond in JSON with news_needed: false and a friendly Hinglish report summarizing the top headlines.` }],
    });
  }
}

module.exports = { runNewsAgent };
