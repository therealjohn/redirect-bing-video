# Bing Video to YouTube Redirect

A lightweight Chrome/Edge extension that automatically redirects Bing Video pages to the original YouTube video.

## Why?

When you click a YouTube video in Bing search results, it opens in Bing's video player instead of YouTube - which I never want to happen. This extension detects when you're on a Bing Video page and redirects you to the actual YouTube video.

## Installation

1. Clone or download this repository
   ```
   git clone https://github.com/YOUR_USERNAME/redirect-bing-video.git
   ```

2. Open your browser's extension page:
   - **Edge**: `edge://extensions`
   - **Chrome**: `chrome://extensions`

3. Enable **Developer mode** (toggle in the top-right corner)

4. Click **Load unpacked**

5. Select the `redirect-bing-video` folder

The extension is now active. Any Bing Video page with a YouTube video will automatically redirect to YouTube.

## How it works

The extension runs a content script on `bing.com/videos/*` pages that:
1. Searches for YouTube links in anchor elements
2. Checks for YouTube embed iframes
3. Scans page HTML for YouTube URLs

When found, it redirects to the YouTube video.

## Files

- `manifest.json` - Extension configuration (Manifest V3)
- `content.js` - Content script that finds and redirects to YouTube

## License

MIT
