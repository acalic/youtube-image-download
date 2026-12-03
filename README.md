# Image download for YouTube

A lightweight Chrome extension for previewing and downloading YouTube video cover images (thumbnails) in the highest available resolution. Supports videos, Shorts and live streams.

![Extension promotional banner](docs/marquee-promo.png)

## Features

- Supports regular videos, Shorts and live video pages.
- Detects the active video and selects the highest available thumbnail from supported resolutions.
- Shows image dimensions and provides a direct download or original image link.
- Automatically adapts to light and dark mode.
- No account, analytics, tracking or external JavaScript dependencies.

## Preview

![Extension feature overview](docs/promotional-overview.png)

## Install from Chrome Web Store

[Install Image download for YouTube](https://chromewebstore.google.com/detail/hmddfalndciigbdmikpibaleammmkcbm)

## Install locally (development)

1. Clone or download this repository and extract it.
2. Open `chrome://extensions` in Google Chrome.
3. Enable Developer mode and select Load unpacked.
4. Select the directory containing `manifest.json`.
5. Open a YouTube video and click the extension icon.

## Implementation

Built with JavaScript, HTML, CSS and Chrome Extensions Manifest V3. The `activeTab` permission is used to identify the current video when the popup opens. The extension requests images directly from `https://i.ytimg.com/` and processes them locally.

## Release status

Version 2.0 is published and available on the Chrome Web Store.

[Privacy policy](https://acalic.co/privacy/youtube-image-download/) | [Portfolio](https://acalic.co/)

This is an independent extension and is not affiliated with YouTube or Google.
