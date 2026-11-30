export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  // NO CACHE while debugging - otherwise you keep seeing old error
  res.setHeader("Cache-Control", "no-store");

  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    return res.status(500).json({ error: "GITHUB_TOKEN missing in Vercel" });
  }

  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.【entity-github¦canonical_name=GitHub】.v3+json",
  };

  try {
    // 1. USER
    const userRes = await fetch("https://api.github.com/user", { headers });
    if (!userRes.ok) {
      const t = await userRes.text();
      return res.status(500).json({ error: "user fetch failed", status: userRes.status, detail: t.slice(0, 500) });
    }
    const user = await userRes.json();

    // 2. REPOS
    let repos = [];
    let page = 1;
    while (page <= 3) {
      const r = await fetch(
        `https://api.github.com/user/repos?per_page=100&page=${page}&sort=updated`,
        { headers }
      );
      const data = await r.json();
      if (!Array.isArray(data) || !data.length) break;
      repos.push(...data);
      page++;
    }

    // Languages - IN PARALLEL, not one-by-one, and only for first 20 repos
    const langResults = await Promise.all(
      repos.slice(0, 20).map(async (repo) => {
        try {
          const lr = await fetch(repo.languages_url, { headers });
          return await lr.json();
        } catch { return {}; }
      })
    );

    let totalLanguages = {};
    langResults.forEach((langs) => {
      if (langs && typeof langs === "object") {
        for (const [lang, bytes] of Object.entries(langs)) {
          totalLanguages[lang] = (totalLanguages[lang] || 0) + bytes;
        }
      }
    });

    let allRepos = repos.map((repo) => ({
      name: repo.name,
      description: repo.description,
      private: repo.private,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      url: repo.html_url,
      language: repo.language,
      updated: repo.updated_at,
      created: repo.created_at,
    }));

    let popularRepos = repos
      .filter((r) => !r.private)
      .map((repo) => ({
        name: repo.name,
        description: repo.description,
        stars: repo.stargazers_count,
        url: repo.html_url,
        language: repo.language,
        updated: repo.updated_at,
      }))
      .sort((a, b) => b.stars - a.stars);

    allRepos.sort((a, b) => new Date(b.updated) - new Date(a.updated));

    // 3. COMMITS - FIXED: toCurrent = NOW, not future Dec 31
    const now = new Date();
    const currentYear = now.getFullYear();
    const prevYear = currentYear - 1;
    const todayStr = now.toISOString().slice(0, 10);
    const nowISO = now.toISOString();

    const query = `
      query($login: String!, $fromCurrent: DateTime!, $toCurrent: DateTime!, $fromPrev: DateTime!, $toPrev: DateTime!) {
        user(login: $login) {
          currentYearCollection: contributionsCollection(from: $fromCurrent, to: $toCurrent) {
            totalCommitContributions
            contributionCalendar {
              totalContributions
              weeks { contributionDays { date contributionCount color } }
            }
          }
          prevYearCollection: contributionsCollection(from: $fromPrev, to: $toPrev) {
            totalCommitContributions
            contributionCalendar {
              totalContributions
              weeks { contributionDays { date contributionCount color } }
            }
          }
        }
      }`;

    const gqlRes = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        query,
        variables: {
          login: user.login,
          fromCurrent: `${currentYear}-01-01T00:00:00Z`,
          toCurrent: nowISO, // <-- FIXED, was 2026-12-31 future date
          fromPrev: `${prevYear}-01-01T00:00:00Z`,
          toPrev: `${prevYear}-12-31T23:59:59Z`,
        },
      }),
    });

    const gqlData = await gqlRes.json();
    if (gqlData.errors) {
      return res.status(500).json({ error: "GraphQL failed", detail: gqlData.errors });
    }
    if (!gqlData.data?.user) {
      return res.status(500).json({ error: "GraphQL no user", detail: gqlData });
    }

    const currentData = gqlData.data.user.currentYearCollection;
    const prevData = gqlData.data.user.prevYearCollection;

    const makeDaily = (col) => {
      let daily = [];
      col.contributionCalendar.weeks.forEach((week) => {
        week.contributionDays.forEach((day) => {
          if (day.date <= todayStr) daily.push({ date: day.date, commits: day.contributionCount });
        });
      });
      return daily;
    };

    return res.status(200).json({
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
      gitStatus: {
        totalRepos: repos.length,
        publicRepos: repos.filter((r) => !r.private).length,
        privateRepos: repos.filter((r) => r.private).length,
      },
      lastUpdated: new Date().toISOString(),
      commitGraph: {
        currentYear: {
          year: currentYear,
          total: currentData.contributionCalendar.totalContributions,
          totalCommits: currentData.totalCommitContributions,
          daily: makeDaily(currentData),
        },
        previousYear: {
          year: prevYear,
          total: prevData.contributionCalendar.totalContributions,
          totalCommits: prevData.totalCommitContributions,
          daily: makeDaily(prevData),
        },
      },
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: "Failed to fetch github data", detail: String(e) });
  }
}