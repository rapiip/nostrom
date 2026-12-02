import { useSyncExternalStore } from "react";
import { Moon, Sun } from "@phosphor-icons/react";
import { Button } from "./Button";

const STORAGE_KEY = "nostrom.theme";
const THEME_EVENT = "nostrom-theme-change";

function isDark() {
  return document.documentElement.dataset.theme === "dark";
}

function applyTheme(dark: boolean) {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  document.querySelector('meta[name="theme-color"]')?.setAttribute(
    "content",
    dark ? "#08090a" : "#f6f4ec",
  );
  window.dispatchEvent(new Event(THEME_EVENT));
}

function subscribe(onChange: () => void) {
  function syncFromStorage(event: StorageEvent) {
    if (event.key === STORAGE_KEY || event.key === null) {
      applyTheme(event.key === STORAGE_KEY && event.newValue === "dark");
    }
  }
  window.addEventListener(THEME_EVENT, onChange);
  window.addEventListener("storage", syncFromStorage);
  return () => {
    window.removeEventListener(THEME_EVENT, onChange);
    window.removeEventListener("storage", syncFromStorage);
  };
}

export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, isDark);

  function toggle() {
    applyTheme(!dark);
    try {
      localStorage.setItem(STORAGE_KEY, dark ? "light" : "dark");
    } catch {
      // Keep the current page usable even if the preference cannot be saved.
    }
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      className="theme-toggle"
      aria-label="Dark theme"
      aria-pressed={dark}
      title={dark ? "Switch to light theme" : "Switch to dark theme"}
      onClick={toggle}
    >
      {dark ? <Sun size={19} aria-hidden /> : <Moon size={19} aria-hidden />}
    </Button>
  );
}
