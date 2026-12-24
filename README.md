# My Bimax

A surgery and recovery tracker for orthognathic (jaw) surgery. Single-page app; data stays in the browser's localStorage.

Open the GitHub Pages link in Safari → Share → **Add to Home Screen** for a full-screen app with its own icon.

## Windows app

`desktop/` is an Electron shell around the same page, with an installer and automatic updates.

- Install: download `My-Bimax-Setup-x.y.z.exe` from [Releases](https://github.com/Evanswachtz/my-bimax/releases/latest).
- Page updates arrive automatically from GitHub Pages (checked at start and every 30 minutes).
- App updates: bump `version` in `desktop/package.json` and push to main. GitHub Actions builds the installer and publishes the release; installed apps download it and install on restart.

## Source

The app is one React component, `src/App.jsx`, styled with Tailwind. `npm install && npm run build` writes `dist/app.js` and `dist/out.css`; `index.html` is the same bundle inlined into one file.

This is not medical advice.

## License

[MIT](LICENSE)
