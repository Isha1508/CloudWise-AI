import MainContent from "./MainContent";
import RightSidebar from "./RightSidebar";

export default function DashboardGrid() {
  return (
    <main
      className="
        mx-auto
        w-full
        max-w-none
        px-6
        py-8
        2xl:px-8
      "
    >
      <div
        className="
          grid
          items-start
          gap-8
          xl:grid-cols-[minmax(0,1fr)_360px]
          2xl:grid-cols-[minmax(0,1fr)_380px]
        "
      >
        <div className="min-w-0">
          <MainContent />
        </div>

        <div className="min-w-0">
          <RightSidebar />
        </div>
      </div>
    </main>
  );
}