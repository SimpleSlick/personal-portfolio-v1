import LeftSideBar from "./components/LeftSideBar";
import RightSidebar from "./components/RightSidebar";

const App = () => {
  return (
    <div className="min-h-screen w-full bg-[#121212] text-white">
      <div className="grid w-full grid-cols-1 gap-0 md:grid-cols-[320px_1fr]">
        <div className="w-full p-6 md:border-r md:border-zinc-800 md:p-8">
          <LeftSideBar />
        </div>
        <div className="w-full min-w-0 p-6 pt-0 md:p-8 md:pl-8">
          <RightSidebar />
        </div>
      </div>
    </div>
  );
};

export default App;
