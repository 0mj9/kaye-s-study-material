# MediSpin — Medical Disease Knowledge Wheel

A beautiful, interactive medical education web app. Spin the wheel to discover diseases and learn everything about them. Add, edit, and delete diseases through a full CRUD interface.

---

## Files

```
medical-wheel/
├── index.html   ← Main page (open this in your browser)
├── style.css    ← All styling
├── data.js      ← Default disease data
├── app.js       ← All logic (wheel, CRUD, modals)
└── README.md    ← This file
```

---

## How to Run

**Option 1 — Local (no server needed)**
Just double-click `index.html` to open it in any modern browser.
Works offline. No Node.js, no npm, no build step required.

**Option 2 — Host for free online**

### Netlify (Drag & Drop, recommended)
1. Go to https://netlify.com and sign up for free
2. Go to your dashboard and find "Add new site → Deploy manually"
3. Drag the entire `medical-wheel/` folder onto the drop zone
4. Done! You get a live URL instantly

### GitHub Pages
1. Create a new GitHub repository
2. Upload all 4 files to the repo root
3. Go to Settings → Pages → Source: main branch, root folder
4. Your site goes live at `https://yourusername.github.io/repo-name`

### VS Code Live Server
1. Install the "Live Server" extension in VS Code
2. Open the folder in VS Code
3. Right-click `index.html` → "Open with Live Server"

---

## Features

### Spin View
- Animated spinning wheel with smooth easing
- Reveals the selected disease in a full info panel:
  - Definition
  - Symptoms (color-coded pills)
  - Treatments (green pills)
  - Prevention (teal pills)
  - When to see a doctor (amber warning box)
  - ICD-10 medical code
- Press **Space** to spin (keyboard shortcut)

### Manage View
- View all diseases in a card grid
- Search/filter by name or category
- **Add** new diseases via a clean form modal
- **Edit** any disease — all fields pre-filled
- **Delete** with a confirmation dialog
- Color picker + preset swatches for the wheel segment color
- All changes are saved to **localStorage** — they persist across browser sessions

---

## Adding More Diseases

**Via the UI:** Click the "Manage" tab, then "Add Disease"

**Via code:** Edit `data.js` and add a new object to `DEFAULT_DISEASES`:

```js
{
  id: "11",                      // unique string ID
  name: "Malaria",
  category: "Infectious",
  color: "#FF7043",              // hex color for the wheel segment
  icdCode: "B50",                // optional ICD-10 code
  definition: "A mosquito-borne...",
  symptoms: ["High fever", "Chills", "Sweating"],
  treatments: ["Antimalarials", "Artemisinin"],
  prevention: ["Mosquito nets", "Repellent"],
  seeDoctor: "If fever develops within weeks of travel to a malaria-risk area."
}
```

Note: `data.js` only sets the defaults for first-time visitors. Once someone has opened the app, their data is in `localStorage`. To reset to defaults, they can clear localStorage via browser DevTools.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Markup | HTML5 (semantic) |
| Styles | Pure CSS3 (custom properties, grid, flexbox, animations) |
| Logic | Vanilla JavaScript (ES6+) |
| Fonts | Google Fonts — DM Serif Display + DM Sans + DM Mono |
| Data | JSON in localStorage |
| Graphics | HTML5 Canvas API |
| Dependencies | **None** — zero external libraries |

---

## Customization Tips

- **Change default colors**: Edit the `color` field in `data.js` entries
- **Change the theme color**: Edit `--green-700` in `style.css`
- **Add a logo image**: Replace the SVG in `.logo` in `index.html`
- **Change font**: Replace the Google Fonts `<link>` and font variables in `style.css`
- **Wheel size**: Change `width/height` on `#wheelCanvas` (keep square) and `.wheel-wrap`
