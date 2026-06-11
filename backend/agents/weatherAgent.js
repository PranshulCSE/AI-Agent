const { callGemini, parseJsonResponse } = require('../utils/geminiClient');
const { getWeather } = require('../tools/weatherTool');

const TODAY = new Date().toISOString().split('T')[0];

async function runWeatherAgent(userQuestion, options = {}) {
  const { verbose = true } = options;
  const prompt = `
You are a weather assistant AI. Respond ONLY in JSON format — no extra text, no markdown.

Today's date is: ${TODAY}
Future date format: yyyy-mm-dd

Analyze the user query. Extract city and date details.
- For today's weather, set date as "today"
- For future weather, convert to yyyy-mm-dd format

Step 1: If you need weather data, respond like:
{
  "weather_details_needed": true,
  "location": [{"city": "Delhi", "date": "today"}, {"city": "Mumbai", "date": "2025-05-15"}]
}

Step 2: Once you receive weather data, summarize it in a friendly Hinglish tone and respond like:
{
  "weather_details_needed": false,
  "weather_report": "Bhai Delhi ka aaj mausam ekdum mast hai! 28 degree temperature hai, thodi humidity bhi hai..."
}

User asked: ${userQuestion}

Respond ONLY in JSON. No preamble.
`;

  const history = [{ role: 'user', parts: [{ text: prompt }] }];

  while (true) {
    const raw = await callGemini(history);
    history.push({ role: 'model', parts: [{ text: raw }] });

    const data = parseJsonResponse(raw);

    if (!data.weather_details_needed) {
      if (verbose) {
        console.log('🌤  Weather Report:');
        console.log(data.weather_report);
      }
      return data.weather_report;
    }

    const weatherInfo = await getWeather(data.location);
    const weatherJson = JSON.stringify(weatherInfo);

    history.push({
      role: 'user',
      parts: [{ text: `Weather data fetched successfully. Use this to answer the user:\n${weatherJson}\nRespond in JSON with weather_details_needed: false and a friendly Hinglish weather_report.` }],
    });
  }
}

module.exports = { runWeatherAgent };
