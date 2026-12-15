import { ThemeSwitch } from "@/components/ThemeSwitch";
import clsx from "clsx";
import Image from "next/image";
import { notFound } from "next/navigation";
import quizData from "@/app/data.json";
import Quiz from "@/components/Quiz";
import { subjectBg } from "@/lib/subjects";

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

  const subjectQuiz = quizData.quizzes.find((q) => q.title === subject);

  if (!subjectQuiz) {
    notFound();
  } else
    return (
      <div>
        <div className="flex justify-between items-center md:py-5">
          <div className="flex gap-5 items-center">
            <div className={clsx("rounded-lg", subjectBg[subject])}>
              <Image
                className="p-1 w-8 h-8 md:w-12 md:h-12"
                src={subjectQuiz.icon}
                alt="Light mode"
                width={60}
                height={60}
              />
            </div>

            <p className="font-bold text-xl md:text-3xl">{subject}</p>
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
        <Quiz quiz={subjectQuiz} />
      </div>
    );
}
