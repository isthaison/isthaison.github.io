import { useEffect, useState, type ReactNode } from 'react'
import { Download, ExternalLink, Heart, Home, Image as ImageIcon, Keyboard, Sparkles } from 'lucide-react'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

const NAV_ITEMS = [
  { label: 'Trang chủ', short: 'Home', href: '/', icon: Home },
  { label: 'GoTV', short: 'GoTV', href: '/gotv/', icon: Keyboard },
  { label: 'Tết', short: 'Tết', href: '/tet/', icon: Sparkles },
  { label: 'Wedding', short: 'Wedding', href: '/wedding/', icon: Heart },
  { label: 'ASCII Art', short: 'ASCII', href: '/Image-to-ASCII-Art-Converter.html', icon: ImageIcon },
]

function InstallAppButton() {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null)

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault()
      setDeferred(e as BeforeInstallPromptEvent)
    }
    const onInstalled = () => setDeferred(null)
    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  if (!deferred) return null

  const handleInstall = async () => {
    await deferred.prompt()
    await deferred.userChoice
    setDeferred(null)
  }

  return (
    <button
      type="button"
      onClick={handleInstall}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-brand px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-indigo-500"
    >
      <Download className="h-3.5 w-3.5" />
      Cài App
    </button>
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
            <InstallAppButton />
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
