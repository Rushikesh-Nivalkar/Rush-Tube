<p align="center"><img src="brand/rushtube-logo-full.png" alt="RushTube" width="360"></p>

# RushTube

[![Latest release](https://img.shields.io/github/v/release/Rushikesh-Nivalkar/Rush-Tube?style=for-the-badge)](https://github.com/Rushikesh-Nivalkar/Rush-Tube/releases/latest)
[![Issues](https://img.shields.io/github/issues/Rushikesh-Nivalkar/Rush-Tube?style=for-the-badge)](https://github.com/Rushikesh-Nivalkar/Rush-Tube/issues)
[![License](https://img.shields.io/github/license/Rushikesh-Nivalkar/Rush-Tube?style=for-the-badge)](LICENSE)

**Ad-free YouTube for your Android phone.** Your feed, Shorts, subscriptions and playlists, with no ads ever, sponsors skipped, and videos that pick up where you stopped.

> **RushTube is in development.** The first release isn't out yet; this page fills in as it lands. It's a personal project, not affiliated with YouTube or Google. See the [Legal Disclaimer](#legal-disclaimer).

RushTube is the YouTube-only sibling of [Rush Flix](https://github.com/Rushikesh-Nivalkar/Rush-Flix), which brings movies, shows, Live TV and YouTube to Android TVs and phones. Both use the same YouTube engine, so a fix in one reaches the other.

---

## Which devices?

| Device | Supported |
|---|---|
| Android phones (Android 7.0 or newer) | ✅ |
| Android tablets | ✅ (phone layout) |
| Android TV / Google TV | Use [Rush Flix](https://github.com/Rushikesh-Nivalkar/Rush-Flix): it has YouTube built in |
| iPhone, iPad | ❌ Not supported |

---

## 📱 Install

1. On the phone, open the [latest release](https://github.com/Rushikesh-Nivalkar/Rush-Tube/releases/latest) and tap **`Rush-Tube_V….apk`** under **Assets**.
2. Open the downloaded file. If asked, allow your browser to **install unknown apps**, then tap **Install**.
3. Open **RushTube**.

Already have Rush Flix? RushTube installs next to it as a separate app.

## Sign in (optional)

RushTube works straight away without an account. Sign in for your Subscriptions, history, Watch Later, liked videos and playlists:

1. Tap the person icon (top right), then **Copy code and open yt.be/activate**.
2. Sign in with your Google account in the browser, paste the code and choose the account.
3. Come back to RushTube: it signs you in by itself.

Add more accounts the same way and switch between them from the same icon. Your sign-in stays on the phone: it's never included in backups or phone-to-phone transfers.

---

## What RushTube can do

- **No ads, ever,** with or without YouTube Premium.
- **Home** with topics: Shorts, Music, Gaming, News, Sports, Live and Kids.
- **Shorts** side by side on Home; open one and keep going.
- **Search** and **channel pages**.
- **Subscriptions** and **You** (history, Watch Later, liked videos, playlists) when signed in, with several accounts.
- **Pick up where you left off:** videos resume where you stopped, and a cyan bar shows how much you've watched.
- **Sponsors skipped automatically** ([SponsorBlock](https://sponsor.ajay.app/)), plus self-promotion and "like and subscribe" reminders.
- **Captions** with the CC button; once on, they stay on for the next videos.

**Coming next:** keep listening with the screen off or in another app (background play), picture-in-picture, a full watch page (description, related videos, comments, like and subscribe), playlists and search filters, and in-app updates.

## What it can't do

- **No downloads** or offline viewing.
- **No casting** to a TV. On a TV, use Rush Flix.
- **No posting:** no comments, uploads or live chat.
- **Videos can be slow to start,** and may begin at a lower quality before they sharpen. From v1.0.1 they start sooner and at a higher quality; a quality setting (Auto / 1080p / 720p) is on the way.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| **"App not installed"** | Install the newer APK over the existing app; don't uninstall first. If it persists, open an [issue](https://github.com/Rushikesh-Nivalkar/Rush-Tube/issues). |
| **Sign-in code expired** | Close the sign-in sheet and open it again for a fresh code. |
| **Videos are slow to start or look blurry** | Update to v1.0.1 or newer (You → Check for updates): videos start sooner and at a higher quality. The first video after opening the app takes longest. A quality setting is coming. |
| **A video won't play** | Try again later; some videos are region-locked, age-restricted or members-only. |

Still stuck? Open an [issue](https://github.com/Rushikesh-Nivalkar/Rush-Tube/issues).

---

## What's new

Release notes for every version are on the [Releases page](https://github.com/Rushikesh-Nivalkar/Rush-Tube/releases).

## For developers

Building from source, project structure and the release process: [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md).

---

## Legal Disclaimer

RushTube is a personal project intended for **educational and private use only**.

- RushTube does **not** host, store, cache, or distribute any video content; videos play straight from YouTube
- This project is **not affiliated** with YouTube or Google. "YouTube" is a trademark of Google LLC
- Use of YouTube is subject to YouTube's own Terms of Service

The author provides this code for educational purposes. **Use at your own risk.**

## Acknowledgements

- [SmartTube](https://github.com/yuliskov/SmartTube) (MIT, © yuliskov): inspiration for RushTube, whose YouTube engine is built on SmartTube's open-source engine (licence: [android/app/libs/youtube/LICENSE-SmartTube.txt](android/app/libs/youtube/LICENSE-SmartTube.txt))
- [SponsorBlock](https://sponsor.ajay.app/): community-marked sponsor segments, skipped automatically
