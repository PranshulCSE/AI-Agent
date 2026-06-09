/**
 * Bitcoin / Crypto Price Tool
 * CoinGecko free API use karta hai (no API key needed!)
 */

const BASE_URL = 'https://api.coingecko.com/api/v3';

const COIN_ALIASES = {
  bitcoin: 'bitcoin',
  btc: 'bitcoin',
  ethereum: 'ethereum',
  eth: 'ethereum',
  bnb: 'binancecoin',
  solana: 'solana',
  sol: 'solana',
  xrp: 'ripple',
  dogecoin: 'dogecoin',
  doge: 'dogecoin',
};

/**
 * @param {string[]} coins - coin names/symbols
 * @returns {Promise<object>}
 */
async function getCryptoPrice(coins) {
  const coinIds = coins.map(c => COIN_ALIASES[c.toLowerCase()] || c.toLowerCase());
  const ids = coinIds.join(',');

  console.log(`  🌐 Fetching prices for: ${coinIds.join(', ')}...`);

  const url = `${BASE_URL}/simple/price?ids=${ids}&vs_currencies=usd,inr&include_24hr_change=true&include_market_cap=true`;
  const response = await fetch(url);

  if (!response.ok) throw new Error(`CoinGecko API error: ${response.status}`);
  const data = await response.json();
  return data;
}

/**
 * Top coins ka market overview lo
 * @returns {Promise<Array>}
 */
async function getTopCoins() {
  console.log(`  🌐 Fetching top coins market data...`);
  const url = `${BASE_URL}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=5&page=1&sparkline=false&price_change_percentage=24h`;
  const response = await fetch(url);

  if (!response.ok) throw new Error(`CoinGecko API error: ${response.status}`);
  return await response.json();
}

module.exports = { getCryptoPrice, getTopCoins, COIN_ALIASES };
