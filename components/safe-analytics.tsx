"use client"

import { Analytics } from "@vercel/analytics/next"
import { usePathname } from "next/navigation"

export function SafeAnalytics() {
  const pathname = usePathname()
  return pathname === "/account/setup" || pathname === "/partners/invite" ? null : <Analytics />
}
