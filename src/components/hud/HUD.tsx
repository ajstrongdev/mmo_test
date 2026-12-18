import { Hotbar } from "@/components/hud/fixed/Hotbar";

export function HUD() {
  return (
    <div className=" pointer-events-none absolute inset-0 z-10 select-none text-foreground">
      <Hotbar />
    </div>
  );
}
