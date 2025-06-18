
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
          className="flex-1 min-w-0 px-1 sm:px-4 py-2 text-xs sm:text-sm truncate"
          onClick={() => setCurrentView("browse")}
        >
          {userType === "customer"
            ? t("Find Workers") // Corrected Key
            : t("Find Jobs")}    // Corrected Key
        </Button>
        {userType === "customer" && (
          <Button
            variant={currentView === "my-jobs" ? "default" : "ghost"}
            className="flex-1 min-w-0 px-1 sm:px-4 py-2 text-xs sm:text-sm truncate"
            onClick={onMyJobsClick}
          >
            {t("My Jobs")} {/* Corrected Key */}
          </Button>
        )}
        <Button
          variant={currentView === "matches" ? "default" : "ghost"}
          className="flex-1 min-w-0 px-1 sm:px-4 py-2 text-xs sm:text-sm flex items-center gap-2 truncate"
          onClick={onMatchesClick}
        >
          <Heart className="w-4 h-4" />
          {t("Matches")} {/* Corrected Key */}
        </Button>
      </div>
      {/* CTA for post job */}
      {showPostJob && (
        <div className="w-full py-1">
          <Button
            onClick={onPostJobClick}
            variant="secondary"
            className="w-full flex items-center justify-center gap-2 font-semibold text-xs sm:text-sm" // Added font size adjustment
          >
            <Plus className="w-4 h-4" />
            {t("Post a Job")} {/* Corrected Key */}
          </Button>
        </div>
      )}
    </div>
  );
};

export default NavCTAButtons;
