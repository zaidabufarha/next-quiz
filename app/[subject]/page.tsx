import { ThemeSwitch } from "@/components/ThemeSwitch";
import Image from "next/image";
import { notFound } from "next/navigation";

const subjects = ["HTML", "CSS", "JavaScript", "Accessibility"];

export function generateStaticParams() {
  return subjects.map((s) => {
    return {
      subject: s,
    };
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ subject: string }>;
}) {
  const { subject } = await params;

  if (!subjects.includes(subject)) {
    notFound();
  } else
    return (
      <div>
        <div className="flex justify-between items-center md:py-5">
          <div className="flex gap-5 items-center">
            <div
              className="rounded-lg"
              style={{
                backgroundColor:
                  subject === "HTML"
                    ? "#fff1e9"
                    : subject === "CSS"
                      ? "#e0fdef"
                      : subject === "JavaScript"
                        ? "#ebf0ff"
                        : "#f6e7ff",
              }}
            >
              <Image
                className="p-1 w-8 h-8"
                src={
                  subject === "HTML"
                    ? "/assets/images/icon-html.svg"
                    : subject === "CSS"
                      ? "/assets/images/icon-css.svg"
                      : subject === "JavaScript"
                        ? "/assets/images/icon-js.svg"
                        : "/assets/images/icon-accessibility.svg"
                }
                alt="Light mode"
                width={60}
                height={60}
              />
            </div>

            <p className="font-bold text-xl mdLtext-3xl">{subject}</p>
          </div>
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
            <ThemeSwitch />
            <Image
              className="inline dark:hidden"
              src="/assets/images/icon-moon-dark.svg"
              alt="Light mode"
              width={25}
              height={25}
            />
            <Image
              className="hidden dark:inline"
              src="/assets/images/icon-moon-light.svg"
              alt="Light mode"
              width={25}
              height={25}
            />
          </div>
        </div>
        <Quiz subject={subject} />
      </div>
    );
}
