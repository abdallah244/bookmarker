import type { Bookmark } from "../data/bookmarks";

const STORAGE_KEY = "dark-bookmarkr-bookmarks";

export const loadBookmarks = (): Bookmark[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Error loading bookmarks from localStorage:", error);
    return [];
  }
};

export const saveBookmarks = (bookmarks: Bookmark[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
  } catch (error) {
    console.error("Error saving bookmarks to localStorage:", error);
  }
};
