"use client";

import { Zap, ZapOff } from "lucide-react";
import { setMotionPreference, usePerfProfile } from "@/hooks/use-perf-profile";
import { Button } from "./ui/button";

export default function MotionToggle({ className }: { className?: string }) {
  const { ready, reducedMotion } = usePerfProfile();
  const motionOn = ready ? !reducedMotion : true;
  const Icon = motionOn ? Zap : ZapOff;

  return (
    <Button
      onClick={() => setMotionPreference(reducedMotion ? "on" : "off")}
      aria-pressed={reducedMotion}
      aria-label={motionOn ? "Reduce motion" : "Enable motion"}
      className={
        className ??
        "bg-transparent gap-2 flex text-muted group hover:bg-transparent border-2 text-xs"
      }
      size="sm"
    >
      <Icon className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
      <span className="flex flex-col leading-tight">
        <span className="text-xs font-medium text-foreground/70 transition-colors group-hover:text-foreground">
          {motionOn ? "Reduce motion" : "Enable motion"}
        </span>
      </span>
    </Button>
  );
}
