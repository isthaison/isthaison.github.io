export interface SocialLinkItem {
  label: string
  href: string
  icon: 'github' | 'instagram' | 'x' | 'behance' | 'codepen'
}

export const SOCIAL_LINKS: SocialLinkItem[] = [
  { label: 'GitHub', href: 'https://github.com/isthaison', icon: 'github' },
  { label: 'Instagram', href: 'https://www.instagram.com/is.thaison', icon: 'instagram' },
  { label: 'X', href: 'https://twitter.com/is_thaison', icon: 'x' },
  { label: 'Behance', href: 'https://www.behance.net/isthaison8b30', icon: 'behance' },
  { label: 'CodePen', href: 'https://codepen.io/isthaison', icon: 'codepen' },
]

export function SocialIcon({ name }: { name: SocialLinkItem['icon'] }) {
  switch (name) {
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1-.02-1.96-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.4-5.25 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
        </svg>
      )
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'x':
      return (
        <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117Z" />
        </svg>
      )
    case 'behance':
      return (
        <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" fill="currentColor" aria-hidden="true">
          <path d="M9.9 11.15c.78-.41 1.24-1.13 1.24-2.18 0-1.94-1.44-2.66-3.41-2.66H1.5v11.38h6.41c2.18 0 3.74-1.08 3.74-3.3 0-1.57-.67-2.74-1.75-3.24ZM4.05 8.2h2.98c1.02 0 1.65.38 1.65 1.26 0 .88-.63 1.27-1.65 1.27H4.05V8.2Zm3.18 7.57H4.05v-3.04h3.25c1.19 0 1.84.48 1.84 1.54 0 1.07-.72 1.5-1.91 1.5ZM15.54 7.12h4.76v1.29h-4.76V7.12Zm2.45 2.02c-2.69 0-4.43 1.94-4.43 4.46 0 2.62 1.66 4.35 4.48 4.35 2.13 0 3.58-.99 4.13-2.74h-2.14c-.27.64-.95 1.04-1.9 1.04-1.26 0-2.07-.7-2.18-2.05h6.45c.14-2.99-1.43-5.06-4.41-5.06Zm-2.03 3.58c.15-1.15.86-1.9 2.03-1.9 1.15 0 1.83.72 1.94 1.9h-3.97Z" />
        </svg>
      )
    case 'codepen':
      return (
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" />
          <line x1="12" y1="22" x2="12" y2="15.5" />
          <polyline points="22 8.5 12 15.5 2 8.5" />
          <polyline points="2 15.5 12 8.5 22 15.5" />
          <line x1="12" y1="2" x2="12" y2="8.5" />
        </svg>
      )
  }
}
