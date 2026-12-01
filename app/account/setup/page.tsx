import type { Metadata } from 'next'
import { CustomerSetupLink } from './setup-link'

export const metadata: Metadata = {
  title: 'Set up your UfitGo account',
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
}

export default function CustomerSetupPage() {
  return (
    <main className="min-h-screen bg-[#f7f5ef] px-5 py-16 text-[#173c2a]">
      <div className="mx-auto max-w-lg rounded-3xl bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold">Set up your UfitGo account</h1>
        <p className="mt-4 leading-7">Create your password here, then log in to the UfitGo app.</p>
        <CustomerSetupLink />
        <p className="mt-6 leading-7">If UfitGo is not installed, find it in your app store.</p>
      </div>
    </main>
  )
}
