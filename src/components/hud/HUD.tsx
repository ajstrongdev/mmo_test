import { Hotbar } from "@/components/hud/fixed/Hotbar";
import { Bar } from "./fixed/Bar";

export function HUD() {
  return (
    <div className=" pointer-events-none absolute inset-0 z-10 select-none text-foreground">
      <div className="pointer-events-auto absolute bottom-4 left-1/2 flex -translate-x-1/2 flex-col gap-4">
        <Hotbar />
        <div className="grid grid-cols-2 w-fill gap-6">
          <Bar barType="Health" value={40} />
          <Bar barType="EXP" value={2} />
        </div>
      </div>
    </div>
  );
}
