const http = require('http');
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

    try {
      const result = await routeQuery(question, { verbose: true });
      if (result.intent === INTENTS.UNKNOWN) {
        console.log('❓ Bhai samajh nahi aaya. Weather, Bitcoin, GitHub, ya News ke baare mein poochho.\n');
      }
    } catch (err) {
      console.error('❌ Kuch toh gadbad hai Daya, Kuch to gadbad hai:', err.message);
    }

    console.log('\n' + '─'.repeat(40) + '\n');
  }
}

async function routeQuery(question, options = {}) {
  const { verbose = false } = options;
  const intent = detectIntent(question);

  if (verbose) {
    console.log(`\n🔍 Detected intent: ${intent}\n`);
  }

  switch (intent) {
    case INTENTS.WEATHER: {
      const response = await runWeatherAgent(question, { verbose });
      return { intent, response };
    }
    case INTENTS.BITCOIN: {
      const response = await runBitcoinAgent(question, { verbose });
      return { intent, response };
    }
    case INTENTS.GITHUB: {
      const response = await runGithubAgent(question, { verbose });
      return { intent, response };
    }
    case INTENTS.NEWS: {
      const response = await runNewsAgent(question, { verbose });
      return { intent, response };
    }
    default:
      return {
        intent: INTENTS.UNKNOWN,
        response: 'Bhai samajh nahi aaya. Weather, Bitcoin, GitHub, ya News ke baare mein poochho.',
      };
  }
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';

    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) {
        reject(new Error('Request body too large'));
        req.destroy();
      }
    });

    req.on('end', () => {
      if (!body) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(body));
      } catch (err) {
        reject(new Error('Invalid JSON body'));
      }
    });

    req.on('error', reject);
  });
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(payload));
}

function startServer() {
  const port = Number(process.env.PORT || 3001);

  const server = http.createServer(async (req, res) => {
    if (req.method === 'OPTIONS') {
      sendJson(res, 200, { ok: true });
      return;
    }

    if (req.method === 'GET' && req.url === '/api/health') {
      sendJson(res, 200, { ok: true, service: 'multi-agent-ai-assistant' });
      return;
    }

    if (req.method === 'POST' && req.url === '/api/chat') {
      try {
        const body = await readJsonBody(req);
        const query = (body.query || '').toString().trim();

        if (!query) {
          sendJson(res, 400, { ok: false, error: 'Query is required' });
          return;
        }

        const result = await routeQuery(query, { verbose: false });
        sendJson(res, 200, { ok: true, ...result });
      } catch (err) {
        sendJson(res, 500, { ok: false, error: err.message });
      }
      return;
    }

    sendJson(res, 404, { ok: false, error: 'Route not found' });
  });

  server.listen(port, () => {
    console.log(`🚀 API server running at http://localhost:${port}`);
  });
}

const args = process.argv.slice(2);
if (args.includes('--server')) {
  startServer();
} else {
  chatting();
}

module.exports = { routeQuery };
