import {
  commitLastYear,
  commitThisYear,
  repoCount,
  totalAchievements,
} from "../data/contribution";

const status = () => {
    const rows = [
        {label: "Activity This Year: ", value: commitThisYear},
        {label: "Activity Last Year: ", value: commitLastYear},
        {label: "Total Repos: ", value: repoCount},
        {label: "Achievements Achieved: ", value: totalAchievements},
    ];

  return (
  <div className="flex h-full flex-col rounded-xl border border-zinc-800 bg-[#050b07] p-5">
    <p className="font-mono text-[13px] leading-6 text-green-400">
        Stats
    </p>

    <ul className="space-y-2.5">
        {rows.map((r) =>(
            <li key={r.label} className="font-mono text-[13px] leading-6 text-green-500">
                {r.label}:{" "}
                <span className="font-semibold text-green-300">{r.value}</span>
            </li>
        ))}
    </ul>
  </div>
);
};

export default status;
