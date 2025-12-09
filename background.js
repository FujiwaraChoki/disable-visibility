const DEFAULT_SETTINGS = {
  enabled: true,
  visibilityState: true,
  documentHidden: true,
  hasFocus: true,
  blockVisibilityChange: true,
  blockBlur: true
};

chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.sync.get('settings', (result) => {
    if (!result.settings) {
      chrome.storage.sync.set({ settings: DEFAULT_SETTINGS });
    }
  });
});
