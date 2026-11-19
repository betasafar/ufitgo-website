import type { Metadata } from 'next'
import { OpenInAppButton } from '@/components/open-in-app-button'

export const metadata: Metadata = {
  title: 'WeFitSave invitation',
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
}

export default async function WefitInvitation({
  searchParams,
}: Readonly<{
  searchParams: Promise<{ code?: string | string[] }>
}>) {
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
            <p className="mt-4 leading-7">
              Use the group pool code below inside the UfitGo mobile app to review the group goal and request to join. Your group admin must approve your request before you can contribute.
            </p>
            <p className="mt-6 text-xs font-bold uppercase tracking-wider text-[#075b38]">
              Group Pool Code
            </p>
            <p className="mt-2 select-all break-all rounded-xl border border-[#cce8d6] bg-[#eff8f2] p-4 text-center font-mono text-2xl font-bold tracking-wider">
              {code}
            </p>
            <div className="mt-6 rounded-2xl bg-[#f7f5ef] p-4 text-sm leading-6">
              <p className="font-bold text-[#173c2a]">How to join in 3 steps:</p>
              <ol className="mt-2 list-decimal space-y-1 pl-5">
                <li>Copy the <strong>{code}</strong> group code above.</li>
                <li>Open <strong>UfitGo</strong> → <strong>Plan &amp; Save</strong> → <strong>WeFitSave</strong> → <strong>Join with Code</strong>.</li>
                <li>Submit your request and wait for the Group Admin to approve your membership.</li>
              </ol>
            </div>
            <div className="mt-6">
              <OpenInAppButton
                appDeepLink={`ufitgo://wefitsave/join?code=${encodeURIComponent(code)}`}
                iosStoreUrl={ios}
                androidStoreUrl={android}
                buttonText="Already have UfitGo installed? Open in App"
              />
            </div>
            <p className="mt-6 leading-7">
              Don&apos;t have the app yet? Install UfitGo, sign in, complete your Nigerian account setup, and enter the group code in WeFitSave.
            </p>
            {ios && <a className="mt-3 block underline" href={ios}>Download for iPhone</a>}
            {android && <a className="mt-3 block underline" href={android}>Download for Android</a>}
            {!ios && !android && <p className="mt-3">Find UfitGo in your app store when it becomes available.</p>}
          </>
        ) : <p className="mt-5">This invitation is invalid. Ask the group admin to share a new link or code.</p>}
      </div>
    </main>
  )
}
