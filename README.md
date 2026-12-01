# Merry Christmas Wonderland: Interactive Holiday Greeting Card

An original **4-Moment Interactive Christmas Greeting Card** set inside a cozy winter house with twinkling lights, layered snowy pine trees, and falling winter snow. Visitors can peel open a wax-sealed envelope, wipe snow off a cottage window, decorate a musical Christmas tree in one click, shake a real-video snow globe next to hanging Christmas socks, and customize or share a greeting card via WhatsApp or PNG download.

![Moment 1: Snow Window & Christmas Countdown](docs/screenshots/01-frosted-window.png)

---

## 4 Interactive Christmas Moments

### 1. Snow Window & Live Countdown
- **Wipe the Snowy Window:** Drag your finger or cursor across the frosty window `<canvas>` (with live clear-percentage shown below the frame until `86%` clear) to reveal Santa flying over a snowy village!
- **Live December 25 Countdown:** Shows real-time `Days : Hours : Minutes : Seconds` in `tabular-nums` right on the window sill.

### 2. Decorate the Christmas Tree
![Moment 2: Musical Christmas Tree Room](docs/screenshots/02-musical-tree-parlor.png)
- **Quick Decorate All & Musical Notes:** Click **Decorate All Ornaments** to hang `15` balanced ornaments across the tree in one click, or pick from six ornaments (*Red Bauble*, *Gold Bell*, *Candy Cane*, *Gingerbread*, *Snowflake*, and *Gold Star*) to play gentle musical notes!

### 3. Real-Video Snow Globe & Hanging Christmas Socks
![Moment 3: Snow Globe & Christmas Socks](docs/screenshots/03-snowglobe-and-stockings.png)
- **Snow Globe (`4` Video Scenes):** Tap or swipe the snow globe to shake it and switch between four looping holiday videos (*Santa Snow Globe*, *Snowman Snow Globe*, *Dancing Gingerbread*, and *Golden Christmas Tree*).
- **3 Hanging Christmas Socks:** Tap the *Red Santa Sock*, *Green Pine Sock*, or *Gold Star Sock* on the shelf to reveal holiday surprises and wishes!

### 4. Cozy Fireplace & Personalized Greeting Card
![Moment 4: Fireplace & Greeting Card](docs/screenshots/04-fireside-christmas-card.png)
- **Interactive Fireplace:** Loops a warm hearth fire where clicking the flames makes golden sparks fly!
- **Full-Letter Font Styles, Direct WhatsApp Share & PNG Download:** Switch live between four card styles (*Red & White*, *Warm Cream*, *Forest Green*, *Night Sky*) and five font styles (`Caveat`, `Dancing Script`, `Berkshire Swash`, `Great Vibes`, `Playfair Display`) across the entire letter, download a crisp **`Download Card PNG`** with a bottom-right wax seal, share directly via **`Share via WhatsApp`**, or copy a custom URL (`?to=...&from=...&paper=...&font=...&seal=...`).

---

## Realistic 3-Layer Snowfall & Hybrid Audio

- **3-Layer Snowfall (`RealisticSnowCanvas.tsx`):** Layers soft bokeh foreground flakes, rotating ice crystals with cursor wind physics, and distant snow flurries.
- **3-Track Music Player:** Switch anytime between **Jingle Bells Brass & Sleigh** (bundled MP3) and two **Web Audio API** holiday melodies.

---

## Tech Stack & Local Setup

- **Stack:** React 19, TypeScript 5.7 (strict), Vite 6, GSAP 3 (`@gsap/react`), HTML5 2D Canvas (wipeable snow window, snow globe particles, 3-layer snowfall, PNG card exporter), Web Audio API + HTML5 Audio.

```bash
git clone https://github.com/viochris/merry-christmas-wonderland.git
cd merry-christmas-wonderland
npm install
npm run dev
npm run typecheck
node scripts/self-check.mjs
npm run build
```

---

## Media, Artwork & License Credits

- **Festive Music Track (`public/audio/jingle-bells-festive.mp3`):** *"Jingle Bells"* by Kevin MacLeod (Incompetech), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) via Wikimedia Commons.
- **Santa Claus Laugh (`public/audio/santa-hohoho.mp3`):** *"Santa Claus, Oh Oh Oh #1"* by Joseph Sardin (BigSoundBank #2074), **Public Domain (CC0 1.0)**.
- **Snowfall Stamp (`public/media/snowfall-loop.gif`):** Wikimedia Commons, **Public Domain (CC0 1.0)**.
- **Animated Snow Globe Video Loops (`public/media/globe-santa.mp4`, `globe-snowman.mp4`, `globe-gingerbread.mp4`, `globe-goldtree.mp4`):** Royalty-free holiday video clips (#26653, #13979, #47405, #19614) under the [Mixkit Stock Video Free License](https://mixkit.co/license/#videoFree).
- **Storybook Illustrations & Hearth Loop (`public/media/*.webp`, `*.gif`, `*.mp4`):** Custom-crafted gouache holiday illustrations and loops created for Merry Christmas Wonderland.
