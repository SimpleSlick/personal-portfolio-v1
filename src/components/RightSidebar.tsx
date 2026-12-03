import BackgroundBanner from "./BackgroundBanner";
import LanguageTools from "./LanguageTools";

const RightSidebar = () => {
  return (
    <div className="flex w-full min-w-0 flex-col gap-6">
        <BackgroundBanner />
        <LanguageTools />
    </div>
  )
}

export default RightSidebar