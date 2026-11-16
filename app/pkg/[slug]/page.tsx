import type { Metadata } from 'next'
import Link from 'next/link'
import { getPackage, formatNaira } from '@/lib/packages'
import { OpenInAppButton } from '@/components/open-in-app-button'

type Props = {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ ref?: string | string[] }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const pkg = await getPackage(slug)
  if (!pkg) {
    return {
      title: 'Explore Sacred Journeys on UfitGo',
      description: 'Compare verified Umrah & Hajj packages, save with UfitSave or WeFitSave, and book with confidence.',
    }
  }
  const priceLabel = pkg.priceOnRequest ? 'Price on request' : `From ${formatNaira(pkg.priceFrom)}`
  const description = `${pkg.duration} Days · ${pkg.operator.name} (${priceLabel}). Tap to view full itinerary & book on UfitGo.`

  return {
    title: `${pkg.name} | UfitGo`,
    description,
    openGraph: {
      title: `${pkg.name} — ${priceLabel}`,
      description,
      images: pkg.heroImage ? [{ url: pkg.heroImage }] : undefined,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${pkg.name} — ${priceLabel}`,
      description,
      images: pkg.heroImage ? [pkg.heroImage] : undefined,
    },
  }
}

export default async function SharedPackageBridgePage({ params, searchParams }: Readonly<Props>) {
  const { slug } = await params
  const resolvedSearch = await searchParams
  const rawRef = resolvedSearch.ref
  const refCode = typeof rawRef === 'string' ? rawRef.trim().toUpperCase() : ''

  const pkg = await getPackage(slug)
  const resolvedSlugOrId = pkg?.slug || slug
  const resolvedWebId = pkg?.id || slug
  const appDeepLink = `ufitgo://pkg/${encodeURIComponent(resolvedSlugOrId)}${
    refCode ? `?ref=${encodeURIComponent(refCode)}` : ''
  }`
  const webPackageUrl = `/packages/${encodeURIComponent(resolvedWebId)}${
    refCode ? `?ref=${encodeURIComponent(refCode)}` : ''
  }`
  const iosStoreUrl = process.env.WEFIT_IOS_STORE_URL
  const androidStoreUrl = process.env.WEFIT_ANDROID_STORE_URL

  return (
    <main className="min-h-screen bg-[#082217] px-4 py-12 text-[#111815]">
      <div className="mx-auto max-w-md overflow-hidden rounded-3xl bg-[#F4F6F5] shadow-2xl">
        {/* Top Brand Banner */}
        <div className="bg-[#0B5334] px-6 py-5 text-center text-white">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#A7F3D0]">
            UFITGO · VERIFIED PILGRIMAGE PACKAGE
          </p>
          <h1 className="mt-2 text-2xl font-extrabold leading-tight">
            {pkg ? pkg.name : 'Sacred Journey Package'}
          </h1>
          {pkg && (
            <p className="mt-1 text-sm font-semibold text-white/85">
              By {pkg.operator.name} {pkg.operator.verified ? '✓' : ''}
            </p>
          )}
        </div>

        <div className="space-y-4 p-5">
          {pkg ? (
            <>
              <div className="rounded-2xl bg-white p-4 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  Package Price
                </p>
                <p className="mt-1 text-2xl font-extrabold text-[#0B5334]">
                  {pkg.priceOnRequest ? 'Price on Request' : formatNaira(pkg.priceFrom)}
                  {!pkg.priceOnRequest && (
                    <span className="ml-1 text-xs font-medium text-[#64748B]">/ person</span>
                  )}
                </p>
                <div className="mt-4 space-y-2 border-t border-slate-100 pt-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Journey Type</span>
                    <span className="font-bold uppercase text-[#111815]">{pkg.type || 'Umrah / Hajj'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Duration</span>
                    <span className="font-bold text-[#111815]">{pkg.duration} Days</span>
                  </div>
                  {pkg.departureCity && pkg.departureCity !== 'Unknown' && (
                    <div className="flex justify-between">
                      <span className="text-[#64748B]">Departure City</span>
                      <span className="font-bold text-[#111815]">{pkg.departureCity}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Payment Plan</span>
                    <span className="font-bold text-[#059669]">
                      {pkg.installmentEligible ? 'Installments & Save-to-Book' : 'Full or Save-to-Book'}
                    </span>
                  </div>
                </div>
              </div>

              {pkg.highlights && pkg.highlights.length > 0 && (
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Key Inclusions
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {pkg.highlights.slice(0, 6).map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-semibold text-[#065F46]"
                      >
                        ✓ {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="rounded-2xl bg-white p-5 text-center shadow-sm">
              <p className="text-sm text-[#475569]">
                Open this package in the UfitGo mobile app or website to inspect the full itinerary, hotel distance to Haram, and flexible Halal payment options.
              </p>
            </div>
          )}

          {refCode && (
            <div className="rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5] p-3.5 text-center">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#065F46]">
                Shared Referral Code Attached
              </p>
              <p className="mt-0.5 font-mono text-base font-extrabold text-[#0B5334]">
                {refCode}
              </p>
            </div>
          )}

          <div className="space-y-2.5 pt-2">
            <OpenInAppButton
              appDeepLink={appDeepLink}
              webFallbackUrl={webPackageUrl}
              iosStoreUrl={iosStoreUrl}
              androidStoreUrl={androidStoreUrl}
              buttonText="Open in UfitGo Mobile App"
              accentColor="emerald"
            />
            <Link
              href={webPackageUrl}
              className="block w-full rounded-full border-2 border-[#0B5334] bg-white py-3.5 text-center text-sm font-extrabold text-[#0B5334] transition hover:bg-[#ECFDF5]"
            >
              View Full Package on Website
            </Link>
          </div>

          {(iosStoreUrl || androidStoreUrl) && (
            <div className="flex items-center justify-center gap-4 pt-2 text-xs font-semibold text-[#475569]">
              {iosStoreUrl && (
                <a href={iosStoreUrl} className="underline">
                  Download for iPhone
                </a>
              )}
              {androidStoreUrl && (
                <a href={androidStoreUrl} className="underline">
                  Download for Android
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
