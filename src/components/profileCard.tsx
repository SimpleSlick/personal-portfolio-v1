import githubData from "../data/github-data.json";

const ProfileCard = () => {
  const { user } = githubData;

  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <img
          src={user.avatar}
          alt={user.name}
          className="h-38 w-38 rounded-full border border-white object-cover md:h-40 md:w-40"
        />

        <span className="absolute bottom-2 right-2 h-4 w-4 rounded-full border-2 border-[#121212] bg-green-500" />
      </div>

      <h1 className="mt-4 text-center text-xl font-semibold text-white">
        {user.name}
      </h1>
      <p className="text-sm text-zinc-400">@{user.login}</p>

      {/* Followers and Following */}
      <div className="mt-4 flex items-center gap-4 text-sm text-zinc-300">
        <span>
          <span className="font-semibold text-white">{user.followers}</span>{" "}
          followers
        </span>
        <span className="h-1 w-1 rounded-full bg-zinc-600" />
        <span>
          <span className="font-semibold text-white">{user.following}</span>{" "}
          following
        </span>
      </div>

      {/* public and private count */}
      <div className="mt-3 flex items-center gap-3 text-xs text-zinc-400">
        <span className="rounded-full border border-zinc-700 px-2.5 py-1">
          {user.public_repos} public repos
        </span>
        <span className="rounded-full border border-zinc-700 px-2.5 py-1">
          {user.total_private_repos} private repos
        </span>
      </div>
    </div>
  );
};

export default ProfileCard;