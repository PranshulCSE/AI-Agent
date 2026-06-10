# 🤖 Multi-Agent AI Assistant

Ek powerful chatbot jo 4 alag agents use karta hai — Gemini LLM ke saath!

## Agents

| Agent | Kya karta hai | API |
|-------|--------------|-----|
| 🌤 Weather | Kisi bhi city ka mausam batata hai | WeatherAPI.com |
| ₿ Bitcoin | Crypto prices INR/USD mein | CoinGecko (Free!) |
| 🐙 GitHub | Kisi bhi GitHub user ka profile | GitHub REST API |
| 📰 News | Latest headlines India/World se | NewsAPI.org |

## Project Structure

```
multi-agent/
├── index.js                  # Main entry — intent detect karke sahi agent call karta hai
├── package.json
├── .env.example              # API keys template
│
├── utils/
│   ├── intentDetector.js     # Keyword-based routing (weather/bitcoin/github/news)
│   └── geminiClient.js       # Gemini API wrapper
│
├── tools/
│   ├── weatherTool.js        # WeatherAPI.com calls
│   ├── bitcoinTool.js        # CoinGecko API calls
│   ├── githubTool.js         # GitHub REST API calls
│   └── newsTool.js           # NewsAPI.org calls
│
└── agents/
    ├── weatherAgent.js       # Weather Gemini loop
    ├── bitcoinAgent.js       # Bitcoin Gemini loop
    ├── githubAgent.js        # GitHub Gemini loop
    └── newsAgent.js          # News Gemini loop
```

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. API Keys set karo
```bash
cp .env.example .env
```

`.env` file mein apni keys daalo:

```env
GEMINI_API_KEY=your_key     # https://aistudio.google.com/app/apikey
WEATHER_API_KEY=your_key    # https://www.weatherapi.com/ (free)
NEWS_API_KEY=your_key       # https://newsapi.org/register (free)
# GITHUB_TOKEN=optional     # Only if rate limit aaye
```

> **Bitcoin ke liye koi key nahi chahiye!** CoinGecko ka free public API use hota hai.

### 3. Run karo
```bash
npm start
```

## Example Queries

```
Aap kya jaanna chahte hain? --> Delhi ka aaj mausam kaisa hai?
Aap kya jaanna chahte hain? --> Bitcoin ka price kya chal raha hai?
Aap kya jaanna chahte hain? --> torvalds ka github profile dikhao
Aap kya jaanna chahte hain? --> Aaj ki latest AI news batao
Aap kya jaanna chahte hain? --> Mumbai aur Chennai ka kal ka mausam?
Aap kya jaanna chahte hain? --> ethereum aur solana ka price batao
```

## How It Works

```
User Query
    ↓
intentDetector.js  ← keyword matching se agent select hota hai
    ↓
Agent (weather/bitcoin/github/news)
    ↓
Gemini LLM  ← query parse karta hai, decide karta hai kya fetch karna hai
    ↓
Tool (API call)  ← actual data fetch hota hai
    ↓
Gemini LLM  ← data ko friendly Hinglish report mein convert karta hai
    ↓
Console Output
```

## Frontend (React)

There is a simple React frontend scaffold in the `Frontend` folder. It is a small Vite app that helps compose queries and copy them to the clipboard so you can paste them into the backend terminal.

To run the frontend:

```bash
cd Frontend
npm install
npm run dev
```

Note: The backend currently runs as a CLI (no HTTP API). To integrate the frontend with the backend you can add a lightweight HTTP wrapper around the agents.

