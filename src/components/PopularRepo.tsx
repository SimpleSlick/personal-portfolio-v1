import githubData from "../data/github-data.json";

const PopularRepo = () => {
    const {allRepos} = githubData;

  return (
    <section className="w-full border border-white bg-transparent p-5">
        {/* Title */}
        <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-semibold text-white">Popular Repositories</h2>
        </div>

        <div className="flex flex-col gap-4">
            {allRepos.map((repo) =>(
                <a 
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="group block border-b border-zinc-800 pb-4 last:border-0 last:pb-0">
                    <div className="flex items-start justify-between gap-3">
                        <h3 className="text-sm font-medium text-white group-hover:green-400 group-hover:underline">
                            {repo.name}
                        </h3>
                        <span className="flex shrink-0 items-center gap-1 text-xs text-zinc-400">
                            <span className="text-yellow-400">★</span>
                            {repo.stars}
                        </span>
                    </div>

                    {repo.description && (
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                            {repo.description}
                        </p>
                    )}

                    <div className="mt-2 flex items-center gap-3 text-[11px] text-zinc-500">
                        {repo.language && (
                            <span className="flex items-center gap-1.5">
                                <span className="h-2 w-2 rounded-full bg-green-500" />
                                {repo.language}
                            </span>
                        )}
                        <span>
                            Updated {new Date(repo.updated).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short"
                            })}
                        </span>
                    </div>
                </a>
            ))}
        </div>
    </section>
  )
}

export default PopularRepo