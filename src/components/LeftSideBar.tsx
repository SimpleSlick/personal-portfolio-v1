import ProfileCard from "./profileCard";
import PopularRepo from "./PopularRepo";

const LeftSideBar = () => {
  return (
    <aside className="flex w-full flex-col items-center gap-8">
        <ProfileCard />
        <PopularRepo />
    </aside>
  )
}

export default LeftSideBar