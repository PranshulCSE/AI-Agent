/**
 * GitHub Profile Tool
 * GitHub's public REST API use karta hai (no key needed for basic use)
 * Agar rate limit aa jaye to GITHUB_TOKEN env variable set karo
 */

const BASE_URL = 'https://api.github.com';

function getHeaders() {
  const headers = { 'Accept': 'application/vnd.github.v3+json' };
  if (process.env.GITHUB_TOKEN) {
    headers['Authorization'] = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

/**
 * @param {string} username
 * @returns {Promise<object>}
 */
async function getGithubProfile(username) {
  console.log(`  🌐 Fetching GitHub profile for @${username}...`);

  const [userRes, reposRes] = await Promise.all([
    fetch(`${BASE_URL}/users/${username}`, { headers: getHeaders() }),
    fetch(`${BASE_URL}/users/${username}/repos?sort=stars&per_page=5`, { headers: getHeaders() }),
  ]);

  if (!userRes.ok) {
    if (userRes.status === 404) throw new Error(`GitHub user "${username}" nahi mila`);
    throw new Error(`GitHub API error: ${userRes.status}`);
  }

  const user = await userRes.json();
  const repos = reposRes.ok ? await reposRes.json() : [];

  return {
    login: user.login,
    name: user.name,
    bio: user.bio,
    public_repos: user.public_repos,
    followers: user.followers,
    following: user.following,
    location: user.location,
    blog: user.blog,
    created_at: user.created_at,
    avatar_url: user.avatar_url,
    top_repos: repos.map(r => ({
      name: r.name,
      description: r.description,
      stars: r.stargazers_count,
      language: r.language,
      url: r.html_url,
    })),
  };
}

module.exports = { getGithubProfile };
