# Chapter 21 — A Little Universe Made For You 💙

A romantic, interactive, midnight-blue 3D birthday surprise website built with **React (JavaScript)**, **Vite**, **Spline (`@splinetool/react-spline`)**, **GSAP**, and **Lucide React**.

Designed to be **beginner-friendly** so you can easily personalise every name, date, message, photograph, sticker, song, and Spline 3D scene from just four clean files inside `src/data/`.

---

## 1. Install & Run Locally

Make sure you have [Node.js](https://nodejs.org/) (v18+) installed.

```bash
# 1. Install dependencies
npm install

# 2. Start the local development server
npm run dev
```

Open the local URL printed in your terminal (usually `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

---

## 2. Project Structure

```
src/
  assets/
    photos/       # Drop your real photographs here
    stickers/     # Drop transparent PNG cutout stickers here
    music/        # Drop your optional .mp3 song here
  data/
    birthdayContent.js   # ALL text, names, dates, letter & final message
    memories.js          # Gallery Polaroids & timeline cards
    stickers.js          # Sticker files, sizes, tilts & animations
    splineScenes.js      # Central Spline .splinecode URLs (one place!)
  scenes/
    WelcomeScene.jsx     # Floating 3D glass heart (Spline + CSS 3D fallback)
    BirthdayScene.jsx    # Metallic silver 3D "21" (Spline + CSS 3D fallback)
    GiftScene.jsx        # Interactive 3D gift box (Spline + CSS 3D fallback)
  components/            # Clean, small reusable React components
  hooks/                 # GSAP scroll reveals, reduced motion & auto asset loader
  styles/                # global.css, animations.css, components.css
```

---

## 3. How to Personalise Everything (No Component Editing Needed!)

### Edit Names, Date, Messages, Letter & Final Surprise
Open **`src/data/birthdayContent.js`** and replace:
- `recipientName`: `'[His Name]'`
- `recipientNickname`: `'[His Nickname]'`
- `senderName`: `'[Your Name]'`
- `birthdayDate`: `'28 December 2026'`
- `letter.greeting`, `letter.paragraphs`, `letter.closing`, `letter.signature`
- `giftBox.finalMessage`

### Add Your Real Photographs (Gallery, Letter & Gift Reveal)
1. Save your photos into **`src/assets/photos/`** (e.g., `beach.jpg`, `coffee.png`, `us-1.webp`).
   - *Tip:* Compress very large images first using [Squoosh](https://squoosh.app/) so the site stays fast on phones.
2. Open **`src/data/memories.js`** and fill in `fileName`, `title`, `caption`, and optional `date`:
   ```js
   {
     id: 'memory-1',
     fileName: 'beach.jpg',
     title: 'Sunset Walk',
     caption: 'One of my favourite evenings with you.',
     date: 'May 2026',
     size: 'large',    // 'small' | 'medium' | 'large' | 'wide'
     rotation: -2.5,   // Polaroid tilt in degrees
   }
   ```
3. To attach a photo to the **Letter** or **Final Gift Surprise**, set `letter.attachedPhotoFile` or `giftBox.featuredPhotoFile` in `src/data/birthdayContent.js`.

### Create & Add Custom Photo Stickers
1. Cut out the background of your favourite photos as **transparent PNGs** (using [remove.bg](https://www.remove.bg/), Photoshop, Canva, or iPhone/Android *"press and hold subject → copy/save"*).
2. Save the PNG files in **`src/assets/stickers/`** (e.g., `sticker-1.png`).
3. Open **`src/data/stickers.js`** and set `fileName`, `size`, `rotation`, and `animation` (`'float' | 'sway' | 'bob' | 'none'`).
4. The `<PhotoSticker />` component automatically adds a crisp white die-cut outline, soft shadow, floating motion, and bounce-on-click!

### Edit the Timeline
Open **`src/data/memories.js`** and update `timelineMoments` with your real dates, titles, captions, and optional photo/sticker references.

### Add Optional Background Music
1. Save an `.mp3` (or `.m4a`/`.ogg`) file into **`src/assets/music/`** (e.g., `song.mp3`).
2. Open **`src/data/birthdayContent.js`** and update:
   ```js
   music: {
     title: 'Our Song',
     subtitle: 'Click to play',
     fileName: 'song.mp3',
     directUrl: '',
   }
   ```
Audio **never autoplays**—it only plays when he clicks the Play button.

---

## 4. Spline 3D Scene Integration

Right now, all 3 URLs inside **`src/data/splineScenes.js`** are intentionally empty (`''`) so no fake remote scene URLs are pretended to exist. While empty, the website renders rich, interactive **3D CSS/SVG fallback scenes** (a translucent glowing glass heart, a layered metallic silver 3D **21**, and a clickable 3D midnight-blue gift box whose lid opens and bursts particles!).

Whenever you create your own scenes in [Spline](https://app.spline.design/):

### Scene 1 — Welcome Glass Heart (`splineScenes.welcome.url`)
1. Create a new Spline file with a dark background (`#07152F`) or transparent background.
2. Add a heart shape with a **Glass / Transmission** material (tint `#83B8E8`, high roughness ~0.08, IOR ~1.45, subtle Fresnel `#DCEBFA`).
3. Add soft blue **Point Lights** and tiny floating spheres/stars around it.
4. Add a gentle floating animation (State transition loop) and **Orbit / Look At** mouse interaction.
5. Click **Export → Code Export → React / Spline Viewer**, copy the `.splinecode` URL, and paste it into `splineScenes.welcome.url`.

### Scene 2 — Metallic Silver 3D "21" (`splineScenes.birthday21.url`)
1. Add a **3D Text** object displaying `21` in a classic serif font with extrusion & bevels.
2. Apply a **Matcap / Metallic** material (silver `#DCEBFA` with subtle blue rim lighting `#83B8E8` and soft champagne highlight).
3. Add drifting star particles and gentle slow rotation.
4. Export and paste the `.splinecode` URL into `splineScenes.birthday21.url`.

### Scene 3 — Interactive 3D Gift Box (`splineScenes.giftBox.url`)
1. Model a rounded midnight-blue cube base (`#102B55`), a slightly wider lid, and silver metallic ribbon bands + bow (`#EEF4FC`).
2. Add a **Mouse Down** event state named **`OpenGift`** (or update `openEventName` in `splineScenes.js`) that lifts and rotates the lid open.
3. Export and paste the `.splinecode` URL into `splineScenes.giftBox.url`.

Each scene is **lazy-loaded** only when its section scrolls into view and gracefully falls back if offline or if loading fails.

---

## 5. Customising Colours & Animations

- **Colours & fonts:** Edit the CSS variables at the top of **`src/styles/global.css`**.
  - `--midnight-navy: #07152f`
  - `--deep-royal: #102b55`
  - `--ocean-blue: #24558a`
  - `--ice-blue: #83b8e8`
  - `--cloud-blue: #dcebfa`
  - `--soft-white: #f5f8ff`
- **Floating & glow animations:** Edit **`src/styles/animations.css`**.
- **Section layouts & 3D styles:** Edit **`src/styles/components.css`**.
- Visitors can also click the **Motion On / Off** button in the top navigation bar at any time to reduce motion.

---

## 6. Deploying to Vercel

1. Push this project folder to a GitHub repository.
2. Sign in to [Vercel](https://vercel.com/) and click **Add New → Project**.
3. Import your GitHub repository.
4. Vercel automatically detects Vite using the included `vercel.json`:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy** and share your private birthday link on **28 December 2026**! 💙
