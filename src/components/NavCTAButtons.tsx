
import { Button } from "@/components/ui/button";
import { Heart, Plus } from "lucide-react";
import { useTranslate } from "@/utils/translate";
import { cn } from "@/lib/utils";

type Props = {
  userType: "customer" | "worker";
  currentView: "browse" | "matches" | "my-jobs";
  setCurrentView: (v: "browse" | "matches" | "my-jobs") => void;
  onMatchesClick: () => void;
  onMyJobsClick: () => void;
  onPostJobClick?: () => void;
  showPostJob: boolean;
};

const NavCTAButtons = ({
  userType,
  currentView,
  setCurrentView,
  onMatchesClick,
  onMyJobsClick,
  onPostJobClick,
  showPostJob,
}: Props) => {
  const t = useTranslate();

  return (
    <div className="w-full">
      {/* Navigation Section */}
      <div
        className={cn(
          "flex overflow-x-auto whitespace-nowrap gap-1 sm:gap-2 rounded-lg shadow-sm mb-2",
          "bg-white"
        )}
      >
        <Button
          variant={currentView === "browse" ? "default" : "ghost"}
          className="flex-1 min-w-[180px] sm:min-w-0 px-2 sm:px-4 py-2 sm:py-2 truncate"
          onClick={() => setCurrentView("browse")}
        >
          {userType === "customer"
            ? t("Trouver des intervenants")
            : t("Trouver des missions")}
        </Button>
        {userType === "customer" && (
          <Button
            variant={currentView === "my-jobs" ? "default" : "ghost"}
            className="flex-1 min-w-[150px] sm:min-w-0 px-2 sm:px-4 py-2 sm:py-2 truncate"
            onClick={onMyJobsClick}
          >
            {t("Mes missions")}
          </Button>
        )}
        <Button
          variant={currentView === "matches" ? "default" : "ghost"}
          className="flex-1 min-w-[150px] sm:min-w-0 px-2 sm:px-4 py-2 sm:py-2 flex items-center gap-2 truncate"
          onClick={onMatchesClick}
        >
          <Heart className="w-4 h-4" />
          {t("Correspondances")}
        </Button>
      </div>
      {/* CTA for post job */}
      {showPostJob && (
        <div className="w-full py-1">
          <Button
            onClick={onPostJobClick}
            variant="secondary"
            className="w-full flex items-center justify-center gap-2 font-semibold"
          >
            <Plus className="w-4 h-4" />
            {t("Publier une mission")}
          </Button>
        </div>
      )}
    </div>
  );
};

export default NavCTAButtons;
