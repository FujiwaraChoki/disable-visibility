# Force Visible

A browser extension that prevents websites from detecting when you switch tabs or lose focus.

## Features

| Feature | Description |
|---------|-------------|
| **Spoof Visibility** | Forces `document.visibilityState` to always return `'visible'` |
| **Document Hidden** | Forces `document.hidden` to always return `false` |
| **Has Focus** | Forces `document.hasFocus()` to always return `true` |
| **Block Visibility Events** | Prevents sites from registering `visibilitychange` listeners |
| **Block Blur Events** | Prevents sites from registering window `blur` listeners |
| **Block Keypresses** | Prevents sites from registering keyboard event listeners |

## Installation

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions`
3. Enable "Developer mode" (toggle in top right)
4. Click "Load unpacked" and select the extension folder

## Usage

Click the extension icon to open the settings popup. Toggle individual features on/off as needed.

- **Toggle ON** = Feature active
- **Toggle OFF** = Normal browser behavior

Note: Property overrides (Visibility, Hidden, Focus) require a page reload to take effect. Event blocking toggles work immediately.

## Use Cases

- Keep videos playing when switching tabs
- Prevent "Are you still there?" popups
- Stop sites from pausing content when unfocused
- Prevent keystroke logging on untrusted sites

## Files

```
├── manifest.json    # Extension configuration
├── popup.html       # Settings UI
├── popup.js         # Settings logic
├── background.js    # Service worker
├── content.js       # Settings sync (ISOLATED world)
└── inject.js        # Page overrides (MAIN world)
```

## Permissions

- `storage` - Save settings across sessions

## License

MIT
