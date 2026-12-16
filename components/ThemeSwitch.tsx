"use client";

import { useEffect, useState } from "react";
import { Switch } from "./ui/switch";
import { useTheme } from "next-themes";
import Image from "next/image";

export function ThemeSwitch() {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  //effects run after rendering, so I can make sure there is a theme to resolve by then. claude trick
  useEffect(() => setMounted(true), []);

  return (
    <div className="flex gap-2">
      <Image
        className="inline dark:hidden"
        src="/assets/images/icon-sun-dark.svg"
        alt="Light mode"
        width={25}
        height={25}
      />
      <Image
        className="hidden dark:inline"
        src="/assets/images/icon-sun-light.svg"
        alt="Light mode"
        width={25}
        height={25}
      />
      <Switch
        className="h-6! w-11! border-none p-0.5 bg-[#a729f5]!"
        checked={mounted && resolvedTheme === "dark"}
        onCheckedChange={(on) => setTheme(on ? "dark" : "light")}
      />
      <Image
        className="inline dark:hidden"
        src="/assets/images/icon-moon-dark.svg"
        alt="Dark mode"
        width={25}
        height={25}
      />
      <Image
        className="hidden dark:inline"
        src="/assets/images/icon-moon-light.svg"
        alt="Dark mode"
        width={25}
        height={25}
      />
    </div>
  );
}
