const DEFAULT_SETTINGS = {
  enabled: true,
  visibilityState: true,
  documentHidden: true,
  hasFocus: true,
  blockVisibilityChange: true,
  blockBlur: true,
  blockKeypress: false
};

const SETTING_IDS = ['enabled', 'visibilityState', 'documentHidden', 'hasFocus', 'blockVisibilityChange', 'blockBlur', 'blockKeypress'];

async function loadSettings() {
  const result = await chrome.storage.sync.get('settings');
  return { ...DEFAULT_SETTINGS, ...result.settings };
}

async function saveSettings(settings) {
  await chrome.storage.sync.set({ settings });
}

function updateUI(settings) {
  SETTING_IDS.forEach(id => {
    const checkbox = document.getElementById(id);
    if (checkbox) {
      checkbox.checked = settings[id];
    }
  });

  const optionsSection = document.getElementById('options');
  if (settings.enabled) {
    optionsSection.classList.remove('disabled');
  } else {
    optionsSection.classList.add('disabled');
  }
}

async function handleToggle(event) {
  const { id, checked } = event.target;
  const settings = await loadSettings();
  settings[id] = checked;
  await saveSettings(settings);
  updateUI(settings);

  // Notify all tabs to update their state
  const tabs = await chrome.tabs.query({});
  tabs.forEach(tab => {
    if (tab.id) {
      chrome.tabs.sendMessage(tab.id, { type: 'settingsUpdated', settings }).catch(() => {});
    }
  });
}

document.addEventListener('DOMContentLoaded', async () => {
  const settings = await loadSettings();
  updateUI(settings);

  SETTING_IDS.forEach(id => {
    const checkbox = document.getElementById(id);
    if (checkbox) {
      checkbox.addEventListener('change', handleToggle);
    }
  });
});
