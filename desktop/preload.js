// Small, explicit bridge between the page and the Windows app. Nothing else from Node is exposed.
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("bimaxDesktop", {
  version: ipcRenderer.sendSync("bimax:version"),
  // update = { kind: "content" | "app", version }
  onUpdate: (cb) => {
    const h = (_e, u) => cb(u);
    ipcRenderer.on("bimax:update-ready", h);
    return () => ipcRenderer.removeListener("bimax:update-ready", h);
  },
  checkUpdates: () => ipcRenderer.invoke("bimax:check-updates"),
  applyUpdate: (kind) => ipcRenderer.invoke("bimax:apply-update", kind),
  setTitleBar: (bg, fg) => ipcRenderer.send("bimax:title-bar", bg, fg),
});
