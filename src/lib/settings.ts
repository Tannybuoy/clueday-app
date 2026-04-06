export interface GameSettings {
  hardMode: boolean;
  darkTheme: boolean;
  highContrast: boolean;
  onscreenOnly: boolean;
}

const STORAGE_KEY = "clueday-settings";

const defaults: GameSettings = {
  hardMode: false,
  darkTheme: false,
  highContrast: false,
  onscreenOnly: false,
};

export function loadSettings(): GameSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...defaults, ...JSON.parse(raw) };
  } catch {}
  return { ...defaults };
}

export function saveSettings(settings: GameSettings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}
