(function() {
  const STORAGE_KEY = '__forceVisible_settings__';
  const KEY_EVENTS = ['keydown', 'keyup', 'keypress'];

  const DEFAULT_SETTINGS = {
    enabled: true,
    visibilityState: true,
    documentHidden: true,
    hasFocus: true,
    blockVisibilityChange: true,
    blockBlur: true,
    blockKeypress: false
  };

  function getSettings() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return { ...DEFAULT_SETTINGS, ...JSON.parse(stored) };
      }
    } catch (e) {}
    return DEFAULT_SETTINGS;
  }

  let settings = getSettings();

  // Store original implementations
  const originalDocAddEventListener = document.addEventListener.bind(document);
  const originalWinAddEventListener = window.addEventListener.bind(window);

  function applyOverrides() {
    if (!settings.enabled) {
      return;
    }

    // Override visibilityState
    if (settings.visibilityState) {
      Object.defineProperty(document, 'visibilityState', {
        value: 'visible',
        writable: false,
        configurable: true
      });
    }

    // Override hidden
    if (settings.documentHidden) {
      Object.defineProperty(document, 'hidden', {
        value: false,
        writable: false,
        configurable: true
      });
    }

    // Override hasFocus
    if (settings.hasFocus) {
      document.hasFocus = () => true;
    }

    // Override document.addEventListener (checks settings dynamically)
    document.addEventListener = function(type, ...args) {
      if (settings.enabled) {
        if (settings.blockVisibilityChange && type === 'visibilitychange') return;
        if (settings.blockKeypress && KEY_EVENTS.includes(type)) return;
      }
      return originalDocAddEventListener(type, ...args);
    };

    // Override window.addEventListener (checks settings dynamically)
    window.addEventListener = function(type, ...args) {
      if (settings.enabled) {
        if (settings.blockBlur && type === 'blur') return;
        if (settings.blockKeypress && KEY_EVENTS.includes(type)) return;
      }
      return originalWinAddEventListener(type, ...args);
    };
  }

  // Apply initial overrides
  applyOverrides();

  // Listen for settings updates (from content script via custom event)
  originalWinAddEventListener('forceVisible:settingsUpdated', (event) => {
    settings = { ...DEFAULT_SETTINGS, ...event.detail };
  });
})();
