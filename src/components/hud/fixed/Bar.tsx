import { Progress, ProgressLabel, ProgressValue } from "#/components/ui/progress";
import { Cross } from "lucide-react";

type BarProps = {
  barType: "Health" | "EXP";
  value: number;
};

const barIcons = {
  Health: <Cross />,
  EXP: <span>EXP</span>,
};

export function Bar({ barType, value }: BarProps) {
  return (
    <div className="">
      <Progress
        value={value}
        className="flex flex-col w-100 gap-1 [&_[data-slot=progress-track]]:h-5 [&_[data-slot=progress-track]]:rounded-full"
      >
        <div className="flex w-full items-center justify-between">
          <ProgressLabel className="flex items-center justify-between">
            {barIcons[barType]}
          </ProgressLabel>
          <ProgressValue />
        </div>
      </Progress>
    </div>
  );
}
