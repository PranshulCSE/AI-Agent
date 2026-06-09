const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

/**
 * Ek baar Gemini se response lo (conversation history ke saath)
 * @param {Array} history - [{role, parts}] format
 * @returns {string} raw response text
 */
async function callGemini(history) {
  const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash',
    contents: history,
  });
  return response.text;
}

/**
 * JSON response parse karo — backticks aur junk hata ke
 * @param {string} raw
 * @returns {object}
 */
function parseJsonResponse(raw) {
  const cleaned = raw.trim().replace(/^```json\s*|```$/g, '').trim();
  return JSON.parse(cleaned);
}

module.exports = { callGemini, parseJsonResponse };
