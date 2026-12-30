# isthaison Workspace

[![Deploy GitHub Pages](https://github.com/isthaison/isthaison.github.io/actions/workflows/pages.yml/badge.svg)](https://github.com/isthaison/isthaison.github.io/actions/workflows/pages.yml)
![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white)
![Vite 8](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)

Unified workspace for **isthaison**'s repositories (organized as Git submodules matching the `N2FlowJS` layout) and the unified GitHub Pages hub at **[isthaison.github.io](https://isthaison.github.io/)**.

## Submodules & Live Pages

| Path | Repository | Stack | Live |
| :--- | :--- | :--- | :--- |
| [`projects/tet/`](projects/tet) | [isthaison/tet](https://github.com/isthaison/tet) | React 19 · Tailwind v4 · TS · PWA | [Demo](https://isthaison.github.io/tet/) |
| [`projects/wedding/`](projects/wedding) | [isthaison/wedding](https://github.com/isthaison/wedding) | React 19 · Tailwind v4 · Framer Motion | [Demo](https://isthaison.github.io/wedding/) |
| [`projects/gotv/`](projects/gotv) | [isthaison/gotv](https://github.com/isthaison/gotv) | C · Cross-platform IME | [Site](https://isthaison.github.io/gotv/) |
| [`projects/homebrew-gotv/`](projects/homebrew-gotv) | [isthaison/homebrew-gotv](https://github.com/isthaison/homebrew-gotv) | Homebrew Tap | — |

## Built-in Web Tool

- **[Image to ASCII Art Converter](https://isthaison.github.io/Image-to-ASCII-Art-Converter.html)** — chạy trực tiếp trên trình duyệt, không tải ảnh lên máy chủ.

## SEO & Google Search Console

- Master sitemap: [`/sitemap.xml`](https://isthaison.github.io/sitemap.xml)
- Robots: [`/robots.txt`](https://isthaison.github.io/robots.txt)
- Shared verification file & JSON-LD `@graph` (`Person` / `WebSite` / `ItemList`) linking all child GitHub Pages.

## Quick Start

```bash
# Clone with all submodules
git clone --recurse-submodules https://github.com/isthaison/isthaison.github.io.git

# Initialize or update submodules
make init
make update
make status

# Run hub locally
npm install
npm run dev
```
