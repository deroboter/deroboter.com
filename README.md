# DEROBOTER desktop

A static, 1-bit early Macintosh inspired desktop for DEROBOTER. It uses plain HTML, CSS, and JavaScript, with no build step or external dependencies. Artist copy and links are maintained in `js/content-data.js`.

## Run locally

Open `index.html`, or serve the directory with `python3 -m http.server 8000` and visit `http://localhost:8000/`.

## Desktop controls

Double-click an icon to open its window on desktop. On touch screens or with a keyboard, tap once or press Enter. Drag a window by its striped title bar, click it to bring it forward, and use its square close box to close it. The File menu also opens every section. The menu-bar player plays `music/mix1.mp3` when pressed.

The desktop gains a subtle infection after idle time or several window opens. An occasional, dismissible system alert offers **Quarantine** or **Transmit** to the *Cybernetic Mind Virus* album. Use **Special > Infect** or **Special > Disinfect** to control the effect. Reduced-motion settings keep the infection static.

## Hidden terminal mode

Type `cmv`, enter the Konami code (↑ ↑ ↓ ↓ ← → ← → B A), or tap/click the Trash icon three times quickly. Type `mac`, press Escape or the visible **[EXIT]** button, or choose **Special > Restart** to return to the Macintosh desktop.

Add `?terminal` to the URL to open the full-screen text interface, or `?infected` to preview the infected desktop. The terminal uses the same site content as the desktop, displayed as text instead of windows.
