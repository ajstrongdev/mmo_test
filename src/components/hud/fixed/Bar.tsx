import { Progress, ProgressLabel, ProgressValue } from "#/components/ui/progress";

type BarProps = {
  barType: "Health" | "EXP"
  value: number
}

export function Bar({barType, value}:BarProps) {
  return (
    <div className="">
      <Progress value={value} className="w-200">
        <div className="flex w-full items-center justify-between gap-2">
          <ProgressLabel>{barType}</ProgressLabel>
          <ProgressValue />
        </div>
      </Progress>
    </div>
  );
}