<div align="center">

# Merry Christmas Wonderland: Interactive Holiday Greeting Card

**A cozy, four-moment interactive Christmas cottage experience, built for the browser.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-merry--christmas--wonderland.vercel.app-C42D36?style=for-the-badge&logo=vercel&logoColor=white)](https://merry-christmas-wonderland.vercel.app/)
[![React 19](https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript 5.7](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite 6](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![GSAP 3](https://img.shields.io/badge/GSAP-3-88CE02?style=for-the-badge&logo=greensock&logoColor=white)](https://gsap.com/)

**[Live Demo](https://merry-christmas-wonderland.vercel.app/)** · [Overview](#overview) · [Features](#features) · [Architecture & Flow](#how-it-works) · [Tech Stack](#tech-stack) · [Getting Started](#getting-started) · [Project Structure](#project-structure) · [Design Philosophy](#design-philosophy) · [Personalization](#personalization) · [Credits](#media-artwork--license-credits)

</div>

![Christmas Delivery Entrance Parcel](docs/screenshots/00-entrance-parcel.png)

---

## Overview

**Merry Christmas Wonderland** is a self-contained, browser-based interactive Christmas keepsake card designed to turn an ordinary December message into an atmospheric winter celebration. During the holiday season, most digital greetings arrive as plain forwarded text messages or compressed static images that quickly get buried inside busy chat threads, carrying very little of the warmth, anticipation, and small rituals that make physical holiday cards special. At the same time, web apps that require accounts, logins, or backend storage create unnecessary friction for something meant to be opened spontaneously by friends, partners, or family members on any phone or laptop.

This project solves that problem by packaging an entire four-room winter cottage journey inside a zero-backend, zero-login client-side application. Rather than reading a flat block of text right away, the recipient first unseals a crimson-and-gold velvet parcel and then moves at their own pace through four tactile scenes: wiping frost off a moonlit cottage window to reveal Santa flying above a snowy village (complete with a celebratory `"Ho! Ho! Ho!"`), trimming a musical Christmas tree, shaking a looping video snow globe beside three knitted wool stockings filled with surprises, and sitting by a crackling stone fireplace to read, listen to, restyle, export, or share their personalized Christmas letter.

Every piece of state, audio synthesis, canvas particle physics, and card personalization runs locally in the browser, while the sender's custom recipient name, signature, stationery theme, calligraphy font, wax seal emblem, and message paragraphs live directly inside clean URL query parameters (`?to=...&from=...`). A single static deployment can therefore generate unlimited personalized links and direct WhatsApp greeting messages without ever needing a server or database.

**Live demo:** **[merry-christmas-wonderland.vercel.app](https://merry-christmas-wonderland.vercel.app/)**

> **Best Experienced on Laptop or Desktop (`1320px+` Widescreen):** This experience is **crafted and tuned primarily for laptop and desktop computers** rather than smartphones or small tablets. Because the cottage runs continuous HTML5 `<canvas>` snowfall (`475` particles desktop, `275` mobile), looping HD `<video>` animations, GSAP springs, frost blur effects, and live Web Audio synthesis simultaneously, mobile browsers and lower-powered phones may experience heavier battery/GPU load, occasional frame drops, vertical column stacking, and trimmed background scenery. Open it on a laptop or desktop screen for the smoothest performance and full side-by-side layout.

---

## Features

### The Entrance Parcel & Four-Moment Cottage Flow

The app guides the visitor through an illustrated winter envelope followed by four interactive rooms connected by a persistent brass sleigh navigation bar (`Snow Window`, `Christmas Tree`, `Snow Globe`, and `Greeting Card`). Progress in each room, such as wiped window frost, hung tree ornaments, and opened stockings, stays preserved whenever the visitor switches back and forth between tabs.

#### 0. Wax-Sealed Christmas Parcel (`EntranceCurtain.tsx`)
Before entering the cottage, the visitor first meets the unopened Christmas gift parcel shown at the top of this page: a forest-green and crimson velvet package stamped with `CHRISTMAS DELIVERY · DECEMBER 25`, a circular portrait of Santa Claus waving hello, and personalized addressing (`Merry Christmas, [Recipient]!` from `[Sender]`). Clicking **Tap Seal to Open Card & Play Music** fires a celebratory confetti burst, triggers an unwrap chime, unlocks the browser's `AudioContext` synchronously inside that first click gesture so background holiday music starts seamlessly, and animates the parcel away to reveal the cottage rooms. For public or quiet viewing, visitors can click **Open Without Music** to enter silently in muted mode and unmute anytime later from the top navigation bar.

#### 1. Snow Window & Live Christmas Countdown (`MomentFrostWindow.tsx`)

![Moment 1: Snow Window & Christmas Countdown](docs/screenshots/01-frosted-window.png)

Inside the first room, the visitor looks toward a four-pane timber cottage window blanketed in winter ice (`~95%` covered at start, leaving a small `~5%` peek opening right over Santa's sleigh to spark curiosity). Built directly into the carved mahogany windowsill sits a live **December 25 Countdown Clock** (`COUNTDOWN TO DEC 25`) ticking in real time (`DDd : HHh : MMm : SSs` in steady `tabular-nums`) right down to Christmas Day; on December 25 itself the plaque celebrates `MERRY CHRISTMAS! IT IS DEC 25!`, and from December 26 onward it automatically rolls over to count down toward next year's December 25.

When the visitor rubs or drags their finger or cursor across the frosted `<canvas>` glass, snow and ice erase smoothly beneath each stroke while soft sleigh-bell sparkles chime (`soundEngine.playSleighBellShimmer()`) and the live `% clear` counter updates beneath the frame. As soon as `86%` of the frost has been wiped away (or immediately when clicking the **Clear Window** shortcut button), the remaining edge ice melts completely clear over `420ms` (`is-melting-tail`), unveils the full aurora-lit snowy village with Santa flying overhead, plays an unwrap fanfare, and greets the visitor with **Santa Claus's warm `"Ho! Ho! Ho!"` laugh** (`soundEngine.playSantaHoHoHo()`). Once revealed, visitors can step inside to Room 2 or click **Snow Window Again** on the sill to re-frost the glass and replay the reveal.

#### 2. Decorate the Christmas Tree (`MomentTrimTree.tsx`)

![Moment 2: Musical Christmas Tree Room](docs/screenshots/02-musical-tree-parlor.png)

Stepping inside brings the visitor to the Christmas living room, built to capture the cozy family ritual of decorating a tree together without tedium. Alongside the pine tree stands an ornament tray offering six selectable holiday pieces (*Red Bauble*, *Gold Bell*, *Candy Cane*, *Gingerbread*, *Snowflake*, and *Gold Star*). Visitors can either click **Decorate All Ornaments** to instantly hang a curated `15`-ornament arrangement balanced evenly across upper, middle, and lower boughs, or select individual pieces and tap anywhere on the tree to hang them manually. Every ornament placed or tapped on the branches rings out a mapped pentatonic chime note (`soundEngine.playBulbChime()`), the golden star topper toggles its warm glow on click, double-clicking any ornament removes it, and **Clear All** resets the branches for a fresh layout.

#### 3. Real-Video Snow Globe & Knitted Wool Stockings (`MomentGlobeStockings.tsx`)

![Moment 3: Snow Globe & Christmas Socks](docs/screenshots/03-snowglobe-and-stockings.png)

The third room highlights two nostalgic shelf keepsakes side by side: a crystal glass snow globe and three knitted Christmas stockings hanging from forged brass mantel pegs. Tapping or swiping across the globe shakes it with GSAP motion, kicks up swirling `<canvas>` snow particles inside the dome, and cycles smoothly through four looping holiday videos (*Santa Snow Globe*, *Snowman Snow Globe*, *Dancing Gingerbread*, and *Golden Christmas Tree*). On the right shelf hang three textured 3D-shaded knitted wool stockings (*Red Santa Sock*, *Green Pine Sock*, and *Gold Star Sock*) embroidered with Fair Isle knit patterns; tapping each sock swings it on its hook and opens a surprise card with an illustrated holiday sticker and a heartfelt blessing (`1/3` to `3/3 Opened`).

#### 4. Cozy Fireplace, Greeting Card Studio & Sharing (`MomentFiresideCard.tsx`)

![Moment 4: Fireplace & Greeting Card](docs/screenshots/04-fireside-christmas-card.png)

The final room pairs a crackling stone fireplace on the left with a customizable Christmas letter on the right. Clicking the hearth flames (or **Tap Fire for Sparks**) flares warm embers accompanied by chime notes, while a **Warm Christmas Quote** box beneath lets the visitor cycle through eight reflective holiday quotes. On the greeting sheet, the recipient can read the full letter, click **Read Aloud** to hear it narrated via the browser's `SpeechSynthesis` API, switch live across four stationery paper themes (*Red & White*, *Warm Cream*, *Forest Green*, *Night Sky*) and five full-letter font families (`Caveat`, `Dancing Script`, `Berkshire Swash`, `Great Vibes`, `Playfair Display`), and tap the crimson-and-gold wax seal badge at the bottom right to cycle its emblem (*Star*, *Reindeer*, *Pine*, *Bell*). Four action buttons along the bottom let users **Share via WhatsApp** directly, **Download Card PNG** as a high-resolution image, **Copy Share Link**, or open **Edit Card & Names** to rewrite the entire letter.

### Beyond the Core Flow

- **3-Layer Winter Snowfall (`RealisticSnowCanvas.tsx`):** A full-viewport HTML5 2D `<canvas>` renders `475` particles on desktop (`275` on mobile) across four depth layers: distant slow-drifting powder flakes, rotating six-point dendrite ice crystals, soft foreground bokeh circles, and subtle golden magic dust. Moving the pointer adds gentle wind drift, while the top bar's snowflake button toggles between calm *Gentle* snowfall and denser *Flurry* mode, and major actions trigger dual-origin celebration confetti bursts.
- **Interactive String Lights & Starry Winter Frame (`TopFairyLights.tsx`, `FestiveFrameDecor.tsx`):** Along the top eaves hang `12` twinkling Christmas bulbs paired with golden stars; hovering or clicking any bulb plays a musical note and swings it with elastic GSAP physics. Framing the stage are pine corner boughs, asymmetric frosted edge clusters, swaying hanging ornaments, and a moonlit snowy village sill with warm glowing streetlamps, cottages, snowmen, and gift stacks.
- **Hybrid Holiday Audio Engine (`soundEngine.ts`):** Visitors can switch tracks anytime between **Jingle Bells Brass & Sleigh** (bundled MP3 loop) and two synthesized **Web Audio API** triangle-wave melodies (*Deck the Halls* and *We Wish You a Merry Christmas*), play Santa's `"Ho! Ho! Ho!"` laugh with Web Speech fallback if audio playback is restricted, or mute/unmute all sound cleanly from the persistent top bar.
- **Direct WhatsApp Sharing Without Phone Numbers (`shareCard.ts`):** Instead of prompting for a phone number or relying on inconsistent OS share sheets, `Share via WhatsApp` generates an official universal deep link (`https://api.whatsapp.com/send?text=...`) pre-filled with the greeting and personalized URL, opening WhatsApp so the sender simply picks any chat or group recipient directly.
- **In-Browser High-Resolution PNG Export (`exportLetterPng.ts`):** Clicking `Download Card PNG` renders a `1200 x 1540` canvas postcard with frosted glass accents, gold holly/garland trim, wrapped calligraphy typography matching the selected paper and font theme, and the chosen embossed wax seal.

---

## Tech Stack

| Category | Technology |
|---|---|
| **Framework** | [React 19](https://react.dev/) |
| **Language** | TypeScript 5.7 (strict mode) |
| **Build Tool** | [Vite 6](https://vite.dev/) (`base: './'` for portable static hosting) |
| **Styling** | Custom handcrafted CSS (`src/styles/wonderland.css`) + Google Fonts |
| **Animation** | [GSAP 3](https://gsap.com/) (`gsap` + `@gsap/react`) for elastic bulb swings, card entrances, and globe shakes |
| **2D Canvas Rendering** | Native **HTML5 2D Canvas** (wipeable frost bitmap, 3-layer snow & wind physics, snow globe swirl particles, PNG exporter) |
| **Music & SFX** | Bundled MP3/Audio + **Web Audio API** polyphonic synthesizer (`OscillatorNode`, filtered noise chimes, master mute) |
| **Voice Narration** | Native **Web Speech API** (`SpeechSynthesis`) for `Read Aloud` letter playback & Santa baritone fallback |
| **Video & Media Assets** | Bundled local `.mp4` video loops, `.webp` illustrations, `.gif` animations, and `.mp3` audio in `public/` |
| **Quality Checks** | Custom `scripts/self-check.mjs` (countdown logic, asset size checks, zero em dashes) + headless Chrome CDP screenshot runner |

**No backend or database is required.** Every interaction, audio track, personalized URL state, WhatsApp share link, and PNG card export runs completely client-side in the browser.

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- `npm` (included with Node.js)

### Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/viochris/merry-christmas-wonderland.git
cd merry-christmas-wonderland

# 2. Install dependencies
npm install

# 3. Start the local Vite development server
npm run dev
```

By default, Vite serves the app locally at `http://localhost:5173/`.

### Available Scripts & Checks

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server with fast hot module reload |
| `npm run typecheck` | Runs TypeScript compilation check (`tsc -b`) |
| `npm run build` | Type-checks and builds the static production bundle into `dist/` |
| `npm run preview` | Serves the compiled production `dist/` folder locally for final verification |
| `node scripts/self-check.mjs` | Verifies December 25 countdown math, `< 5 MB` asset budgets, and zero em dashes across source/docs |
| `node scripts/capture-hd-screenshots.mjs` | Captures all five `1920x1080` screenshots (entrance parcel + 4 cottage rooms) into `docs/screenshots/` using headless Chrome CDP (expects preview server running) |

### Deployment

Because Vite is configured with `base: './'` in `vite.config.ts` and all media/audio files are bundled inside `public/`, running `npm run build` produces a completely portable static site in `dist/`. It can be deployed directly to **Vercel**, **Netlify**, **Cloudflare Pages**, or **GitHub Pages** with zero environment secrets or server configuration required. Note that `Share via WhatsApp` embeds the current browser URL, so deploying to a live HTTPS domain ensures recipients can open shared WhatsApp links on their phones.

---

## Project Structure

```
merry-christmas-wonderland/
├── public/
│   ├── audio/
│   │   ├── jingle-bells-festive.mp3       # Bundled Jingle Bells brass & sleigh loop
│   │   └── santa-hohoho.mp3               # Santa Claus "Ho! Ho! Ho!" audio clip
│   ├── media/
│   │   ├── globe-*.mp4 / globe-*-poster.webp  # 4 snow globe looping video scenes & posters
│   │   ├── cozy-hearth-loop.mp4 / .webp   # Animated stone fireplace loop & poster
│   │   ├── hero-workshop-panorama.webp    # Sleigh & snowy village window backdrop
│   │   ├── char-*.webp / sticker-*.webp   # Storybook characters & stocking surprises
│   │   └── anim-*.webp / *.gif            # Subtle animated icons & snowfall textures
│   └── favicon.svg
├── scripts/
│   ├── capture-hd-screenshots.mjs         # Automated headless Chrome CDP screenshot tool
│   └── self-check.mjs                     # Countdown, asset size & text check script
├── docs/
│   └── screenshots/                       # 5 latest 1920x1080 documentation screenshots (00-entrance to 04-card)
├── src/
│   ├── audio/
│   │   └── soundEngine.ts                 # Hybrid MP3 + Web Audio synth + SFX + Santa voice
│   ├── components/
│   │   ├── moments/
│   │   │   ├── MomentFrostWindow.tsx      # Room 1: Wipeable snow window, Santa reveal & countdown
│   │   │   ├── MomentTrimTree.tsx         # Room 2: Interactive musical Christmas tree
│   │   │   ├── MomentGlobeStockings.tsx   # Room 3: Video snow globe & 3D knitted stockings
│   │   │   └── MomentFiresideCard.tsx     # Room 4: Fireplace, stationery styles, quotes & sharing
│   │   ├── EntranceCurtain.tsx            # Wax-sealed ribbon parcel opening overlay
│   │   ├── FestiveFrameDecor.tsx          # Corner pine boughs, ornaments & snowy village border
│   │   ├── PersonalizeStudioModal.tsx     # Full card editor, preset chooser, URL & PNG actions
│   │   ├── RealisticSnowCanvas.tsx        # 3-layer winter snowfall & dual celebration confetti canvas
│   │   └── TopFairyLights.tsx             # 12 interactive chime bulbs & golden stars along eaves
│   ├── data/
│   │   └── christmasJourneyData.ts        # Options, 6 letter presets, 8 quotes, ornaments & scenes
│   ├── styles/
│   │   └── wonderland.css                 # Cottage palette, asymmetric frost & layout styles
│   ├── utils/
│   │   ├── assets.ts                      # Base-URL safe helper for static assets in public/
│   │   ├── exportLetterPng.ts             # 1200x1540 Canvas postcard renderer & PNG downloader
│   │   └── shareCard.ts                   # Universal WhatsApp deep link builder
│   ├── App.tsx                            # Root shell, URL config parser & persistent room state
│   └── main.tsx                           # React 19 entry point
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## How It Works

### Component & Persistent Room State Flow

```mermaid
flowchart TB
    App["App.tsx<br/>roomIndex · config · curtainOpen · studioOpen<br/>windowFrost · treeOrnaments · globeProgress"]
    Snow["RealisticSnowCanvas.tsx<br/>3-Layer Snow & Confetti Bursts"]
    Frame["FestiveFrameDecor.tsx<br/>Pine Boughs & Village Border"]
    Lights["TopFairyLights.tsx<br/>12 Interactive Chime Bulbs"]
    Curtain["EntranceCurtain.tsx<br/>Wax-Sealed Parcel Overlay"]
    Studio["PersonalizeStudioModal.tsx<br/>Live Editor, Presets & URL Sync"]
    R1["MomentFrostWindow.tsx<br/>Room 1 · Wipeable Frost & Countdown"]
    R2["MomentTrimTree.tsx<br/>Room 2 · 15-Ornament Musical Tree"]
    R3["MomentGlobeStockings.tsx<br/>Room 3 · Video Globe & 3 Stockings"]
    R4["MomentFiresideCard.tsx<br/>Room 4 · Hearth, Themes & Sharing"]
    Audio["soundEngine.ts<br/>Hybrid MP3 + Web Audio Synth"]
    Export["exportLetterPng.ts<br/>1200×1540 Canvas PNG"]
    Share["shareCard.ts<br/>WhatsApp Deep Link"]

    App --> Snow
    App --> Frame
    App --> Lights
    App --> Curtain
    App --> Studio
    App --> R1
    App --> R2
    App --> R3
    App --> R4

    Curtain -->|"onStartAudioImmediate / onFinishOpen"| App
    Studio -->|"onApply / onClose"| App
    R1 -->|"onChangeFrostState / onStepInside"| App
    R2 -->|"onChangeHungList / onToggleTopper"| App
    R3 -->|"onUpdateProgress / onContinueToCard"| App
    R4 -->|"onUpdateConfig / onOpenStudioModal"| App

    App --> Audio
    R1 --> Audio
    R2 --> Audio
    R3 --> Audio
    R4 --> Export
    R4 --> Share
```

### Entrance Unwrap, GSAP & Room Lifecycle

```mermaid
sequenceDiagram
    actor User
    participant App as App.tsx
    participant Curtain as EntranceCurtain
    participant GSAP as useGSAP + matchMedia
    participant Audio as soundEngine.ts
    participant Rooms as 4 Cottage Rooms

    App->>App: parseInitialConfig() from URL query params
    App->>Curtain: Render unopened wax-sealed parcel
    User->>Curtain: Click "Tap Seal to Open Card & Play Music"
    Curtain->>App: onStartAudioImmediate(withMusic: true)
    App->>Audio: playUnwrapFanfare() + unlockAndPlay('festive-mp3')
    Curtain-->>App: onFinishOpen() → curtainOpen = false
    App->>GSAP: Check prefers-reduced-motion
    alt Reduced Motion Enabled
        GSAP-->>Rooms: Skip entrance tween
    else Standard Motion
        GSAP->>Rooms: Animate roomHostRef (y: 12 → 0, opacity: 0.35 → 1)
    end
    User->>Rooms: Wipe frost canvas to >= 86% (or Clear Window)
    Rooms->>Audio: playUnwrapFanfare() + playSantaHoHoHo()
    User->>Rooms: Switch rooms via Brass Sleigh bar (state preserved)
    opt Export or Share from Room 4
        User->>Rooms: Download Card PNG (document.fonts.ready → Canvas 1200×1540)
        User->>Rooms: Share via WhatsApp (api.whatsapp.com deep link)
    end
```

### Room Navigation & Persistent Experience
`App.tsx` tracks `roomIndex` (`0` to `3`) alongside lifted progress states for the window (`windowFrost`, including its wiped mask bitmap snapshot `maskDataUrl` and `isMelted` flag), tree (`treeOrnaments`, `treeTopperLit`), and shelf (`globeProgress` with active scene, shake count, and `openedStockings` map). Keeping these states in the root shell lets visitors jump freely between rooms using the top Brass Sleigh Navigation Bar or Next/Back buttons without losing wiped snow, custom tree ornaments, or opened stocking gifts.

### Wipeable Frost Window & Santa Reveal
Inside `MomentFrostWindow.tsx`, a `640 x 380` HTML5 2D `<canvas>` sits over `hero-workshop-panorama.webp` and paints layered winter mist, translucent snowflakes, and subtle ice edge accumulation, leaving a small `5%` peek hole over Santa's sleigh to invite interaction. Pointer dragging stamps soft radial erasers (`destination-out`) interpolated continuously along cursor/touch movement while throttling chime feedback and bitmap transparency sampling (`sampleClearedPercent()`). Once cleared pixels reach `AUTO_FINISH_CLEAR_PCT` (`86%`) or the visitor presses **Clear Window**, `triggerFinalMelt()` marks the window `100%` clear, plays a celebratory fanfare, and calls `soundEngine.playSantaHoHoHo()` right as the reveal finishes.

### Hybrid Audio, Voice Narration & Mute Guard
`soundEngine.ts` blends real audio files (`public/audio/jingle-bells-festive.mp3` and `public/audio/santa-hohoho.mp3`) with a lightweight Web Audio API synthesizer (`AudioContext`, `OscillatorNode`, and filtered white-noise bursts). Browser autoplay policies are handled cleanly by unlocking `AudioContext` synchronously inside the visitor's click on the entrance parcel or navigation buttons. On Room 4, clicking **Read Aloud** uses the browser's `window.speechSynthesis` API to speak the full greeting (`Dear [To]`, body paragraphs, and `Warmest wishes, [From]`) with clean stop/toggle state and cleanup on unmount.

### Custom Knitted Stockings & Snow Globe Physics
In `MomentGlobeStockings.tsx`, the snow globe combines muted looping `<video>` playback with a transparent `300 x 300` `<canvas>` particle layer that bursts golden and white swirl sparkles whenever shaken. Beside it, `RealisticChristmasSock` renders each of the three hanging stockings using layered SVG linear gradients, forged brass mantel pins, braided yarn loops, herringbone knit patterns, Fair Isle stitching, contrasting heel/toe caps, and drop shadows so the stockings feel physical and handcrafted rather than flat clipart.

### Client-Side Personalization & Portable Sharing
All personalization happens transparently on the client via `buildShareUrlFor()` in `App.tsx` and `parseInitialConfig()` on load. Opening the app with query parameters hydrates recipient name (`to`), sender (`from`), stationery style (`paper`), typography (`font`), wax seal (`seal` or `noseal=1`), and custom body copy (`msg`, split by blank lines). `buildWhatsAppShareUrl()` in `src/utils/shareCard.ts` encodes a formatted invitation plus that full link into `https://api.whatsapp.com/send?text=...`, and `downloadLetterAsPng()` in `src/utils/exportLetterPng.ts` waits for `document.fonts.ready` before drawing a crisp download-ready PNG card matching the exact live preview.

---

## Design Philosophy

The interface follows a **warm candlelit storybook cottage** aesthetic anchored in deep pine-night blues, aged parchment, crimson velvet, and antique gold brass (`wonderland.css`). Rather than filling every corner symmetrically or saturating the screen with neon holiday colors, snow frost settles naturally in asymmetric `2` to `4` corner clusters and soft mid-edge drifts around frosted containers, while floating ornaments and dense multi-depth snow keep the backdrop alive without distracting from readability.

Every copy preset in `src/data/christmasJourneyData.ts` (`Warm Classic Wish`, `For Close Friends`, `For Family & Home`, `Sweet & Romantic`, `Fun Santa Delivery`, and `For Team & Work`) is crafted so the card adapts effortlessly whether you are sending a warm message to parents, teasing a best friend, writing something romantic to a partner, or thanking coworkers at the end of the year.

The layout and rendering budget are **desktop-first by design**: on laptop and widescreen desktop displays (`>= 1320px`), the cottage stage opens into balanced two-column spreads beside peripheral ornaments, pine corner boughs, horizon snowmen, all `12` interactive lights, and `475` snow particles drifting smoothly with cursor wind physics. Although responsive media queries (`<= 1020px`, `<= 920px`, and `<= 620px`) reorganize controls cleanly onto phones and tablets (stacking columns vertically, widening sill actions, reducing snowfall to `275` particles, and hiding outer scenery), smaller mobile devices still render layered `<canvas>` animation and `<video>` loops simultaneously, so a laptop or desktop remains the strongly recommended way to view the card without lag or layout compromises.

---

## Personalization

Because **Merry Christmas Wonderland** has no backend or login wall, you can customize and send cards in three practical ways depending on your situation.

### Option A: In-App Personalization Studio (`Edit Card`)
This is the easiest workflow for customizing every visual detail and sending a unique card right from your browser:

1. Click **Edit Card** in the top brass bar (or **Edit Card & Names** in Room 4) to open `PersonalizeStudioModal`.
2. Fill in the **Recipient Name (`To`)** and **Sender Name (`From`)**.
3. Pick one of six quick letter presets or write your own custom letter (separate paragraphs with a blank line).
4. Choose your **Card Paper** (*Red & White*, *Warm Cream*, *Forest Green*, or *Night Sky*), **Font Style**, and **Wax Seal** emblem (or toggle the seal off).
5. Click **Save & Preview** to update the live card immediately, **Copy Share Link** to copy the encoded URL, **Share via WhatsApp** to open WhatsApp directly with your card message pre-filled, or **Download PNG** to save an image keepsake.

### Option B: Quick URL Query Parameters (No Rebuild Needed)
You can also construct or tweak a personalized link manually by appending query parameters to your hosted URL (`parseInitialConfig()` reads all of these automatically on load):

```text
https://your-deployed-url.com/?to=Maya+%26+Family&from=Silvio&paper=midnight&font=greatvibes&seal=reindeer
```

Supported parameters:
- `to`: Recipient name shown on the entrance parcel, Room 1 window banner, Room 4 letter salutation, and PNG export.
- `from`: Sender name shown on the parcel, Room 1 banner, and letter signature.
- `paper`: `candy` (*Red & White*), `parchment` (*Warm Cream*), `evergreen` (*Forest Green*), or `midnight` (*Night Sky*).
- `font`: `caveat`, `dancing`, `swash` (*Berkshire Swash*), `greatvibes`, or `playfair`.
- `seal`: `star`, `reindeer`, `pine`, or `bell` (add `noseal=1` to hide the wax seal).
- `msg`: Custom letter body where paragraphs are separated by double newlines (`%0A%0A` when URL-encoded).

### Option C: Customizing Default Copy for a Dedicated Fork
If you want the bare root URL (with zero query parameters) to default permanently to a specific person and message, edit `DEFAULT_LETTER_PARAGRAPHS` in `src/data/christmasJourneyData.ts` along with the fallback defaults inside `parseInitialConfig()` in `src/App.tsx`, then run `npm run build` and deploy `dist/` as your own static site.

---

## Media, Artwork & License Credits

- **Festive Music Track (`public/audio/jingle-bells-festive.mp3`):** *"Jingle Bells"* by Kevin MacLeod (Incompetech), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) via Wikimedia Commons.
- **Santa Claus Laugh (`public/audio/santa-hohoho.mp3`):** *"Santa Claus, Oh Oh Oh #1"* by Joseph Sardin (BigSoundBank #2074), **Public Domain (CC0 1.0)**.
- **Snowfall Stamp (`public/media/snowfall-loop.gif`):** Wikimedia Commons, **Public Domain (CC0 1.0)**.
- **Animated Snow Globe Video Loops (`public/media/globe-santa.mp4`, `globe-snowman.mp4`, `globe-gingerbread.mp4`, `globe-goldtree.mp4`):** Royalty-free holiday video clips (#26653, #13979, #47405, #19614) under the [Mixkit Stock Video Free License](https://mixkit.co/license/#videoFree).
- **Storybook Illustrations & Hearth Loop (`public/media/*.webp`, `*.gif`, `*.mp4`):** Custom-crafted holiday illustrations and loops created for Merry Christmas Wonderland.

---

## License

This project is open for personal holiday sharing, learning, and customization. Feel free to fork the repository and adapt the cottage, music, and stationery styles for your own Christmas greetings!

---

<div align="center">

**Crafted with warm lights, winter snow, and interactive holiday storytelling**

[Report an Issue](https://github.com/viochris/merry-christmas-wonderland/issues)

</div>
