import Image from "next/image";
import { ThemeSwitch } from "../components/ThemeSwitch";
import Option from "@/components/Option";

export default function Home() {
  return (
    <div>
      <div className="flex justify-end">
        <ThemeSwitch />
      </div>
      <div className="flex flex-col p-1 md:flex-row md:justify-center  md:gap-10 lg:gap-30 md:mt-30 ">
        <div>
          <p className="text-4xl lg:text-6xl">Welcome to the</p>
          <p className="text-4xl font-bold lg:text-6xl">Frontend Quizz!</p>
          <br />
          <p className="italic text-sm md:text-lg text-[#626c7f] dark:text-[#abc1e1] mb-8">
            Pick a subject to get started.
          </p>
        </div>
        <div className="flex flex-col gap-6 lg:flex-1">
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
