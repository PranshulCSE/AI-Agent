const { callGemini, parseJsonResponse } = require('../utils/geminiClient');
const { getGithubProfile } = require('../tools/githubTool');

async function runGithubAgent(userQuestion, options = {}) {
  const { verbose = true } = options;
  const prompt = `
You are a GitHub profile assistant. Respond ONLY in JSON format — no extra text, no markdown.

Analyze the user query and extract the GitHub username they want to look up.

Step 1: If you need profile data, respond like:
{
  "profile_needed": true,
  "username": "torvalds"
}

Step 2: Once you receive the profile data, give a friendly Hinglish summary and respond like:
{
  "profile_needed": false,
  "report": "Bhai torvalds ek legend hai! Linux ke creator hain. 170k+ followers hain GitHub pe. Top repo Linux hai jo 150k+ stars le chuka hai..."
}

If username is not clear from the query, ask in JSON like:
{
  "profile_needed": false,
  "report": "Bhai kaunsa GitHub username check karnu? Please username batao."
}

User asked: ${userQuestion}

Respond ONLY in JSON. No preamble.
`;

  const history = [{ role: 'user', parts: [{ text: prompt }] }];

  while (true) {
    const raw = await callGemini(history);
    history.push({ role: 'model', parts: [{ text: raw }] });

    const data = parseJsonResponse(raw);

    if (!data.profile_needed) {
      if (verbose) {
        console.log('🐙  GitHub Report:');
        console.log(data.report);
      }
      return data.report;
    }

    const profileData = await getGithubProfile(data.username);

    history.push({
      role: 'user',
      parts: [{ text: `GitHub profile data fetched. Use this to answer the user:\n${JSON.stringify(profileData)}\nRespond in JSON with profile_needed: false and a friendly Hinglish report covering followers, repos, top projects, bio etc.` }],
    });
  }
}

module.exports = { runGithubAgent };
