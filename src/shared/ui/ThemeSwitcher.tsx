"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

const trackClasses =
  "w-12 h-6 rounded-full relative focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-500 bg-gray-300 dark:bg-gray-600";

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isLight = mounted && theme === "light";
  const toggle = () => setTheme(isLight ? "dark" : "light");

  return (
    <div className="flex p-0.5 rounded-full bg-gray-500 dark:bg-gray-200 opacity-50 hover:opacity-100 transition-opacity duration-300 ease-out">
        <button
          type="button"
          onClick={toggle}
          className={trackClasses}
          aria-pressed={!isLight}
          aria-label={isLight ? "Переключить на тёмную тему" : "Переключить на светлую тему"}
        >
          <span
            className={`absolute bottom-0 top-0 m-auto h-5 w-5 rounded-full bg-white shadow transition-[left] duration-200 ease-out ${
              isLight ? "left-0.5" : "left-[calc(100%-22px)]"
            }`}
          />
        </button>
    </div>
  );
}
