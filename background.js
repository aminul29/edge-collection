// Configure the side panel to open when the extension's toolbar icon is clicked,
// and track extension updates to show the What's New dialog once per update.
chrome.runtime.onInstalled.addListener((details) => {
  chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true })
    .catch((error) => console.error("Error setting panel behavior on installed:", error));

  const currentVersion = chrome.runtime.getManifest().version;
  if (details.reason === "install") {
    chrome.storage.local.set({
      whats_new_seen_version: currentVersion,
      whats_new_pending_version: null
    }).catch((error) => console.error("Error saving install version:", error));
  } else if (details.reason === "update") {
    chrome.storage.local.get(["whats_new_seen_version"])
      .then((data) => {
        if (data.whats_new_seen_version !== currentVersion) {
          return chrome.storage.local.set({ whats_new_pending_version: currentVersion });
        }
      })
      .catch((error) => console.error("Error flagging extension update:", error));
  }
});

chrome.runtime.onStartup.addListener(() => {
  chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true })
    .catch((error) => console.error("Error setting panel behavior on startup:", error));
});
