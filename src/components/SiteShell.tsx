import { useEffect, useState, type ReactNode } from 'react'
import { Download, ExternalLink, Heart, Home, Image as ImageIcon, Keyboard, Sparkles, X } from 'lucide-react'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

const DISMISS_KEY = 'so95-pwa-install-dismissed'
const DISMISS_TTL_MS = 24 * 60 * 60 * 1000

const NAV_ITEMS = [
  { label: 'Trang chủ', short: 'Home', href: '/', icon: Home },
  { label: 'GoTV', short: 'GoTV', href: '/gotv/', icon: Keyboard },
  { label: 'Tết', short: 'Tết', href: '/tet/', icon: Sparkles },
  { label: 'Wedding', short: 'Wedding', href: '/wedding/', icon: Heart },
  { label: 'ASCII Art', short: 'ASCII', href: '/Image-to-ASCII-Art-Converter.html', icon: ImageIcon },
]

function isStandalone(): boolean {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as unknown as { standalone?: boolean }).standalone === true
  )
}

function isIosSafari(): boolean {
  const ua = window.navigator.userAgent
  return /iPhone|iPad|iPod/i.test(ua) && /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS/i.test(ua)
}

function wasRecentlyDismissed(): boolean {
  try {
    const raw = localStorage.getItem(DISMISS_KEY)
    return raw ? Date.now() - Number(raw) < DISMISS_TTL_MS : false
  } catch {
    return false
  }
}

function PwaInstallControls() {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null)
  const [showBanner, setShowBanner] = useState(false)
  const [iosGuide, setIosGuide] = useState(false)

  useEffect(() => {
    if (isStandalone()) return

    const onPrompt = (e: Event) => {
      e.preventDefault()
      setDeferred(e as BeforeInstallPromptEvent)
      if (!wasRecentlyDismissed()) {
        window.setTimeout(() => setShowBanner(true), 1200)
      }
    }
    const onInstalled = () => {
      setDeferred(null)
      setShowBanner(false)
      setIosGuide(false)
    }

    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('appinstalled', onInstalled)

    let iosTimer: number | undefined
    if (isIosSafari() && !wasRecentlyDismissed()) {
      iosTimer = window.setTimeout(() => {
        setIosGuide(true)
        setShowBanner(true)
      }, 1500)
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt)
      window.removeEventListener('appinstalled', onInstalled)
      if (iosTimer) window.clearTimeout(iosTimer)
    }
  }, [])

  const installNow = async () => {
    if (!deferred) return
    await deferred.prompt()
    await deferred.userChoice
    setDeferred(null)
    setShowBanner(false)
  }

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()))
    } catch {
      // ignore storage errors
    }
    setShowBanner(false)
  }

  return (
    <>
      {deferred && (
        <button
          type="button"
          onClick={installNow}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-brand px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-indigo-500"
        >
          <Download className="h-3.5 w-3.5" />
          Cài App
        </button>
      )}

      {showBanner && (deferred || iosGuide) && (
        <div
          role="dialog"
          aria-label="Cài đặt ứng dụng SO95"
          className="fixed inset-x-3 bottom-20 z-[80] mx-auto max-w-md rounded-2xl border border-accent/35 bg-[#101018]/95 p-4 shadow-[0_18px_48px_rgba(0,0,0,0.65)] backdrop-blur-2xl md:right-5 md:bottom-6 md:left-auto"
        >
          <button
            type="button"
            onClick={dismiss}
            aria-label="Đóng"
            className="absolute top-3 right-3 cursor-pointer rounded-full p-1 text-zinc-400 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="flex items-start gap-3 pr-6">
            <img
              src="/icons/icon-192.png"
              alt="SO95"
              className="h-11 w-11 shrink-0 rounded-xl border border-white/10"
            />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white">Cài ứng dụng SO95</p>
              <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
                {iosGuide
                  ? 'Nhấn nút Chia sẻ (↑) rồi chọn “Thêm vào màn hình chính” để dùng như app.'
                  : 'Mở nhanh toàn bộ GoTV, Tết, Wedding & ASCII Art ngay từ màn hình chính.'}
              </p>
            </div>
          </div>

          {!iosGuide && deferred && (
            <div className="mt-3.5 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={dismiss}
                className="cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium text-zinc-400 hover:text-white"
              >
                Để sau
              </button>
              <button
                type="button"
                onClick={installNow}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-gradient-to-r from-accent via-amber-200 to-pink-200 px-4 py-1.5 text-xs font-semibold text-zinc-950"
              >
                <Download className="h-3.5 w-3.5" />
                Cài đặt ngay
              </button>
            </div>
          )}
        </div>
      )}
    </>
  )
}

interface SiteShellProps {
  activePath: string
  children: ReactNode
}

export function SiteShell({ activePath, children }: SiteShellProps) {
  return (
    <div className="min-h-screen flex flex-col text-zinc-100">
      <header className="sticky top-0 z-50 border-b border-border-subtle/80 bg-canvas/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-5 sm:py-3.5">
          <a
            href="/"
            className="flex items-center gap-2.5 font-semibold tracking-tight text-white hover:text-brand-soft transition-colors"
          >
            <img src="/so95-logo.svg" alt="SO95" className="h-7 w-7 object-contain" />
            <span>isthaison</span>
          </a>

          <nav aria-label="Điều hướng chính" className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
              const active = activePath === href
              return (
                <a
                  key={href}
                  href={href}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-brand/15 text-brand-soft ring-1 ring-brand/30'
                      : 'text-zinc-400 hover:bg-surface-hover hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <PwaInstallControls />
            <a
              href="https://github.com/isthaison"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3 py-1.5 text-xs font-medium text-zinc-200 hover:border-brand/60 hover:text-white transition-colors"
            >
              GitHub
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-border-subtle/80 bg-canvas/60 pb-24 md:pb-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 pt-8 text-xs text-zinc-500 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {NAV_ITEMS.map(({ label, href }) => (
              <a key={href} href={href} className="hover:text-zinc-200 transition-colors">
                {label}
              </a>
            ))}
            <a href="/sitemap.xml" className="hover:text-zinc-200 transition-colors">
              Sitemap
            </a>
            <a href="/robots.txt" className="hover:text-zinc-200 transition-colors">
              Robots
            </a>
          </div>
          <p>© 2026 Nguyễn Thái Sơn (isthaison / So95)</p>
        </div>
      </footer>

      {/* Mobile bottom app navigation bar */}
      <nav
        aria-label="Điều hướng di động"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-border-subtle/90 bg-canvas/90 px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-2xl md:hidden"
      >
        <div className="grid grid-cols-5 gap-1">
          {NAV_ITEMS.map(({ short, href, icon: Icon }) => {
            const active = activePath === href
            return (
              <a
                key={href}
                href={href}
                className={`flex min-h-[44px] flex-col items-center justify-center gap-1 rounded-xl text-[10px] font-medium transition-colors ${
                  active
                    ? 'bg-brand/15 text-brand-soft'
                    : 'text-zinc-400 active:bg-surface-hover active:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{short}</span>
              </a>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
