# isthaison Workspace

Unified workspace for **isthaison**'s repositories, organized as Git submodules (matching the `N2FlowJS` workspace layout), while keeping GitHub Pages files at the root for [isthaison.github.io](https://isthaison.github.io/).

## Submodules & Projects

| Path | Repository | Description | Live |
| :--- | :--- | :--- | :--- |
| [`projects/tet/`](projects/tet) | [isthaison/tet](https://github.com/isthaison/tet) | Đếm ngược Tết Nguyên Đán với hiệu ứng pháo hoa (PWA) | [Demo](https://isthaison.github.io/tet/) |
| [`projects/wedding/`](projects/wedding) | [isthaison/wedding](https://github.com/isthaison/wedding) | Trang cưới Thái Sơn & Khánh Trân | [Demo](https://isthaison.github.io/wedding/) |
| [`projects/gotv/`](projects/gotv) | [isthaison/gotv](https://github.com/isthaison/gotv) | GoTV — Bộ gõ tiếng Việt Telex/VNI mã nguồn mở cho Windows, Linux và macOS | [Site](https://isthaison.github.io/gotv/) |
| [`projects/homebrew-gotv/`](projects/homebrew-gotv) | [isthaison/homebrew-gotv](https://github.com/isthaison/homebrew-gotv) | Homebrew tap for GoTV | — |

## Root (GitHub Pages)

The root directory keeps the static files served at [https://isthaison.github.io/](https://isthaison.github.io/), including `index.html`, `Image-to-ASCII-Art-Converter.html`, `assets/`, and PWA manifests.

## Quick Start

```bash
# Clone with all submodules
git clone --recurse-submodules https://github.com/isthaison/isthaison.github.io.git

# Or initialize submodules in an existing clone
make init

# Pull latest main across all submodules
make update

# Check status across workspace and submodules
make status
```
