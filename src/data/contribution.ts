import githubData from "./github-data.json";

const daily = githubData.commitGraph.currentYear.daily;

export const contributions = daily.map((d, index) =>({
    date: d.date,
    week: Math.floor(index / 7),
    day: index % 7,
    count: d.commits
}));

export const totalCommits = githubData.commitGraph.currentYear.total;
export const weeklyTotals: number[] = [];
const weekCount = Math.ceil(daily.length / 7);

for(let week = 0; week < weekCount; week++){
    let sum = 0;
    for(const c of contributions){
        if(c.week == week) sum += c.count;
    }
    weeklyTotals.push(sum);
}

export const user = githubData.user;
export const allRepos = githubData.allRepos;
export const languages = githubData.languages;

// ---------- doughnut chart data - already calculated ----------
const LANG_COLORS: Record<string, string> = {
  Java: "#f89820",
  JavaScript: "#f7df1e",
  TypeScript: "#3178c6",
  Python: "#3776ab",
  CSS: "#663399",
  HTML: "#e34c26",
  C: "#555555",
  "C++": "#f34b7d",
  "C#": "#178600",
  Kotlin: "#7f52ff",
  Dart: "#00b4ab",
  Go: "#00add8",
  Rust: "#dea584",
  Shell: "#89e051",
  Dockerfile: "#384d54",
};

const FALLBACK_COLORS = ["#38e1ff", "#a78bfa", "#f472b6", "#34d399", "#fbbf24"];

const totalLanguageBytes = Object.values(
  githubData.languages ?? {}
).reduce((sum, v) => sum + (v as number), 0);

// Sorted, top 5, % + colour already done - tsx just renders it
export const doughnutLanguages = Object.entries(githubData.languages ?? {})
  .map(([name, value]) => ({ name, value: value as number }))
  .sort((a, b) => b.value - a.value)
  .slice(0, 5)
  .map((l, i) => ({
    name: l.name,
    value: l.value,
    percent:
      totalLanguageBytes === 0
        ? 0
        : Math.round((l.value / totalLanguageBytes) * 100),
    color: LANG_COLORS[l.name] ?? FALLBACK_COLORS[i % FALLBACK_COLORS.length],
  }));
  
export const popularRepos = githubData.popularRepos;

// status data
export const commitThisYear = githubData.commitGraph.currentYear.totalCommits;
export const commitLastYear = githubData.commitGraph.previousYear?.total ?? 0;
export const repoCount = githubData.allRepos.length;
export const achievements = githubData.achievements ?? [];
export const totalAchievements = githubData.totalAchievements;