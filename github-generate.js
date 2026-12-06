import "dotenv/config";
import fs from "fs";

const token = process.env.GITHUB_TOKEN;

async function fetchAchievements(login) {
  const url = `https://github.com/${login}?tab=achievements`;

  const res = await fetch(url, {
    headers: {
      // Act like a browser, otherwise GitHub returns a stripped page
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36",
      Accept: "text/html",
      Authorization: `Bearer ${token}`,
    },
  });

  const html = await res.text();

  const seen = new Set();
  const achievements = [];

  // 1. Try alt="Achievement: X"
  const re1 = /Achievement:\s*([^"<>]+)/g;
  let m;
  while ((m = re1.exec(html)) !== null) {
    const name = m[1].trim();
    if (name && !seen.has(name)) {
      seen.add(name);
      achievements.push({ name, tier: "", earnedAt: "" });
    }
  }

  if (achievements.length === 0) {
    const re2 = /<h3[^>]*>([^<]+)<\/h3>/g;
    while ((m = re2.exec(html)) !== null) {
      const name = m[1].trim();
      // skip generic headings
      if (
        name &&
        !seen.has(name) &&
        !["Achievements", "Highlights"].includes(name)
      ) {
        seen.add(name);
        achievements.push({ name, tier: "", earnedAt: "" });
      }
    }
  }

  return achievements;
}

async function fetchAll() {
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github.v3+json",
  };

  const userRef = await fetch("https://api.github.com/user", { headers });
  const user = await userRef.json();

  console.log(`Fetching achievements for ${user.login}...`);
  const achievements = await fetchAchievements(user.login);
  console.log(
  `Found ${achievements.length} achievements:`,
  achievements.map((a) => a.name).join(", ") || "none"
);

  let repos = [];
  let page = 1;
  while (true) {
    const res = await fetch(
      `https://api.github.com/user/repos?per_page=100&page=${page}&sort=updated`,
      { headers },
    );
    const data = await res.json();
    if (!data.length) break;
    repos.push(...data);
    page++;
    if (page > 5) break;
  }

  console.log(`Found ${repos.length} repos (public + private)`);

  let totalLanguages = {};
  let popularRepos = [];
  let allRepos = [];

  // Parallel languages - faster, avoids timeout
  const langResults = await Promise.all(
    repos.map(async (repo) => {
      try {
        const r = await fetch(repo.languages_url, { headers });
        return await r.json();
      } catch { return {}; }
    })
  );

  repos.forEach((repo, i) => {
    const langs = langResults[i] || {};
    for (const [lang, bytes] of Object.entries(langs)) {
      totalLanguages[lang] = (totalLanguages[lang] || 0) + bytes;
    }
    allRepos.push({
      name: repo.name,
      description: repo.description,
      private: repo.private,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      url: repo.html_url,
      language: repo.language,
      updated: repo.updated_at,
      created: repo.created_at,
    });
    if (!repo.private) {
      popularRepos.push({
        name: repo.name,
        description: repo.description,
        stars: repo.stargazers_count,
        url: repo.html_url,
        language: repo.language,
        updated: repo.updated_at,
      });
    }
  });

  popularRepos.sort((a, b) => b.stars - a.stars);
  allRepos.sort((a, b) => new Date(b.updated) - new Date(a.updated));

  const now = new Date();
  const currentYear = now.getFullYear();
  const prevYear = currentYear - 1;
  const todayStr = now.toISOString().slice(0, 10);

  const fromCurrent = `${currentYear}-01-01T00:00:00Z`;
  const toCurrent = now.toISOString(); // FIXED: was 2026-12-31 future date
  const fromPrev = `${prevYear}-01-01T00:00:00Z`;
  const toPrev = `${prevYear}-12-31T23:59:59Z`;

  console.log(`Fetching commits for ${prevYear} and ${currentYear}`);

  const query = `
  query($login: String!, $fromCurrent: DateTime!, $toCurrent: DateTime!, $fromPrev: DateTime!, $toPrev: DateTime!) {
    user(login: $login) {
      currentYearCollection: contributionsCollection(from: $fromCurrent, to: $toCurrent) {
        totalCommitContributions
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              color
            }
          }
        }
      }
      prevYearCollection: contributionsCollection(from: $fromPrev, to: $toPrev) {
        totalCommitContributions
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              color
            }
          }
        }
      }
    }
  }
`;

  const gqlRes = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query,
      variables: { login: user.login, fromCurrent, toCurrent, fromPrev, toPrev },
    }),
  });

  const gqlData = await gqlRes.json();
  if (gqlData.errors) {
    console.log("GraphQL Error:", JSON.stringify(gqlData.errors, null, 2));
    throw new Error("GraphQL failed");
  }

  const currentData = gqlData.data.user.currentYearCollection;
  const prevData = gqlData.data.user.prevYearCollection;

  const makeDaily = (collection) => {
    let daily = [];
    collection.contributionCalendar.weeks.forEach((week) => {
      week.contributionDays.forEach((day) => {
        if (day.date <= todayStr) {
          daily.push({ date: day.date, commits: day.contributionCount });
        }
      });
    });
    return daily;
  };

  const output = {
    user: {
      login: user.login,
      name: user.name,
      avatar: user.avatar_url,
      public_repos: user.public_repos,
      total_private_repos: user.total_private_repos,
      followers: user.followers,
      following: user.following,
    },
    allRepos,
    popularRepos: popularRepos.slice(0, 6),
    languages: totalLanguages,
    achievements,
    totalAchievements: achievements.length,
    gitStatus: {
      totalRepos: repos.length,
      publicRepos: repos.filter((r) => !r.private).length,
      privateRepos: repos.filter((r) => r.private).length,
    },
    lastUpdated: new Date().toISOString(),
    commitGraph: {
      currentYear: {
        year: currentYear,
        total: currentData.contributionCalendar.totalContributions, // FIXED
        totalCommits: currentData.totalCommitContributions,
        daily: makeDaily(currentData),
      },
      previousYear: {
        year: prevYear,
        total: prevData.contributionCalendar.totalContributions, // FIXED
        totalCommits: prevData.totalCommitContributions,
        daily: makeDaily(prevData),
      },
      total: currentData.contributionCalendar.totalContributions,
      totalCommits: currentData.totalCommitContributions,
      daily: makeDaily(currentData),
    },
  };

  fs.mkdirSync("src/data", { recursive: true });
  fs.writeFileSync("src/data/github-data.json", JSON.stringify(output, null, 2));
  console.log("Done! Saved to src/data/github-data.json");
  console.log(`All repos: ${allRepos.length}, Popular: ${popularRepos.length}`);
  console.log(`${prevYear}: ${prevData.totalCommitContributions} commits`);
  console.log(`${currentYear}: ${currentData.totalCommitContributions} commits`);
}

fetchAll();