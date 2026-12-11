<p align="center"><img src="brand/rushtube-logo-full.png" alt="RushTube" width="360"></p>

# RushTube

[![Latest release](https://img.shields.io/github/v/release/Rushikesh-Nivalkar/Rush-Tube?style=for-the-badge)](https://github.com/Rushikesh-Nivalkar/Rush-Tube/releases/latest)
[![Issues](https://img.shields.io/github/issues/Rushikesh-Nivalkar/Rush-Tube?style=for-the-badge)](https://github.com/Rushikesh-Nivalkar/Rush-Tube/issues)
[![License](https://img.shields.io/github/license/Rushikesh-Nivalkar/Rush-Tube?style=for-the-badge)](LICENSE)

**Ad-free YouTube for your Android phone.** Your feed, Shorts, subscriptions and playlists, with no ads ever, sponsors skipped, and videos that pick up where you stopped.

> RushTube is a personal project, not affiliated with YouTube or Google. See the [Legal Disclaimer](#legal-disclaimer).

RushTube is the YouTube-only sibling of [Rush Flix](https://github.com/Rushikesh-Nivalkar/Rush-Flix), which brings movies, shows, Live TV and YouTube to Android TVs and phones. Both use the same YouTube engine, so a fix in one reaches the other.

---

## Which devices?

| Device | Supported |
|---|---|
| Android phones (Android 7.0 or newer) | ✅ |
| Android tablets | ✅ (turns with the screen; videos in a grid) |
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
- **Sharp and quick:** videos play in up to 1080p and usually start within a few seconds.
- **The video's own language:** RushTube plays the original audio, not YouTube's dubbed or auto-dubbed versions.
- **Watch page:** title, channel, views, date and description under the video in portrait; rotate the phone or tap the fullscreen button for full screen.
- **Double-tap to skip:** double-tap the right side of the video to jump 10 s forward, the left side to go 10 s back; keep tapping to skip more.
- **Floating window (picture-in-picture):** press **Back** or the minimise button (top right) and the video shrinks into a small window over RushTube, so you can keep browsing. Going to your home screen or another app does the same. Tap the window to make it big again; swipe it away to stop.
- **Background play:** the sound keeps going with the screen off or the phone locked, with **Play / Pause** and **Close** in the notification.
- **Turns with your screen:** hold the phone or tablet sideways and RushTube turns too, with videos laid out side by side. It follows your phone's auto-rotate setting.
- **Updates inside the app:** RushTube checks for new versions by itself (or **You → Check for updates**).
- **Send feedback** from the **You** page: tell us what's broken or what you'd like, no account needed.

**Coming next:** related videos, comments, like and subscribe on the watch page, playlists and search filters, and a quality setting.

## What it can't do

- **No downloads** or offline viewing.
- **No casting** to a TV. On a TV, use Rush Flix.
- **No posting:** no comments, uploads or live chat.
- **No quality menu yet:** the player picks the best quality your connection can keep up with (up to 1080p).

---

## Troubleshooting

| Problem | Fix |
|---|---|
| **"App not installed"** | Install the newer APK over the existing app; don't uninstall first. If it persists, open an [issue](https://github.com/Rushikesh-Nivalkar/Rush-Tube/issues). |
| **Sign-in code expired** | Close the sign-in sheet and open it again for a fresh code. |
| **Videos are slow to start, blurry or in the wrong language** | Update RushTube (You → Check for updates). |
| **The sound stops when the phone locks** | Set RushTube's battery use to **Unrestricted** (Settings → Apps → RushTube → Battery). Xiaomi, Redmi, Poco, Samsung and OnePlus phones are strict about this. |
| **No floating window** | Check Settings → Apps → RushTube → **Picture-in-picture** is allowed. Shorts don't float. |
| **No Play / Pause notification** | Allow RushTube's notifications (Settings → Apps → RushTube → Notifications). The sound plays in the background either way. |
| **RushTube stays upright when I turn the phone** | Turn on **Auto-rotate** in the phone's quick settings. |
| **A video won't play** | Try again later; some videos are region-locked, age-restricted or members-only. |

Still stuck? Use **Send feedback** on the You page, or open an [issue](https://github.com/Rushikesh-Nivalkar/Rush-Tube/issues).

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
- [ExoPlayer](https://github.com/google/ExoPlayer) (Apache 2.0, © Google): the video player, in [SmartTube's version](https://github.com/yuliskov/SmartTube/tree/master/exoplayer-amzn-2.10.6) with YouTube's SABR streaming (licence: [android/app/libs/youtube/LICENSE-ExoPlayer.txt](android/app/libs/youtube/LICENSE-ExoPlayer.txt))
- [SponsorBlock](https://sponsor.ajay.app/): community-marked sponsor segments, skipped automatically
