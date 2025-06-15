
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { User as UserIcon } from "lucide-react";
import WorkerProfileEditModal from "@/components/WorkerProfileEditModal";
import { useTranslate } from "@/utils/translate";

type Props = {
  userId: string;
};

const WorkerProfileEditButton = ({ userId }: Props) => {
  const [open, setOpen] = useState(false);
  const t = useTranslate();
  return (
    <>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setOpen(true)}
            className="flex items-center justify-center p-2"
            aria-label={t("Update Profile")}
          >
            <UserIcon className="w-5 h-5" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>{t("Update Profile")}</TooltipContent>
      </Tooltip>
      <WorkerProfileEditModal userId={userId} open={open} setOpen={setOpen} />
    </>
  );
};

export default WorkerProfileEditButton;
