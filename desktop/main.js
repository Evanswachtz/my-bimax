// My Bimax for Windows
// The app shows the same page as the phone version, bundled so it works offline.
// Two kinds of updates:
//   • page updates: newer index.html from GitHub Pages, downloaded in the background (like the phone gets)
//   • app updates:  a new installer from GitHub Releases, via electron-updater
const { app, BrowserWindow, protocol, net, shell, ipcMain, Menu, nativeTheme, session, powerMonitor } = require("electron");
const path = require("path");
const fs = require("fs");
const { pathToFileURL } = require("url");
const { autoUpdater } = require("electron-updater");

const PAGES = "https://evanswachtz.github.io/my-bimax/";
const START = "app://bimax/index.html";

protocol.registerSchemesAsPrivileged([
  { scheme: "app", privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true, stream: true } },
]);

if (!app.requestSingleInstanceLock()) { app.quit(); process.exit(0); }
app.setAppUserModelId("com.evanswachtz.mybimax");

/* ---------------- page content (bundled, or a newer downloaded copy) ---------------- */
const BUNDLED = path.join(__dirname, "web", "index.html");
const CACHE_DIR = path.join(app.getPath("userData"), "content");
const CACHED = path.join(CACHE_DIR, "index.html");
const verOf = (html) => { const m = /var V="(\d+)"/.exec(html || ""); return m ? Number(m[1]) : 0; };
const verOfFile = (f) => { try { return verOf(fs.readFileSync(f, "utf8")); } catch { return 0; } };
const contentFile = () => (verOfFile(CACHED) > verOfFile(BUNDLED) ? CACHED : BUNDLED);
let loadedVersion = 0;

async function checkContent() {
  try {
    const r = await net.fetch(PAGES + "version.json?t=" + Date.now(), { cache: "no-store" });
    if (!r.ok) return null;
    const v = Number((await r.json()).v) || 0;
    if (v <= Math.max(loadedVersion, verOfFile(contentFile()))) return verOfFile(contentFile()) > loadedVersion ? { kind: "content" } : null;
    const h = await (await net.fetch(PAGES + "index.html?t=" + Date.now(), { cache: "no-store" })).text();
    if (verOf(h) < v || h.length < 20000 || !h.includes("<script")) return null; // half-deployed or broken: skip
    fs.mkdirSync(CACHE_DIR, { recursive: true });
    fs.writeFileSync(CACHED + ".tmp", h);
    fs.renameSync(CACHED + ".tmp", CACHED);
    return { kind: "content" };
  } catch { return null; }
}

/* ---------------- app updates (new installer) ---------------- */
autoUpdater.autoDownload = true;
autoUpdater.autoInstallOnAppQuit = true;
let appUpdate = null; // version string once downloaded
autoUpdater.on("update-downloaded", (info) => { appUpdate = info.version; notify({ kind: "app", version: info.version }); });
autoUpdater.on("error", () => {});
const checkApp = async () => {
  if (!app.isPackaged) return null;
  try { await autoUpdater.checkForUpdates(); } catch { return null; }
  return appUpdate ? { kind: "app", version: appUpdate } : null;
};

/* ---------------- window ---------------- */
let win = null;
const STATE = path.join(app.getPath("userData"), "window.json");
const loadState = () => { try { return JSON.parse(fs.readFileSync(STATE, "utf8")); } catch { return {}; } };
const saveState = () => {
  if (!win || win.isDestroyed()) return;
  try { fs.writeFileSync(STATE, JSON.stringify({ ...win.getNormalBounds(), max: win.isMaximized() })); } catch {}
};
const notify = (u) => { if (win && !win.isDestroyed()) win.webContents.send("bimax:update-ready", u); };

