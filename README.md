# My Bimax

Personal surgical & recovery tracker (orthognathic surgery). Single-page app; data stays in the browser's localStorage.

Open the GitHub Pages link in Safari → Share → **Add to Home Screen** for a full-screen app with its own icon.

## Windows app

`desktop/` is an Electron shell around the same page, with an installer and automatic updates.

- Install: download `My-Bimax-Setup-x.y.z.exe` from [Releases](https://github.com/Evanswachtz/my-bimax/releases/latest).
- Page updates arrive automatically from GitHub Pages (checked at start and every 30 minutes).
- App updates: bump `version` in `desktop/package.json`, then push a tag `vX.Y.Z`. GitHub Actions builds the installer and publishes the release; installed apps download it and install on restart.
