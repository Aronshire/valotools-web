# valotools-web

Official website and interactive desktop preview for **[ValoTools](https://github.com/Aronshire/ValoTools)** — the privacy-first, open-source VALORANT desktop utility built with C# and .NET 10 WPF.

## Highlights

- **Interactive ValoTools Simulator**: Full browser-based live preview of the WPF desktop interface (`Ajan seçimi`, 4-column `Oyuncu Skinleri` arsenal with weapon skins & gun buddies, `Mesaj Geçmişi`, Discord RPC switch, and SHA-256 update check).
- **Authentic Design & Typography**: Uses the exact color palette from `Dashboard.xaml` along with bundled **Barlow Condensed** and **Figtree** fonts and `ValoTools.svg`.
- **Bilingual (TR / EN)**: Instant Turkish & English language toggle persisted in `localStorage`.
- **Dynamic GitHub Releases Integration**: Fetches the latest release version and Windows `.exe` installer directly from [`Aronshire/ValoTools`](https://github.com/Aronshire/ValoTools/releases/latest).
- **Transparency & Policy Pages**: Dedicated [`/privacy`](./src/app/privacy/page.tsx) and [`/code-signing`](./src/app/code-signing/page.tsx) routes aligned with the desktop repository's policies.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React

## Local Development

```powershell
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## License

Released under the [MIT License](LICENSE). Bundled Figtree and Barlow Condensed fonts are licensed under the SIL Open Font License 1.1 (`public/fonts`).
