import BackgroundBanner from "./BackgroundBanner";
import LanguageTools from "./LanguageTools";
import ContributionGraph from "./contributionGraph";
import HeartBeat from "./heartBeat";

const RightSidebar = () => {
  return (
    <div className="flex w-full min-w-0 flex-col gap-6">
        <BackgroundBanner />
        <LanguageTools />
        <ContributionGraph />
        <HeartBeat />
    </div>
  )
}

export default RightSidebar