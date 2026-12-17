# ASPIRA — Laman Web Manifesto Rasmi (PRK UNISEL Sesi 2026/2027)

Repositori statik rasmi laman web manifesto dwibahasa (**Bahasa Melayu** & **English**) bagi kempen **ASPIRA** untuk Pilihan Raya Kampus Majlis Perwakilan Pelajar UNISEL Sesi 2026/2027.

## Struktur Fail Penerbitan (GitHub Pages)

```text
├── index.html                          # Halaman utama laman web
├── .nojekyll                           # Mengelakkan pemprosesan Jekyll di GitHub Pages
├── README.md                           # Dokumentasi ringkas repositori
├── data/
│   ├── manifesto-ms.json               # Data rasmi manifesto Bahasa Melayu
│   ├── manifesto-en.json               # Data rasmi manifesto English
│   └── ui-translations.json            # Terjemahan label antara muka (BM & EN)
└── assets/
    ├── css/
    │   ├── main.css
    │   ├── animations.css
    │   └── responsive.css
    ├── js/
    │   ├── i18n.js
    │   ├── data-loader.js
    │   ├── showcase.js
    │   └── main.js
    └── images/
        ├── party/                      # Letakkan aspira.png atau aspira.jpg di sini
        ├── candidates/                 # Letakkan gambar rasmi calon di sini
        └── placeholders/
            └── candidate-placeholder.svg
```

## Pengisian Gambar & Penyuntingan Kandungan

- **Logo Parti:** Letakkan `aspira.png` (lutsinar disyorkan) atau `aspira.jpg` di dalam `assets/images/party/`.
- **Gambar Calon:** Letakkan gambar rasmi calon di dalam `assets/images/candidates/`. Rujuk [senarai nama fail](assets/images/candidates/README.txt) untuk padanan huruf besar dan kecil.
- **Kandungan Manifesto:** Sunting `data/manifesto-ms.json` (Bahasa Melayu) dan `data/manifesto-en.json` (English) secara berasingan tanpa perlu mengubah kod HTML, CSS atau JavaScript.
- **Penerbitan:** Aktifkan **Settings → Pages → Deploy from a branch → `main` / `/ (root)`** di GitHub.
