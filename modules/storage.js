/**
 * storage.js
 * Handles all reads/writes to localStorage with JSON parsing safety.
 */

const KEYS = {
  TASKS: 'tasks',
  THEME: 'theme',
  FILTER: 'filter'
};

/**
 * Saves tasks list to localStorage.
 * @param {Array} tasks - Array of task objects.
 */
export const saveTasks = (tasks) => {
  try {
    localStorage.setItem(KEYS.TASKS, JSON.stringify(tasks));
  } catch (error) {
    console.error('Failed to save tasks to localStorage:', error);
  }
};

/**
 * Loads tasks list from localStorage.
 * @returns {Array} Array of task objects, defaults to empty array on failure or if none exist.
 */
export const loadTasks = () => {
  try {
    const data = localStorage.getItem(KEYS.TASKS);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to parse tasks from localStorage, resetting:', error);
    return [];
  }
};

/**
 * Saves theme preference.
 * @param {string} theme - 'light' | 'dark'
 */
export const saveTheme = (theme) => {
  try {
    localStorage.setItem(KEYS.THEME, theme);
  } catch (error) {
    console.error('Failed to save theme to localStorage:', error);
  }
};

/**
 * Loads theme preference.
 * @returns {string|null} The stored theme or null if not set.
 */
export const loadTheme = () => {
  try {
    return localStorage.getItem(KEYS.THEME);
  } catch (error) {
    console.error('Failed to load theme from localStorage:', error);
    return null;
  }
};

/**
 * Saves active filter preference.
 * @param {string} filter - 'all' | 'active' | 'completed'
 */
export const saveFilter = (filter) => {
  try {
    localStorage.setItem(KEYS.FILTER, filter);
  } catch (error) {
    console.error('Failed to save filter to localStorage:', error);
  }
};

/**
 * Loads active filter preference.
 * @returns {string} The stored filter, defaults to 'all'.
 */
export const loadFilter = () => {
  try {
    return localStorage.getItem(KEYS.FILTER) || 'all';
  } catch (error) {
    console.error('Failed to load filter from localStorage, defaulting to "all":', error);
    return 'all';
  }
};
