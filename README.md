# 📸 Flashbloom — Browser Photo Booth

**Strike a pose. Keep the moment.**

Flashbloom is a photo booth that runs entirely in your browser. Pick a layout, snap a strip with a countdown timer, dress it up with 96 custom-illustrated frames, filters, stickers and a caption, then download a sharp, print-ready PNG. No sign-up, no tracking, no uploads.

Live site: [https://iamparrish.github.io/Flashbloom/](https://iamparrish.github.io/Flashbloom/)

![HTML](https://img.shields.io/badge/HTML5-orange)
![CSS](https://img.shields.io/badge/CSS3-blue)
![JavaScript](https://img.shields.io/badge/Vanilla%20JS-yellow)
![Privacy](https://img.shields.io/badge/Privacy-100%25%20on--device-2ED9C3)

## ✨ Features

### 📷 Booth
- **5 layouts:** 4:5 Portrait (1 shot), 3-Photo Strip, 4-Photo Strip, 2x2 Grid, and Postcard (1 large + 2 small)
- **Countdown timer** of 3s (Quick), 5s (Classic) or 10s (Group), with an animated countdown ring and flash effect
- **Pose prompts** such as "Big smile!", "Silly face!" and "Finger hearts!"
- **Crop guide** overlay so you can line up inside the final photo slot
- **Switch front/rear camera**, mirror toggle, and sound mute
- **Retake** any single shot, or retake them all

### 🖼️ Studio
- **96 custom frames** across 5 categories: Classic, Neon, Cute, Retro and Party, with search and a "Surprise Me" random pick
- **8 filters** (Original, Black & White, Sepia, Vintage, Warm, Cool, Soft Glow, High Contrast) with an intensity slider
- **Sticker editor** with 28 stickers. Drag to move, use the corner handle to resize and rotate, and reorder layers
- **Captions** (up to 40 characters) in 4 font styles (Playful, Clean, Handwritten, Editorial) and 8 color options (Auto + 7 palette swatches), plus an optional date stamp
- **Undo / Redo** (up to 40 steps) and **Reset Edits**
- Live **canvas preview** that matches the exported print

### 💾 Export
- **Download** a high-resolution PNG (for example, 1200×2940 for the 3-photo strip)
- **Share** via the native share sheet where supported, with clipboard and download fallbacks
- Confetti when your print is ready 🎉

### 🎨 Experience
- Light and dark themes (remembers your choice, respects system preference)
- Responsive layout for desktop, tablet and mobile
- Reduced-motion support and screen-reader announcements
- Keyboard-accessible sticker controls

## 🔒 Privacy

Photos are captured and processed with the browser's camera and canvas APIs. Nothing is uploaded to a server. The only thing stored is your theme preference, in `localStorage`.

## 🚀 Getting Started

### Prerequisites

A modern browser with camera access. The camera requires a **secure context**, so use `https://` or `localhost`. Opening `index.html` directly from the file system may block camera access in some browsers.

### Run Locally

```bash
git clone https://github.com/iamparrish/Flashbloom.git
cd Flashbloom

# Serve over localhost so the camera works
python -m http.server 8080
# or
npx serve .
```

Then open `http://localhost:8080` and allow camera access.

## 🕹️ How to Use

1. **Start Booth** on the home screen.
2. **Setup:** choose a layout, a starting frame and a countdown timer. A live preview updates as you choose.
3. **Pose:** allow the camera, tap the shutter and follow the prompts. Retake any shot you don't like.
4. **Studio:** change frames, apply filters, add stickers, write a caption, and use Undo/Redo as needed.
5. **Print:** download the PNG or share it directly from your device.

### Sticker Keyboard Shortcuts

Select a sticker on the studio canvas, then:

| Key | Action |
|-----|--------|
| `←` `↑` `→` `↓` | Nudge position (hold `Shift` for larger steps) |
| `[` / `,` and `]` / `.` | Rotate left / right |
| `+` / `-` | Make bigger / smaller |
| `Delete` / `Backspace` | Remove sticker |
| `Esc` | Deselect |

## 🗂️ Project Structure

```
Flashbloom/
├── index.html    # App shell: home, setup, camera, studio and final screens
├── styles.css    # Theming (light/dark), layout, animations, components
└── app.js        # Layouts, frames, filters, stickers, camera, canvas rendering, export
```

## 🛠️ Built With

- **HTML5**: semantic screens, accessible controls, inline SVG icons
- **CSS3**: custom properties for theming, responsive grids, animations
- **Vanilla JavaScript**: Canvas 2D rendering, `getUserMedia` camera, Web Audio sound effects, pointer-based sticker editing, Web Share API
- **Google Fonts**: Fredoka, Nunito, Caveat, Playfair Display, Space Mono

No frameworks, no build step, no dependencies.

## 👤 Author

**Parrish Tarak**
- GitHub: [@iamparrish](https://github.com/iamparrish)
- Portfolio: [parrishtarak.vercel.app](https://parrishtarak.vercel.app/)

## 🤝 Contributing

Ideas for new frames, stickers or layouts are welcome!

1. Fork the project
2. Create your feature branch (`git checkout -b feature/YourFeature`)
3. Commit your changes (`git commit -m 'Add YourFeature'`)
4. Push to the branch (`git push origin feature/YourFeature`)
5. Open a Pull Request

## 📄 License

Open source under the MIT License.
