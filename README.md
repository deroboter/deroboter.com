# DJ Desktop - Retro Mac OS Website

A retro Macintosh-style website (System 6/7 era) for sharing DJ news and music. Built with plain HTML, CSS, and vanilla JavaScript.

## Quick Start

1. Open `index.html` in any modern browser
2. No build step or server required

## Project Structure

```
/
├── index.html              # Main HTML file
├── css/
│   └── styles.css          # All styles (monochrome Mac aesthetic)
├── js/
│   ├── desktop.js          # Window manager, menus, drag/drop
│   └── content.js          # Loads and renders content.json
├── content/
│   └── content.json        # All editable content
└── assets/
    └── icons/              # Custom icons (optional)
```

## How to Edit Content

All content is stored in **`content/content.json`**. Edit this file to update your site.

### DJ Info
```json
"dj": {
  "name": "YOUR NAME",
  "tagline": "Your tagline here"
}
```

### Welcome Message
```json
"welcome": {
  "title": "Welcome to my Desktop",
  "message": "Your welcome message..."
}
```

### News
Add news items to the `news` array:
```json
"news": [
  {
    "title": "Article Title",
    "date": "January 15, 2024",
    "body": "The news content..."
  }
]
```

### Music & Mixes
Add tracks/releases to `music` or `mixes` arrays:
```json
"music": [
  {
    "title": "Track Name",
    "type": "EP",                    // EP, Single, Track, Album, etc.
    "audio_url": "https://...",      // Direct audio file URL (plays in Now Playing)
    "embed_url": "https://...",      // SoundCloud/Mixcloud embed URL (opens in Player window)
    "download_url": "https://...",   // Optional download link
    "link_url": "https://..."        // Optional external link
  }
]
```

**Audio Options:**
- `audio_url`: Direct MP3/audio file - plays in the "Now Playing" mini player
- `embed_url`: SoundCloud/Mixcloud embed - opens in a separate Player window
- You can include both for flexibility

### Shows
Add upcoming shows to the `shows` array:
```json
"shows": [
  {
    "date": "Feb 15, 2024",
    "venue": "Club Name",
    "city": "Berlin, DE",
    "ticket_url": "https://..."   // Set to null if no tickets yet
  }
]
```

### Press Kit
```json
"presskit": {
  "bio": "Your full biography...",
  "highlights": [
    "Achievement 1",
    "Achievement 2"
  ],
  "downloads": [
    {
      "label": "Press Photos",
      "url": "https://..."
    }
  ]
}
```

### Contact
```json
"contact": {
  "email": "you@example.com",
  "links": [
    {
      "platform": "Instagram",
      "label": "@yourhandle",
      "url": "https://instagram.com/yourhandle"
    }
  ]
}
```

## Customization

### Styling
Edit `css/styles.css` to customize:
- Colors (currently monochrome black/white/gray)
- Fonts (uses Geneva/Verdana/Tahoma)
- Window sizes
- Desktop background pattern

### Icons
Icons are inline SVGs in `index.html`. You can:
1. Edit the SVG paths directly
2. Replace with your own SVG files in `assets/icons/`
3. Use PNG images (32x32px recommended)

### Menu Bar
Edit the menu structure in `index.html` to add/remove menu items.

### Window Behavior
Edit `js/desktop.js` to customize:
- Default window sizes (in `getWindowConfig()`)
- Initial window positions
- Keyboard shortcuts

## Features

- **Desktop Icons**: Click to select, double-click to open
- **Windows**: Draggable, resizable, with close/minimize buttons
- **Menu Bar**: File, View, Special menus with working actions
- **Live Clock**: Updates every minute
- **Audio Player**: Built-in "Now Playing" mini player
- **Embed Support**: SoundCloud/Mixcloud embeds in Player window
- **Keyboard Support**: ESC closes windows, Enter opens selected icon
- **Accessible**: Supports reduced-motion preferences

## Browser Support

Works in all modern browsers (Chrome, Firefox, Safari, Edge). No IE11 support.

## License

MIT License - feel free to use and modify.
