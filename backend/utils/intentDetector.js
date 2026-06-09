/**
 * Keyword-based intent detector
 * User ki query padh ke decide karta hai kaunsa agent call karna hai
 */

const INTENT_KEYWORDS = {
  weather: [
    'weather', 'mausam', 'temperature', 'garmi', 'sardi', 'barish',
    'baarish', 'aaj', 'kal', 'climate', 'humidity', 'rain', 'hot',
    'cold', 'forecast', 'degree', 'celsius', 'humid'
  ],
  bitcoin: [
    'bitcoin', 'btc', 'crypto', 'cryptocurrency', 'price', 'daam',
    'rate', 'ethereum', 'eth', 'coin', 'market', 'trading', 'bhav',
    'kitna', 'kitne', 'satoshi', 'blockchain price'
  ],
  github: [
    'github', 'git', 'profile', 'developer', 'repos', 'repository',
    'code', 'contributions', 'followers', 'following', 'stars',
    'programmer', 'coder', 'open source', 'username'
  ],
  news: [
    'news', 'khabar', 'khabre', 'latest', 'headlines', 'today news',
    'breaking', 'update', 'current', 'samachar', 'taza', 'recent',
    'new', 'what happened', 'trending'
  ],
};

/**
 * @param {string} query
 * @returns {'weather'|'bitcoin'|'github'|'news'|'unknown'}
 */
function detectIntent(query) {
  const lowerQuery = query.toLowerCase();

  const scores = {};

  for (const [intent, keywords] of Object.entries(INTENT_KEYWORDS)) {
    scores[intent] = 0;
    for (const keyword of keywords) {
      if (lowerQuery.includes(keyword)) {
        scores[intent] += 1;
      }
    }
  }

  const topIntent = Object.entries(scores).sort((a, b) => b[1] - a[1])[0];

  if (topIntent[1] === 0) return 'unknown';
  return topIntent[0];
}

module.exports = { detectIntent };
