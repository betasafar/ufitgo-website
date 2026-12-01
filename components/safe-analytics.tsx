"use client"

import { Analytics } from "@vercel/analytics/next"
import { usePathname } from "next/navigation"

export function SafeAnalytics() {
  return usePathname() === "/account/setup" ? null : <Analytics />
}
