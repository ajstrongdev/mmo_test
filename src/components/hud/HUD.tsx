import { Hotbar } from "@/components/hud/fixed/Hotbar";
import { Bar } from "./fixed/Bar";

export function HUD() {
  return (
    <div className=" pointer-events-none absolute inset-0 z-10 select-none text-foreground">
      <Hotbar />
      <div className=" pointer-events-auto absolute top-8 left-1/2 flex -translate-x-1/2 gap-8 grid-cols-2">
        <Bar barType="Health" value={40} />
        <Bar barType="EXP" value={2} />
      </div>
    </div>
  );
}
