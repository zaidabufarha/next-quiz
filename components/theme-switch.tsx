"use client";

import { Switch } from "./ui/switch";

// shortcut: theme resets on reload; persist in localStorage if needed
export function ThemeSwitch() {
  return (
    <Switch
      className="h-6! w-11! border-none p-0.5 bg-[#a729f5]!"
      onCheckedChange={(on) => document.documentElement.classList.toggle("dark", on)}
    />
  );
}