function createWindow() {
  const st = loadState();
  const dark = nativeTheme.shouldUseDarkColors;
  win = new BrowserWindow({
    width: st.width || 1320, height: st.height || 860, x: st.x, y: st.y,
    minWidth: 1040, minHeight: 640,
    show: false,
    title: "My Bimax",
    icon: path.join(__dirname, "web", "icon-512.png"),
    backgroundColor: dark ? "#141414" : "#f7f6f2",
    titleBarStyle: "hidden",
    titleBarOverlay: { color: dark ? "#141414" : "#f7f6f2", symbolColor: dark ? "#f2f2f2" : "#111111", height: 48 },
    webPreferences: { preload: path.join(__dirname, "preload.js"), contextIsolation: true, sandbox: true, spellcheck: true },
  });
  if (st.max) win.maximize();
  win.once("ready-to-show", () => win.show());
  ["resize", "move", "maximize", "unmaximize"].forEach((e) => win.on(e, () => { clearTimeout(win._st); win._st = setTimeout(saveState, 400); }));
  win.on("close", saveState);

  // links to studies, Gemini etc. open in the normal browser
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:|^mailto:|^tel:/.test(url)) shell.openExternal(url); return { action: "deny" }; });
  win.webContents.on("will-navigate", (e, url) => { if (!url.startsWith("app://")) { e.preventDefault(); shell.openExternal(url); } });

  loadedVersion = verOfFile(contentFile());
  win.loadURL(START);
}

/* ---------------- bridge ---------------- */
const hex = (c) => {
  const m = /rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(c || "");
  return m ? "#" + [m[1], m[2], m[3]].map((n) => Number(n).toString(16).padStart(2, "0")).join("") : null;
};
ipcMain.on("bimax:version", (e) => { e.returnValue = app.getVersion(); });
ipcMain.on("bimax:title-bar", (_e, bg, fg) => {
  const b = hex(bg), f = hex(fg);
  if (!win || !b) return;
  try { win.setTitleBarOverlay({ color: b, symbolColor: f || "#888888", height: 48 }); win.setBackgroundColor(b); } catch {}
});
ipcMain.handle("bimax:check-updates", async () => {
  const a = await checkApp();
  if (a) return { ...a, ready: true };
  const c = await checkContent();
  if (c) return { ...c, ready: true };
  return { kind: "latest" };
});
ipcMain.handle("bimax:apply-update", (_e, kind) => {
  if (kind === "app" && appUpdate) { saveState(); autoUpdater.quitAndInstall(false, true); return; }
  loadedVersion = verOfFile(contentFile());
  win && win.loadURL(START);
});

async function backgroundCheck() {
  const c = await checkContent();
  if (c) notify(c);
  checkApp();
}

/* ---------------- start ---------------- */
app.whenReady().then(() => {
  protocol.handle("app", (req) => {
    const p = decodeURIComponent(new URL(req.url).pathname);
    if (p === "/" || p === "/index.html") return net.fetch(pathToFileURL(contentFile()).toString());
    const f = path.join(__dirname, "web", path.normalize(p).replace(/^([\\/])+/, ""));
    if (f.startsWith(path.join(__dirname, "web")) && fs.existsSync(f)) return net.fetch(pathToFileURL(f).toString());
    return new Response("Not found", { status: 404 });
  });

  // camera (swelling photos), clipboard and full screen are allowed; nothing else
  session.defaultSession.setPermissionRequestHandler((_wc, perm, cb) => cb(["media", "clipboard-sanitized-write", "fullscreen"].includes(perm)));

  // hidden menu that keeps the usual shortcuts working
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    { label: "App", submenu: [{ role: "reload" }, { role: "forceReload" }, { role: "toggleDevTools" }, { type: "separator" }, { role: "resetZoom" }, { role: "zoomIn" }, { role: "zoomIn", accelerator: "CommandOrControl+=", visible: false }, { role: "zoomOut" }, { type: "separator" }, { role: "togglefullscreen" }, { role: "quit" }] },
    { label: "Edit", submenu: [{ role: "undo" }, { role: "redo" }, { type: "separator" }, { role: "cut" }, { role: "copy" }, { role: "paste" }, { role: "selectAll" }] },
  ]));

  createWindow();
  setTimeout(backgroundCheck, 4000);
  setInterval(backgroundCheck, 30 * 60 * 1000);
  powerMonitor.on("resume", () => setTimeout(backgroundCheck, 5000));
});

app.on("second-instance", () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.on("window-all-closed", () => app.quit());
