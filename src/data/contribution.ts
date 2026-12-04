import githubData from "./github-data.json";

const daily = githubData.commitGraph.currentYear.daily;


export const contributions = daily.map((d, index) =>({
    date: d.date,
    week: Math.floor(index / 7),
    day: index % 7,
    count: d.commits
}));

export const totalCommits = githubData.commitGraph.currentYear.totalCommits;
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
export const popularRepos = githubData.popularRepos;