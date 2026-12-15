import Image from "next/image";
import { ThemeSwitch } from "../components/ThemeSwitch";
import Option from "@/components/Option";

export default function Home() {
  return (
    <div>
      <div className="flex justify-end">
        <div className="flex gap-2">
          <Image
            className="inline dark:hidden"
            src="/assets/images/icon-sun-dark.svg"
            alt="Light mode"
            width={20}
            height={20}
          />
          <Image
            className="hidden dark:inline"
            src="/assets/images/icon-sun-light.svg"
            alt="Light mode"
            width={20}
            height={20}
          />
          <ThemeSwitch />
          <Image
            className="inline dark:hidden"
            src="/assets/images/icon-moon-dark.svg"
            alt="Light mode"
            width={20}
            height={20}
          />
          <Image
            className="hidden dark:inline"
            src="/assets/images/icon-moon-light.svg"
            alt="Light mode"
            width={20}
            height={20}
          />
        </div>
      </div>
      <div className="flex flex-col p-1 md:flex-row md:gap-30 md:mt-30 ">
        <div>
          <p className="text-4xl md:text-6xl">Welcome to the</p>
          <p className="text-4xl font-bold md:text-6xl">Frontend Quizz!</p>
          <br />
          <p className="italic text-sm md:text-lg text-[#626c7f] dark:text-[#abc1e1] mb-8">
            Pick a subject to get started.
          </p>
        </div>
        <div className="flex flex-col gap-6 md:flex-1">
          <Option
            color={"#fff1e9"}
            img={"/assets/images/icon-html.svg"}
            text={"HTML"}
            href="HTML"
          />
          <Option
            color={"#e0fdef"}
            img={"/assets/images/icon-css.svg"}
            text={"CSS"}
            href="CSS"
          />
          <Option
            color={"#ebf0ff"}
            img={"/assets/images/icon-js.svg"}
            text={"JavaScript"}
            href="JavaScript"
          />
          <Option
            color={"#f6e7ff"}
            img={"/assets/images/icon-accessibility.svg"}
            text={"Accessibility"}
            href="Accessibility"
          />
        </div>
      </div>
    </div>
  );
}
