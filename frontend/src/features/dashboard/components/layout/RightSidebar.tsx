import AIAssistant from "../AIAssistant/AIAssistant";
import TopRecommendations from "../AIAssistant/TopRecommendations";

export default function RightSidebar() {
  return (
    <aside
      className="
        min-w-0
        w-full
        max-w-[420px]
        self-start
        xl:sticky
        xl:top-6
      "
    >
      <div
        className="
          flex
          flex-col
          gap-6
        "
      >
        <div
          className="
            shrink-0
          "
        >
          <AIAssistant />
        </div>

        <div
          className="
            flex-1
            min-h-[800px]
            overflow-y-auto
            pr-1
            rounded-b-[32px]
            scrollbar-thin
            scrollbar-thumb-white/10
            scrollbar-track-transparent
          "
        >
          <TopRecommendations />
        </div>
      </div>
    </aside>
  );
}