/**
 * News Tool
 * NewsAPI.org se headlines fetch karta hai
 * Free tier: 100 requests/day
 */

const NEWS_API_KEY = process.env.NEWS_API_KEY;
const BASE_URL = 'https://newsapi.org/v2';

/**
 * @param {string} topic - search topic/keyword
 * @param {string} [country='in'] - country code (in = India)
 * @returns {Promise<Array>}
 */
async function getTopHeadlines(topic = '', country = 'in') {
  let url;

  if (topic) {
    console.log(`  🌐 Fetching news about: "${topic}"...`);
    url = `${BASE_URL}/everything?q=${encodeURIComponent(topic)}&language=en&sortBy=publishedAt&pageSize=5&apiKey=${NEWS_API_KEY}`;
  } else {
    console.log(`  🌐 Fetching top headlines for India...`);
    url = `${BASE_URL}/top-headlines?country=${country}&pageSize=5&apiKey=${NEWS_API_KEY}`;
  }

  const response = await fetch(url);
  if (!response.ok) throw new Error(`NewsAPI error: ${response.status}`);

  const data = await response.json();

  if (data.status !== 'ok') {
    throw new Error(`NewsAPI error: ${data.message || 'Unknown error'}`);
  }

  return data.articles.map(a => ({
    title: a.title,
    description: a.description,
    source: a.source?.name,
    publishedAt: a.publishedAt,
    url: a.url,
  }));
}

module.exports = { getTopHeadlines };
