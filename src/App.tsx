import { useState, type ReactNode } from 'react'
import { ArrowUpRight, Heart, Image as ImageIcon, Keyboard, Sparkles } from 'lucide-react'
import { SiteShell } from './components/SiteShell'
import { SOCIAL_LINKS, SocialIcon } from './components/SocialIcons'

interface ProjectItem {
  title: string
  category: 'featured' | 'pages'
  tag: string
  description: string
  href: string
  github?: string
  extraLink?: { label: string; href: string }
  icon: typeof Keyboard
  accent: string
  image: string
}

const PROJECTS: ProjectItem[] = [
  {
    title: 'GoTV',
    category: 'featured',
    tag: 'Desktop',
    description:
      'Bộ gõ tiếng Việt Telex/VNI mã nguồn mở cho Windows, Linux và macOS; từ điển ngoại tuyến, macro và emoji.',
    href: '/gotv/',
    github: 'https://github.com/isthaison/gotv',
    extraLink: { label: 'Homebrew', href: 'https://github.com/isthaison/homebrew-gotv' },
    icon: Keyboard,
    accent: 'from-indigo-500/20 to-violet-500/10 text-indigo-300',
    image: '/previews/gotv.webp',
  },
  {
    title: 'Đếm Ngược Tết',
    category: 'featured',
    tag: 'Interactive',
    description:
      'Đếm ngược Tết Nguyên Đán tự động theo năm với pháo hoa canvas tương tác và đĩa DVD nhạc nền.',
    href: '/tet/',
    github: 'https://github.com/isthaison/tet',
    icon: Sparkles,
    accent: 'from-amber-500/20 to-rose-500/10 text-amber-300',
    image: '/previews/tet.webp',
  },
  {
    title: 'Image to ASCII Art',
    category: 'featured',
    tag: 'Studio',
    description:
      'Chuyển đổi hình ảnh sang ASCII Art đơn sắc hoặc đủ màu ngay trên trình duyệt, xuất TXT và PNG.',
    href: '/Image-to-ASCII-Art-Converter.html',
    icon: ImageIcon,
    accent: 'from-emerald-500/20 to-teal-500/10 text-emerald-300',
    image: '/previews/ascii.webp',
  },
  {
    title: 'Wedding Page',
    category: 'pages',
    tag: 'Story',
    description:
      'Trang cưới Thái Sơn & Khánh Trân với trải nghiệm điện ảnh, bộ ảnh tối ưu và sổ lưu bút bảo mật.',
    href: '/wedding/',
    github: 'https://github.com/isthaison/wedding',
    icon: Heart,
    accent: 'from-pink-500/20 to-purple-500/10 text-pink-300',
    image: '/previews/wedding.webp',
  },
]

const AMBIENT_DOTS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${(i * 19 + 6) % 96}%`,
  top: `${(i * 23 + 11) % 92}%`,
  size: 2 + (i % 3) * 1.5,
  duration: `${5.5 + (i % 5) * 1.4}s`,
  delay: `${(i % 6) * 0.55}s`,
}))

function TiltCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 })

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    setTilt({ rx: (0.5 - y) * 6, ry: (x - 0.5) * 6, gx: x * 100, gy: y * 100 })
  }

  return (
    <article
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 })}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 200ms ease-out',
      }}
      className={`group relative overflow-hidden ${className}`}
    >
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(320px circle at ${tilt.gx}% ${tilt.gy}%, rgba(231,201,143,0.12), transparent 60%)`,
        }}
      />
    </article>
  )
}

function ProjectCard({ project }: { project: ProjectItem }) {
  const Icon = project.icon
  return (
    <TiltCard className="flex flex-col rounded-2xl border border-border-subtle bg-surface/85 backdrop-blur-xl transition-colors hover:border-accent/45 hover:bg-surface-hover">
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-canvas">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent" />
        <div className="absolute top-3 right-3">
          <span className="rounded-full border border-white/15 bg-black/55 px-2.5 py-0.5 text-[11px] font-medium text-zinc-200 backdrop-blur-md">
            {project.tag}
          </span>
        </div>
        <div
          className={`absolute bottom-3 left-4 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ring-1 ring-white/15 backdrop-blur-md ${project.accent}`}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 pt-4 sm:p-6 sm:pt-4">
        <h3 className="mb-2 text-lg font-semibold text-white">{project.title}</h3>
        <p className="mb-5 flex-1 text-sm leading-relaxed text-zinc-400">{project.description}</p>

        <div className="relative z-10 flex flex-wrap items-center gap-3 pt-1">
          <a
            href={project.href}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-brand px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-indigo-500"
          >
            Mở trang
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-zinc-400 hover:text-white transition-colors"
            >
              GitHub
            </a>
          )}
          {project.extraLink && (
            <a
              href={project.extraLink.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-zinc-400 hover:text-white transition-colors"
            >
              {project.extraLink.label}
            </a>
          )}
        </div>
      </div>
    </TiltCard>
  )
}

