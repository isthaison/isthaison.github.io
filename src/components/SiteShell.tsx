import type { ReactNode } from 'react'
import { ExternalLink, Home, Keyboard, Sparkles, Heart, Image as ImageIcon } from 'lucide-react'

const NAV_ITEMS = [
  { label: 'Trang chủ', href: '/', icon: Home },
  { label: 'GoTV', href: '/gotv/', icon: Keyboard },
  { label: 'Tết 2027', href: '/tet/', icon: Sparkles },
  { label: 'Wedding', href: '/wedding/', icon: Heart },
  { label: 'ASCII Art', href: '/Image-to-ASCII-Art-Converter.html', icon: ImageIcon },
]

interface SiteShellProps {
  activePath: string
  children: ReactNode
}

export function SiteShell({ activePath, children }: SiteShellProps) {
  return (
    <div className="min-h-screen flex flex-col text-zinc-100">
      <header className="sticky top-0 z-50 border-b border-border-subtle/80 bg-canvas/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
          <a
            href="/"
            className="flex items-center gap-2.5 font-semibold tracking-tight text-white hover:text-brand-soft transition-colors"
          >
            <img
              src="/20221127213725_IMG_0313.JPG"
              alt="isthaison"
              className="h-7 w-7 rounded-full object-cover ring-1 ring-brand/60"
            />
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
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-border-subtle/80 bg-canvas/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-xs text-zinc-500 sm:flex-row">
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
    </div>
  )
}
