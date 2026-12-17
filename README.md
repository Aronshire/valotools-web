# valotools-web

Official website and interactive desktop preview for **[ValoTools](https://github.com/Aronshire/ValoTools)** — the privacy-first, open-source VALORANT desktop utility built with C# and .NET 10 WPF.

## Highlights (Synced with ValoTools v1.2.8)

- **Interactive 4-Tab ValoTools Simulator**: Full browser-based live preview of the WPF desktop interface:
  - `◈ Ajan seçimi` (*Agent Select* with role filters, search, auto-region lock)
  - `✦ Ajan Skinleri` (*Agent Loadouts* per-agent skin & gun-buddy preset editor with click-to-customize picker modal and pregame auto-apply switch)
  - `▤ Oyuncu Skinleri` (*Player Skins* 4-column arsenal viewer with anonymized live match BLUE/RED rosters)
  - `✉ Mesaj Geçmişi` (*Chat History* local `127.0.0.1` in-memory conversation viewer)
- **4-Language Live UI (`TR`, `EN`, `DE`, `RU`)**: Instant Turkish, English, German, and Russian localization across both the website and the interactive desktop simulator.
- **Authentic Design & Typography**: Uses the exact color palette and custom dark `WindowChrome` titlebar from `Dashboard.xaml` along with bundled **Barlow Condensed** and **Figtree** fonts (with Cyrillic system fallbacks) and `ValoTools.svg`.
- **Dynamic GitHub Releases Integration**: Fetches the latest release version and Windows `.exe` installer directly from [`Aronshire/ValoTools`](https://github.com/Aronshire/ValoTools/releases/latest) (fallback `v1.2.8`).
- **Transparency & Policy Pages**: Dedicated [`/privacy`](./src/app/privacy/page.tsx) and [`/code-signing`](./src/app/code-signing/page.tsx) routes aligned with `PRIVACY.md` (`agent-loadouts.json`, 4-language settings, personalization endpoints) and `CODE_SIGNING_POLICY.md` (two-stage SignPath Foundation CI pipeline & local `signtool.exe` support).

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
