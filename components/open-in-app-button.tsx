'use client'

import { useEffect, useRef, useState } from 'react'

interface OpenInAppButtonProps {
  appDeepLink: string
  webFallbackUrl?: string
  iosStoreUrl?: string
  androidStoreUrl?: string
  buttonText?: string
  buttonClassName?: string
  accentColor?: 'emerald' | 'plum'
}

export function OpenInAppButton({
  appDeepLink,
  webFallbackUrl,
  iosStoreUrl,
  androidStoreUrl,
  buttonText = 'Open in UfitGo Mobile App',
  buttonClassName,
  accentColor = 'emerald',
}: Readonly<OpenInAppButtonProps>) {
  const [status, setStatus] = useState<'idle' | 'opening' | 'failed'>('idle')
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const handleOpenApp = () => {
    if (timerRef.current) clearTimeout(timerRef.current)
    setStatus('opening')

    const startTime = Date.now()
    let didLeavePage = false

    const handleVisibilityChange = () => {
      if (document.hidden) {
        didLeavePage = true
        if (timerRef.current) clearTimeout(timerRef.current)
        setStatus('idle')
      }
    }

    const handlePageHide = () => {
      didLeavePage = true
      if (timerRef.current) clearTimeout(timerRef.current)
      setStatus('idle')
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    window.addEventListener('pagehide', handlePageHide)

    // Attempt to launch the native custom scheme
    window.location.href = appDeepLink

    // If the browser is still visible after 1.6s, the custom scheme did not open the app
    // (either the app is not installed on this device, or the user is on desktop / Expo Go)
    timerRef.current = setTimeout(() => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      window.removeEventListener('pagehide', handlePageHide)

      const elapsed = Date.now() - startTime
      if (!didLeavePage && !document.hidden && elapsed < 3500) {
        setStatus('failed')
      } else {
        setStatus('idle')
      }
    }, 1600)
  }

  const defaultBtnClass =
    accentColor === 'plum'
      ? 'block w-full rounded-full bg-[#581C87] py-4 text-center text-sm font-extrabold text-white shadow-md transition hover:bg-[#3B0764] disabled:opacity-75'
      : 'block w-full rounded-full bg-[#0B5334] py-4 text-center text-sm font-extrabold text-white shadow-md transition hover:bg-[#083F27] disabled:opacity-75'

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={handleOpenApp}
        disabled={status === 'opening'}
        className={buttonClassName || defaultBtnClass}
      >
        {status === 'opening' ? 'Opening UfitGo App…' : buttonText}
      </button>

      {status === 'failed' && (
        <div
          role="alert"
          className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-left text-xs leading-relaxed text-amber-950 shadow-sm"
        >
          <p className="font-extrabold text-amber-900">
            Could not open the UfitGo mobile app on this device
          </p>
          <p className="mt-1 text-amber-800">
            This happens if the standalone UfitGo app is not installed on this phone yet (or if you are testing inside Expo Go / on a computer).
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {webFallbackUrl && (
              <a
                href={webFallbackUrl}
                className="inline-flex items-center rounded-full bg-amber-900 px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-amber-950"
              >
                Continue on Website Instead →
              </a>
            )}
            {iosStoreUrl && (
              <a
                href={iosStoreUrl}
                className="inline-flex items-center rounded-full border border-amber-800 px-3 py-1.5 text-xs font-bold text-amber-900"
              >
                Get iPhone App
              </a>
            )}
            {androidStoreUrl && (
              <a
                href={androidStoreUrl}
                className="inline-flex items-center rounded-full border border-amber-800 px-3 py-1.5 text-xs font-bold text-amber-900"
              >
                Get Android App
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
