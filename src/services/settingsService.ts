const SETTINGS_PREFIX = 'taskflow_settings_';

export const settingsService = {
  get: (key: string, defaultValue: boolean = true): boolean => {
    const val = localStorage.getItem(SETTINGS_PREFIX + key);
    return val === null ? defaultValue : val === 'true';
  },

  set: (key: string, value: boolean) => {
    localStorage.setItem(SETTINGS_PREFIX + key, String(value));
  },

  getString: (key: string, defaultValue: string = ''): string => {
    return localStorage.getItem(SETTINGS_PREFIX + key) || defaultValue;
  },

  setString: (key: string, value: string) => {
    localStorage.setItem(SETTINGS_PREFIX + key, value);
  },

  clearCache: () => {
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(SETTINGS_PREFIX)) keysToRemove.push(k);
    }
    keysToRemove.forEach((k) => localStorage.removeItem(k));
  },
};
