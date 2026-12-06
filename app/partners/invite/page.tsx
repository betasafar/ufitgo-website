import type { Metadata } from "next"
import { TeamInvitationLink } from "./team-invitation-link"

export const metadata: Metadata = {
  title: "Join a UfitGo Partners team",
  description: "Open your UfitGo Partners team invitation.",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
}

export default function TeamInvitationPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f5ef] px-5 py-12">
      <section className="w-full max-w-lg rounded-3xl border border-[#e1e6df] bg-white p-7 shadow-sm sm:p-10">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-[#eaf4ed] px-4 py-2 text-sm font-bold text-[#0b5334]">
          <span aria-hidden="true">●</span>
          UfitGo Partners
        </div>
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0b7a50]">Team invitation</p>
        <h1 className="mt-3 font-serif text-3xl font-bold leading-tight text-[#17201c] sm:text-4xl">
          You&apos;re invited to join a team
        </h1>
        <p className="mt-4 leading-7 text-[#52605a]">
          Continue in the UfitGo Partners app to accept your invitation and set up your team-member account.
        </p>
        <TeamInvitationLink />
        <p className="mt-7 border-t border-[#e6ebe7] pt-5 text-sm leading-6 text-[#68736d]">
          This invitation link expires after 7 days and can only be used by the invited email address.
          Opening this page does not accept or use the invitation.
        </p>
      </section>
    </main>
  )
}
