"use client"

import { SessionProvider } from "next-auth/react"
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from "react"
import { InactivityTracker } from "./inactivity-tracker"
import { SessionReauthModal } from "./session-reauth-modal"
import { LastAuthMethodRecorder } from "./last-auth-method-recorder"
import { PostHogAnalytics } from "./posthog-provider"
import { usePathname } from "next/navigation"

export function Providers({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isSensitivePage = pathname === "/account/setup" || pathname === "/partners/invite"
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000, // 1 minute
      },
    },
  }))

  return (
    <QueryClientProvider client={queryClient}>
      <SessionProvider>
        {!isSensitivePage && <PostHogAnalytics />}
        <LastAuthMethodRecorder />
        <InactivityTracker />
        <SessionReauthModal />
        {children}
      </SessionProvider>
    </QueryClientProvider>
  )
}
