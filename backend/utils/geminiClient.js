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
  const trimmed = raw.trim();
  const withoutFence = trimmed.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();

  try {
    return JSON.parse(withoutFence);
  } catch (err) {
    const start = withoutFence.indexOf('{');
    const end = withoutFence.lastIndexOf('}');

    if (start >= 0 && end > start) {
      const candidate = withoutFence.slice(start, end + 1);
      return JSON.parse(candidate);
    }

    throw new Error('Model response was not valid JSON');
  }
}

module.exports = { callGemini, parseJsonResponse };
