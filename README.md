# Merry Christmas Wonderland: Interactive Holiday Greeting Card

An original **4-Moment Interactive Christmas Greeting Card** set inside a cozy winter cottage, complete with chiming string lights, golden stars, asymmetric frosted panels, a snowy village sill, and 3-layer winter snowfall. Visitors peel open a wax-sealed velvet parcel, wipe frost off a cottage window to reveal Santa flying overhead with a jolly `"Ho! Ho! Ho!"`, decorate a musical Christmas tree, shake a looping video snow globe beside textured knitted stockings, and personalize or share a greeting card directly via WhatsApp or PNG export.

![Moment 1: Snow Window & Christmas Countdown](docs/screenshots/01-frosted-window.png)

---

## Key Features & Top Controls

- **Wax-Sealed Entrance Parcel (`EntranceCurtain.tsx`):** Opens with a crimson-gold wax seal (`Open Card`) or `Open Silently`, unlocking Web Audio cleanly inside the user's first gesture.
- **Brass Sleigh Navigation Bar (`App.tsx`):** Jump freely across **Snow Window**, **Christmas Tree**, **Snow Globe**, and **Greeting Card** while keeping frost progress, tree ornaments, and opened stockings intact.
- **Interactive Top String Lights (`TopFairyLights.tsx`):** `12` glowing holiday bulbs nested beside golden stars that chime musical notes and swing with GSAP elastic physics on hover or click.
- **Hybrid Holiday Audio Engine (`soundEngine.ts`):** Switch anytime between **Jingle Bells Brass & Sleigh** (bundled MP3) and **two Web Audio API synthesizer melodies** (*Deck the Halls* and *We Wish You a Merry Christmas*), plus instant mute/unmute and `Read Aloud` letter speech synthesis.
- **Global Snowfall Toggle (`RealisticSnowCanvas.tsx`):** Switch between *Gentle* and *Flurry* snowfall across `475` desktop (`275` mobile) bokeh, rotating ice crystals, powder, and golden dust particles with cursor wind physics.

---

## 4 Interactive Christmas Moments

### 1. Snow Window & Live Countdown
- **Wipeable Frosted Window (`MomentFrostWindow.tsx`):** Rub across the frosty `<canvas>` (showing live clear percentage beneath the frame) or click **Clear Window** to reveal Santa flying above a snowy moonlit village.
- **Santa's Surprise Laugh (`playSantaHoHoHo()`):** Once the frost clears (`86%+` or `Clear Window`), Santa lets out a warm `"Ho! Ho! Ho!"` accompanied by a sleigh-bell shimmer (respects mute mode).
- **Live December 25 Countdown:** Displays real-time `Days : Hours : Minutes : Seconds` in crisp `tabular-nums` right on the window sill.

### 2. Musical Christmas Tree
![Moment 2: Musical Christmas Tree Room](docs/screenshots/02-musical-tree-parlor.png)
- **One-Click Full Trim & Custom Placement (`MomentTrimTree.tsx`):** Click **Decorate All Ornaments** to hang a balanced `15`-ornament arrangement across all branches, toggle the glowing golden star topper, or add/reposition six ornament types (*Red Bauble*, *Gold Bell*, *Candy Cane*, *Gingerbread*, *Snowflake*, and *Gold Star*).
- **Interactive Chimes:** Clicking any ornament on the tree plays a pitched musical chime (`double-click` removes an ornament, or use **Clear All** to start fresh).

### 3. Real-Video Snow Globe & Knitted Wool Stockings
![Moment 3: Snow Globe & Christmas Socks](docs/screenshots/03-snowglobe-and-stockings.png)
- **Crystal Snow Globe (`4` Video Scenes):** Tap or swipe the snow globe to shake up swirling `<canvas>` snow sparkles and cycle through four looping holiday videos (*Santa Snow Globe*, *Snowman Snow Globe*, *Dancing Gingerbread*, and *Golden Christmas Tree*).
- **3 Knitted Wool Stockings (`MomentGlobeStockings.tsx`):** Tap the textured 3D-shaded *Red Santa Sock*, *Green Pine Sock*, or *Gold Star Sock* hanging from forged brass mantel pegs to reveal animated holiday keepsake stickers and wishes (`1/3` to `3/3 Opened`).

### 4. Cozy Fireplace, Greeting Card Studio & Sharing
![Moment 4: Fireplace & Greeting Card](docs/screenshots/04-fireside-christmas-card.png)
- **Interactive Hearth & Holiday Quotes (`MomentFiresideCard.tsx`):** Features a looping fireplace video where clicking the flames sparks golden embers, `Read Aloud` narration, and `8` cycling warm Christmas quotes.
- **Live Card Styles & Fonts (`PersonalizeStudioModal.tsx`):** Customize recipient (`To`), sender (`From`), full letter paragraphs, `4` paper styles (*Red & White*, *Warm Cream*, *Forest Green*, *Night Sky*), `5` full-letter fonts (`Caveat`, `Dancing Script`, `Berkshire Swash`, `Great Vibes`, `Playfair Display`), and `4` wax seals (*Star*, *Reindeer*, *Pine*, *Bell*, or hidden).
- **Direct WhatsApp Share, Custom URLs & PNG Export (`shareCard.ts`, `exportLetterPng.ts`):** Click **Share via WhatsApp** to open WhatsApp (`https://api.whatsapp.com/send?text=...`) with your greeting and personalized URL pre-filled so you can pick any contact or group directly, click **Copy Share Link** (`?to=...&from=...&paper=...&font=...&seal=...`), or click **Download Card PNG** to save a high-resolution keepsake card.

---

## Tech Stack & Local Setup

- **Stack:** React 19, TypeScript 5.7 (strict), Vite 6, GSAP 3 (`@gsap/react`), HTML5 2D Canvas (wipeable frost glass, snow globe swirl, 3-layer snowfall, PNG card renderer), Web Audio API + HTML5 Audio.

```bash
git clone https://github.com/viochris/merry-christmas-wonderland.git
cd merry-christmas-wonderland
npm install
npm run dev
```

### Verification & Utility Scripts

```bash
npm run typecheck
node scripts/self-check.mjs
npm run build
node scripts/capture-hd-screenshots.mjs
```

---

## Media, Artwork & License Credits

- **Festive Music Track (`public/audio/jingle-bells-festive.mp3`):** *"Jingle Bells"* by Kevin MacLeod (Incompetech), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) via Wikimedia Commons.
- **Santa Claus Laugh (`public/audio/santa-hohoho.mp3`):** *"Santa Claus, Oh Oh Oh #1"* by Joseph Sardin (BigSoundBank #2074), **Public Domain (CC0 1.0)**.
- **Snowfall Stamp (`public/media/snowfall-loop.gif`):** Wikimedia Commons, **Public Domain (CC0 1.0)**.
- **Animated Snow Globe Video Loops (`public/media/globe-santa.mp4`, `globe-snowman.mp4`, `globe-gingerbread.mp4`, `globe-goldtree.mp4`):** Royalty-free holiday video clips (#26653, #13979, #47405, #19614) under the [Mixkit Stock Video Free License](https://mixkit.co/license/#videoFree).
- **Storybook Illustrations & Hearth Loop (`public/media/*.webp`, `*.gif`, `*.mp4`):** Custom-crafted gouache holiday illustrations and loops created for Merry Christmas Wonderland.
