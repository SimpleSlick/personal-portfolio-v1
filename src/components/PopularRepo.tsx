import githubData from "../data/github-data.json";

const PopularRepo = () => {
    const {allRepos} = githubData;

    const FEATURED_REPO = [
        {
            title: "KingdomArcade",
            parentRepo: "Terminal_Projects",
            path: "KingdomArcade",
            language: "Java"
        },
        {
            title: "Pong",
            parentRepo: "Frontend-projects",
            path: "Pong",
            language: "Python"
        },
        {
            title: "Tetris",
            parentRepo: "Frontend-projects",
            path: "Tetris",
            language: "Javascript"
        },
        {
            title: "Tic_Tac_Toe",
            parentRepo: "Frontend-Projects",
            path: "Tic_Tac_Toe",
            language: "Javascript"
        }
    ]

    const getParentRepo = (parentRepo: string) =>{
        allRepos.find((r) => r.name.toLowerCase() === parentRepo.toLowerCase());
    }

  return (
    <section className="w-full border border-white bg-transparent p-5">
        {/* Title */}
        <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-semibold text-white">Popular Repositories</h2>
        </div>

        <div className="flex flex-col gap-4">

            {FEATURED_REPO.map((project) => {
                const parent = getParentRepo(project.parentRepo);

                const url = `https://github.com/SimpleSlick/${project.parentRepo}/tree/main/${project.path}`;

                return(
                    <a 
                key={project.title}
                href={url}
                target="_blank"
                rel="noreferrer"
                className="group block border-b border-zinc-800 pb-4 last:border-0 last:pb-0">
                    <div className="flex items-start justify-between gap-3">
                        <h3 className="text-sm font-medium text-white group-hover:text-green-400 group-hover:underline">
                            {project.title}
                        </h3>
                    </div>

                    <div className="mt-2 flex items-center gap-3 text-[11px] text-zinc-500">
                        {project.language && (
                            <span className="flex items-center gap-1.5">
                                <span className="h-2 w-2 rounded-full bg-green-500" />
                                {project.language}
                            </span>
                        )}

                        <span className="text-zinc-600">
                            {project.parentRepo} / {project.path}
                        </span>
                    </div>
                </a>
                )
            })}
        </div>
    </section>
  )
}

export default PopularRepo