const readlineSync = require('readline-sync');
const { detectIntent } = require('./utils/intentDetector');
const { runWeatherAgent } = require('./agents/weatherAgent');
const { runBitcoinAgent } = require('./agents/bitcoinAgent');
const { runGithubAgent } = require('./agents/githubAgent');
const { runNewsAgent } = require('./agents/newsAgent');

const INTENTS = {
  WEATHER: 'weather',
  BITCOIN: 'bitcoin',
  GITHUB: 'github',
  NEWS: 'news',
  UNKNOWN: 'unknown',
};

async function chatting() {
  console.log('\n🤖 Multi-Agent AI Assistant');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('Ye agent in cheejo ke baare mein bata sakta hai:');
  console.log('  🌤  Weather (e.g. "Delhi ka mausam bata")');
  console.log('  ₿   Bitcoin price (e.g. "Bitcoin ka price kya hai")');
  console.log('  🐙  GitHub profile (e.g. "torvalds ka github profile dikhao")');
  console.log('  📰  News (e.g. "AI ki latest news bata")');
  console.log('  Type "exit" to quit');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  while (true) {
    const question = readlineSync.question('Aap kya jaanna chahte hain? --> ');

    if (question.toLowerCase() === 'exit') {
      console.log('\n👋 Aate rehna bhai! Alvida!\n');
      break;
    }

    if (!question.trim()) continue;

    const intent = detectIntent(question);
    console.log(`\n🔍 Detected intent: ${intent}\n`);

    try {
      switch (intent) {
        case INTENTS.WEATHER:
          await runWeatherAgent(question);
          break;
        case INTENTS.BITCOIN:
          await runBitcoinAgent(question);
          break;
        case INTENTS.GITHUB:
          await runGithubAgent(question);
          break;
        case INTENTS.NEWS:
          await runNewsAgent(question);
          break;
        default:
          console.log('❓ Bhai samajh nahi aaya. Weather, Bitcoin, GitHub, ya News ke baare mein poochho.\n');
      }
    } catch (err) {
      console.error('❌ Kuch toh gadbad hai Daya, Kuch to gadbad hai:', err.message);
    }

    console.log('\n' + '─'.repeat(40) + '\n');
  }
}

chatting();
