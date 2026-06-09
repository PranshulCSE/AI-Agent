/**
 * Weather Tool
 * WeatherAPI.com se data fetch karta hai
 */

const WEATHER_API_KEY = process.env.WEATHER_API_KEY;
const BASE_URL = 'http://api.weatherapi.com/v1';

/**
 * @param {Array<{city: string, date: string}>} locations
 * @returns {Promise<Array>}
 */
async function getWeather(locations) {
  const weatherInfo = [];

  for (const { city, date } of locations) {
    let url;

    if (date.toLowerCase() === 'today') {
      console.log(`  🌐 Fetching current weather for ${city}...`);
      url = `${BASE_URL}/current.json?key=${WEATHER_API_KEY}&q=${encodeURIComponent(city)}&aqi=no`;
    } else {
      console.log(`  🌐 Fetching forecast for ${city} on ${date}...`);
      url = `${BASE_URL}/future.json?key=${WEATHER_API_KEY}&q=${encodeURIComponent(city)}&dt=${date}`;
    }

    const response = await fetch(url);
    if (!response.ok) throw new Error(`Weather API error for ${city}: ${response.status}`);
    const data = await response.json();
    weatherInfo.push({ city, date, data });
  }

  return weatherInfo;
}

module.exports = { getWeather };
