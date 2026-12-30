import {
  ArrowUpRight,
  Code2,
  FolderGit2,
  Globe,
  Heart,
  Image as ImageIcon,
  Keyboard,
  Sparkles,
} from 'lucide-react'
import { SiteShell } from './components/SiteShell'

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
}

const PROJECTS: ProjectItem[] = [
  {
    title: 'GoTV',
    category: 'featured',
    tag: 'C / Desktop',
    description:
      'Bộ gõ tiếng Việt Telex/VNI mã nguồn mở cho Windows, Linux và macOS; từ điển ngoại tuyến, macro và emoji.',
    href: '/gotv/',
    github: 'https://github.com/isthaison/gotv',
    extraLink: { label: 'Homebrew', href: 'https://github.com/isthaison/homebrew-gotv' },
    icon: Keyboard,
    accent: 'from-indigo-500/20 to-violet-500/10 text-indigo-300',
  },
  {
    title: 'Đếm Ngược Tết 2027',
    category: 'featured',
    tag: 'PWA',
    description:
      'Trang đếm ngược Tết Nguyên Đán 2027 với hiệu ứng pháo hoa sinh động, nhạc nền và giao diện đồng bộ.',
    href: '/tet/',
    github: 'https://github.com/isthaison/tet',
    icon: Sparkles,
    accent: 'from-amber-500/20 to-rose-500/10 text-amber-300',
  },
  {
    title: 'Image to ASCII Art',
    category: 'featured',
    tag: 'Web Tool',
    description:
      'Chuyển đổi hình ảnh sang ký tự ASCII Art trực tiếp trên trình duyệt, riêng tư tuyệt đối (không tải ảnh lên máy chủ).',
    href: '/Image-to-ASCII-Art-Converter.html',
    icon: ImageIcon,
    accent: 'from-emerald-500/20 to-teal-500/10 text-emerald-300',
  },
  {
    title: 'Wedding Page',
    category: 'pages',
    tag: 'Event',
    description:
      'Trang cưới Thái Sơn & Khánh Trân với thư viện ảnh, hiệu ứng trình chiếu mượt mà và SEO đồng bộ.',
    href: '/wedding/',
    github: 'https://github.com/isthaison/wedding',
    icon: Heart,
    accent: 'from-pink-500/20 to-purple-500/10 text-pink-300',
  },
]

const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/isthaison', icon: FolderGit2 },
  { label: 'Workspace', href: 'https://github.com/isthaison/isthaison.github.io', icon: Code2 },
  { label: 'Website', href: 'https://isthaison.github.io/', icon: Globe },
]

function ProjectCard({ project }: { project: ProjectItem }) {
  const Icon = project.icon
  return (
    <article className="group flex flex-col rounded-2xl border border-border-subtle bg-surface p-6 transition-all duration-200 hover:-translate-y-1 hover:border-brand/60 hover:bg-surface-hover hover:shadow-[0_12px_36px_rgba(99,102,241,0.14)]">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ring-1 ring-white/10 ${project.accent}`}
        >
          <Icon className="h-5 w-5" />
        </div>
        <span className="rounded-full border border-border-subtle bg-canvas/80 px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
          {project.tag}
        </span>
      </div>

      <h3 className="mb-2 text-lg font-semibold text-white">{project.title}</h3>
      <p className="mb-6 flex-1 text-sm leading-relaxed text-zinc-400">{project.description}</p>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <a
          href={project.href}
          className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-indigo-500"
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
    </article>
  )
}

export function App() {
  const featured = PROJECTS.filter((p) => p.category === 'featured')
  const pages = PROJECTS.filter((p) => p.category === 'pages')

  return (
    <SiteShell activePath="/">
      <section className="mx-auto flex max-w-4xl flex-col items-center px-5 pt-20 pb-14 text-center">
        <img
          src="/20221127213725_IMG_0313.JPG"
          alt="Nguyễn Thái Sơn (So95)"
          width={112}
          height={112}
          className="mb-6 h-28 w-28 rounded-full object-cover ring-4 ring-brand/40 shadow-[0_0_40px_rgba(99,102,241,0.3)]"
        />

        <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-xs font-medium text-brand-soft">
          isthaison Workspace · React 19 + Tailwind v4 + TypeScript
        </span>

        <h1 className="mb-3 bg-gradient-to-r from-indigo-300 via-violet-300 to-purple-300 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl">
          Nguyễn Thái Sơn
        </h1>

        <p className="mb-8 max-w-xl text-base text-zinc-400">
          So95 / isthaison — Developer từ Bình Dương, Việt Nam. Hệ sinh thái dự án mã nguồn mở,
          công cụ web và GitHub Pages với giao diện đồng bộ.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {SOCIALS.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('https://isthaison.github.io') ? undefined : '_blank'}
              rel={href.startsWith('https://isthaison.github.io') ? undefined : 'noopener noreferrer'}
              className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-surface px-4 py-2 text-sm font-medium text-zinc-200 transition-colors hover:border-brand/60 hover:bg-surface-hover hover:text-white"
            >
              <Icon className="h-4 w-4" />
              {label}
            </a>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 pb-20">
        <section id="featured" className="mb-14">
          <div className="mb-6 flex items-center gap-3">
            <h2 className="text-lg font-semibold text-white">Dự án chính &amp; Công cụ</h2>
            <div className="h-px flex-1 bg-border-subtle" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </section>

        <section id="pages">
          <div className="mb-6 flex items-center gap-3">
            <h2 className="text-lg font-semibold text-white">Trang sự kiện</h2>
            <div className="h-px flex-1 bg-border-subtle" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pages.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </section>
      </div>
    </SiteShell>
  )
}

export default App
