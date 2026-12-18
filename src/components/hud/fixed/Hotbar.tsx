import { Button } from "@/components/ui/button";

const keys = ["1", "2", "3", "4", "5", "Q", "E", "R", "F", "T", "C", "V"];

export function Hotbar() {
  return (
    <div className="pointer-events-auto absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-1">
      {keys.map((key) => (
        <Button
          key={key}
          variant="outline"
          aria-label={`Hotbar slot ${key}`}
          className="relative size-12 rounded-sm bg-card/30 p-0 border-none"
        >
          <span className="absolute left-1 top-1 text-[12px] text-foreground/30 font-bold">
            {key}
          </span>
        </Button>
      ))}
    </div>
  );
}
