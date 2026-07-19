"use client";

import { usePathname } from "next/navigation";
import MotionNudge from "@/components/motion-nudge";

export default function AppOverlays() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <>
      {isHome && <MotionNudge />}
    </>
  );
}
