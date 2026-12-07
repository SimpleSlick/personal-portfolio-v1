import ProfileCard from "./profileCard";
import PopularRepo from "./PopularRepo";

const LeftSideBar = () => {
  return (
    <aside className="flex w-full min-w-0 flex-col items-stretch gap-6">
      <ProfileCard />
      <PopularRepo />
    </aside>
  );
};

export default LeftSideBar;