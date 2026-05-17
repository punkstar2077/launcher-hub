window.addEventListener('DOMContentLoaded', () => {
    const replaceText = (selector, text) => {
      const element = document.getElementById(selector)
      if (element) element.innerText = text
    }
  
    for (const dependency of ['chrome', 'node', 'electron']) {
      replaceText(`${dependency}-version`, process.versions[dependency])
    }

    // register api methods
    const { contextBridge, ipcRenderer, ipcMain } = require('electron')
    contextBridge.exposeInMainWorld('launcherAPI', {
      play: (serverID) => ipcRenderer.invoke('play', serverID),
      minimize: () => ipcRenderer.invoke('minimize', ''),
      close: () => ipcRenderer.invoke('close', ''),
      openLink: (link) => ipcRenderer.invoke('open-link', link),
      initCheckGame: () => ipcRenderer.invoke('initCheckGame', ''),
      loginScreen: () => ipcRenderer.invoke('loginScreen', ''),
      loadPerfil: (name, type, serverID) => ipcRenderer.invoke('loadPerfil', name, type, serverID),
      supportScreen: (url) => ipcRenderer.invoke('supportScreen', url),
      screenResize: (max) => ipcRenderer.invoke('screenResize', max),
      onClickLogout: () => ipcRenderer.invoke('onClickLogout', ''),
      openDirectoryDialog: () => ipcRenderer.invoke('open-directory-dialog', ''),
      getVersionPath: () => ipcRenderer.invoke('get-version-path', ''),
      updateRegKeyVersion: (path) => ipcRenderer.invoke('update-reg-key-version', path),
    })
});