import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'WeFitSave invitation',
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
}

export default async function WefitInvitation({
  searchParams,
}: {
  searchParams: Promise<{ code?: string | string[] }>
}) {
  const raw = (await searchParams).code
  const code = typeof raw === 'string' ? raw.trim().toUpperCase() : ''
  const valid = /^UFIT-GRP-[A-HJ-NP-Z2-9]{6,8}$/.test(code)
  const ios = process.env.WEFIT_IOS_STORE_URL
  const android = process.env.WEFIT_ANDROID_STORE_URL
  return (
    <main className="min-h-screen bg-[#f7f5ef] px-5 py-16 text-[#173c2a]">
      <div className="mx-auto max-w-lg rounded-3xl bg-white p-8 shadow-sm">
        <p className="text-sm font-bold uppercase tracking-wider">UfitGo · WeFitSave</p>
        <h1 className="mt-4 text-3xl font-bold">You&apos;re invited to save together</h1>
        {valid ? (
          <>
            <p className="mt-4 leading-7">Open the app to review the invitation and request to join. The group admin must approve your request.</p>
            <p className="mt-6 text-sm font-bold">Group code</p>
            <p className="mt-2 break-all rounded-xl bg-[#eff8f2] p-4 text-xl font-bold">{code}</p>
            <a className="mt-6 block rounded-full bg-[#075b38] p-4 text-center font-bold text-white"
              href={`ufitgo://wefitsave/join?code=${encodeURIComponent(code)}`}>Open UfitGo</a>
            <p className="mt-6 leading-7">Don&apos;t have the app? Install UfitGo, then reopen this link or enter the group code in WeFitSave.</p>
            {ios && <a className="mt-3 block underline" href={ios}>Download for iPhone</a>}
            {android && <a className="mt-3 block underline" href={android}>Download for Android</a>}
            {!ios && !android && <p className="mt-3">Find UfitGo in your app store when it becomes available.</p>}
            <p className="mt-6 text-sm">You&apos;ll need to sign in and complete your Nigerian account setup before requesting to join.</p>
          </>
        ) : <p className="mt-5">This invitation is invalid. Ask the group admin to share a new link or code.</p>}
      </div>
    </main>
  )
}
