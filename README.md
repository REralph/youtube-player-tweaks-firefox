# YouTube Player Tweaks – Firefox Extension

![Firefox](https://img.shields.io/badge/Firefox-extension-FF7139?logo=firefoxbrowser&logoColor=white)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-blue)
![JavaScript](https://img.shields.io/badge/JavaScript-CSS-F7DF1E?logo=javascript&logoColor=black)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)

A small Firefox extension that makes YouTube calmer: a slim, dark video player, a **Comments** button for
cinema (theatre) mode so you can read the comments beside a large video, thumbnail previews that play with
sound, and pages without the clutter.

![YouTube player in theatre mode with the extension's Comments button left of the Autoplay switch](docs/screenshots/player.jpg)

*Theatre mode with the extension loaded: the slim progress bar, the small dimmed buttons, and the Comments
button (speech bubble) left of the Autoplay switch. Video: "Big Buck Bunny" © Blender Foundation,
[CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).*

## Features

- **Player styling**: a slim, dark progress bar with a dark-red dot, and smaller buttons that stay dim until
  you point at them. All the values are plain CSS in [`player.css`](player.css), with a comment on every line
  you might want to change.
- **Comments panel in cinema mode**: a speech-bubble button appears next to the Autoplay switch.
  In theatre mode it opens YouTube's own comments as a panel on the right of the video and resizes
  the player to fit. Press it again to close the panel.
- **Previews with sound**: hovering over a thumbnail plays the preview with sound (YouTube starts every one
  muted), without captions or buttons over the picture.
- **Cleaner pages**: six videos per row on the home page; no Premium promotions, sponsored cards, Create button
  or voice search; a grey notification count instead of a red one; dark-red icons under the video.
- **Lightweight and private**: no background script, no permissions beyond `youtube.com`, no data
  collected or sent anywhere.

## How it works

| File | Purpose |
|---|---|
| [`manifest.json`](manifest.json) | Manifest V3 definition; injects the CSS and scripts into `youtube.com` pages |
| [`player.css`](player.css) | Player look (progress bar, dot, buttons, time) and the cleaner pages |
| [`preview-sound.js`](preview-sound.js) | Turns the sound on for the thumbnail preview under the mouse, by pressing YouTube's own volume button |
| [`cinema-comments.js`](cinema-comments.js) | Adds the Comments button, detects theatre mode and moves the comments into a side panel. It builds its icon with DOM/SVG calls rather than `innerHTML`, because YouTube's Trusted Types policy blocks raw HTML strings |
| [`cinema-comments.css`](cinema-comments.css) | Layout of the side panel and the player while it is open |
| [`SignForFirefox.bat`](SignForFirefox.bat) | Helper the author uses to sign the add-on with Mozilla so it installs permanently |

## Install

### Try it (until Firefox restarts)

1. Download `youtube-player-tweaks-1.0.14-unsigned.zip` from the
   [latest release](https://github.com/REralph/youtube-player-tweaks-firefox/releases/latest) (or clone this repository).
2. Open `about:debugging#/runtime/this-firefox`.
3. Click **Load Temporary Add-on…** and pick the downloaded zip (or `manifest.json` in a clone).

### Install permanently

Firefox only keeps add-ons that Mozilla has signed. With a free
[addons.mozilla.org API key](https://addons.mozilla.org/developers/addon/api/key/):

```bash
npx web-ext sign --source-dir . --channel unlisted --api-key YOUR_KEY --api-secret YOUR_SECRET
```

Then install the `.xpi` it creates from `about:addons` → gear icon → **Install Add-on From File…**.
After any change, raise `version` in `manifest.json` before signing again.

## Customising

Change the colours in `player.css` (each one is marked `<--`), reload the add-on in
`about:debugging`, and refresh YouTube.

## Licence

[MIT](LICENSE) © 2026 Ralph Estrocio
