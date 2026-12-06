"use client"

import { useEffect, useState } from "react"

type InvitationLinkState =
  | { status: "loading" }
  | { status: "ready"; href: string }
  | { status: "invalid" }

export function TeamInvitationLink() {
  const [link, setLink] = useState<InvitationLinkState>({ status: "loading" })

  useEffect(() => {
    const readInvitation = () => {
      const token = new URLSearchParams(window.location.hash.slice(1)).get("token")
      if (!token || !/^[A-Za-z0-9_-]{43}$/.test(token)) {
        setLink({ status: "invalid" })
        return
      }

      const appLink = new URL("ufitgo-partners://team-invite")
      appLink.searchParams.set("token", token)
      setLink({ status: "ready", href: appLink.toString() })
    }

    readInvitation()
    window.addEventListener("hashchange", readInvitation)
    return () => window.removeEventListener("hashchange", readInvitation)
  }, [])

  if (link.status === "loading") {
    return <p className="mt-7 text-sm text-[#68736d]">Preparing your secure invitation…</p>
  }

  if (link.status === "invalid") {
    return (
      <div role="alert" className="mt-7 rounded-2xl border border-[#f1d8a8] bg-[#fff9eb] p-4 text-sm leading-6 text-[#654b1c]">
        This invitation link is incomplete or invalid. Please open the full link from your email or ask the organisation owner to resend it.
      </div>
    )
  }

  return (
    <div className="mt-7">
      <a
        href={link.href}
        className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-[#0b5334] px-5 py-3 text-center font-bold text-white transition-colors hover:bg-[#08452b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b5334]"
      >
        Open UfitGo Partners
      </a>
      <p className="mt-3 text-center text-sm leading-6 text-[#68736d]">
        If the app does not open, make sure UfitGo Partners is installed on this device, then open this invitation again.
      </p>
    </div>
  )
}
