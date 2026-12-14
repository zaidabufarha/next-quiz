import Image from "next/image";
import { ThemeSwitch } from "../components/theme-switch";

export default function Home() {
  return (
    <div className="bg-[#313e51] h-dvh px-5 py-10 dark:bg-[#edf1f9]">
      <div className="flex justify-end">
        <div className="flex gap-2">
          <Image
            className="inline dark:hidden"
            src="/assets/images/icon-sun-light.svg"
            alt="Light mode"
            width={20}
            height={20}
          />
          <Image
            className="hidden dark:inline"
            src="/assets/images/icon-sun-dark.svg"
            alt="Light mode"
            width={20}
            height={20}
          />
          <ThemeSwitch />
          <Image
            className="inline dark:hidden"
            src="/assets/images/icon-moon-light.svg"
            alt="Light mode"
            width={20}
            height={20}
          />
          <Image
            className="hidden dark:inline"
            src="/assets/images/icon-moon-dark.svg"
            alt="Light mode"
            width={20}
            height={20}
          />
        </div>
      </div>
    </div>
  );
}
