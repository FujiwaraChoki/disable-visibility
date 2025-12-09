const STORAGE_KEY = '__forceVisible_settings__';

const DEFAULT_SETTINGS = {
  enabled: true,
  visibilityState: true,
  documentHidden: true,
  hasFocus: true,
  blockVisibilityChange: true,
  blockBlur: true,
  blockKeypress: false
};

function syncSettingsToPage(settings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    window.dispatchEvent(new CustomEvent('forceVisible:settingsUpdated', { detail: settings }));
  } catch (e) {
    // localStorage might be disabled
  }
}

// Initial sync
chrome.storage.sync.get('settings', (result) => {
  const settings = { ...DEFAULT_SETTINGS, ...result.settings };
  syncSettingsToPage(settings);
});

// Listen for settings updates from popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'settingsUpdated') {
    syncSettingsToPage(message.settings);
  }
});
