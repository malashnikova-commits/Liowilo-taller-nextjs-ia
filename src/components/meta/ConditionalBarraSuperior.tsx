"use client";

import { usePathname } from "next/navigation";
import { BarraSuperior } from "@/components/auth/BarraSuperior";

export function ConditionalBarraSuperior() {
  const pathname = usePathname();
  if (pathname === "/") {
    return null;
  }
  return <BarraSuperior />;
}