export function App() {
  const [pointer, setPointer] = useState({ x: 50, y: 25 })
  const featured = PROJECTS.filter((p) => p.category === 'featured')
  const pages = PROJECTS.filter((p) => p.category === 'pages')

  return (
    <div
      onMouseMove={(e) =>
        setPointer({
          x: (e.clientX / window.innerWidth) * 100,
          y: (e.clientY / window.innerHeight) * 100,
        })
      }
      className="relative"
    >
      <SiteShell activePath="/">
        {/* Subtle film grain & cursor spotlight */}
        <div aria-hidden="true" className="film-grain pointer-events-none fixed inset-0 z-40" />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 hidden md:block"
          style={{
            background: `radial-gradient(540px circle at ${pointer.x}% ${pointer.y}%, rgba(99,102,241,0.11), transparent 65%)`,
          }}
        />

        {/* Ambient floating sparkles */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          {AMBIENT_DOTS.map((d) => (
            <span
              key={d.id}
              style={
                {
                  left: d.left,
                  top: d.top,
                  width: d.size,
                  height: d.size,
                  '--duration': d.duration,
                  '--delay': d.delay,
                } as React.CSSProperties
              }
              className="animate-float-slow absolute rounded-full bg-gradient-to-tr from-accent/60 to-indigo-300/60 blur-[0.8px]"
            />
          ))}
        </div>

        <section className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-5 pt-14 pb-12 text-center sm:pt-24 sm:pb-16">
          <div className="animate-fade-up relative mb-6">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-full bg-gradient-to-tr from-indigo-500/25 via-accent/20 to-pink-500/20 blur-2xl"
            />
            <img
              src="/20221127213725_IMG_0313.JPG"
              alt="Nguyễn Thái Sơn (So95)"
              width={112}
              height={112}
              className="relative h-24 w-24 rounded-full object-cover ring-2 ring-accent/50 shadow-[0_0_40px_rgba(99,102,241,0.28)] sm:h-28 sm:w-28"
            />
          </div>

          <span
            style={{ animationDelay: '0.08s' }}
            className="animate-fade-up mb-3 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1 text-[11px] font-medium tracking-[0.2em] text-accent uppercase"
          >
            SO95 · Workspace
          </span>

          <h1
            style={{ animationDelay: '0.16s' }}
            className="animate-fade-up mb-3 bg-gradient-to-r from-white via-accent to-indigo-200 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-5xl lg:text-6xl"
          >
            Nguyễn Thái Sơn
          </h1>

          <p
            style={{ animationDelay: '0.24s' }}
            className="animate-fade-up mb-8 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base"
          >
            Developer từ Bình Dương, Việt Nam — không gian lưu trữ các dự án mã nguồn mở, công cụ
            web và những thước phim kỷ niệm.
          </p>

          <div
            style={{ animationDelay: '0.32s' }}
            className="animate-fade-up flex flex-wrap items-center justify-center gap-3"
          >
            {SOCIAL_LINKS.map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                title={label}
                aria-label={label}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border-subtle bg-surface/90 text-zinc-200 transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:bg-surface-hover hover:text-white hover:shadow-[0_6px_24px_rgba(231,201,143,0.22)] active:scale-95"
              >
                <SocialIcon name={icon} />
              </a>
            ))}
          </div>
        </section>

        <div className="relative z-10 mx-auto max-w-6xl px-4 pb-16 sm:px-5 sm:pb-24">
          <section id="featured" className="mb-12 sm:mb-16">
            <div className="mb-5 flex items-center gap-3">
              <h2 className="text-base font-semibold text-white sm:text-lg">
                Dự án chính &amp; Công cụ
              </h2>
              <div className="h-px flex-1 bg-border-subtle" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {featured.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          </section>

          <section id="pages">
            <div className="mb-5 flex items-center gap-3">
              <h2 className="text-base font-semibold text-white sm:text-lg">Trang sự kiện</h2>
              <div className="h-px flex-1 bg-border-subtle" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {pages.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          </section>
        </div>
      </SiteShell>
    </div>
  )
}

export default App
