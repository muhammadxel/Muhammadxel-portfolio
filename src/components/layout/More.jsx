"use client";
import { usePathname } from "next/navigation";
import { More } from "@/components/sections";

export default function PageMore() {
  return <More path={usePathname()} />;
}
