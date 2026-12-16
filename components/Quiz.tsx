"use client";

import { useState } from "react";
import Option from "./Option";
import clsx from "clsx";
import { subjectBg } from "@/lib/subjects";
import Image from "next/image";
import { redirect } from "next/navigation";

type Question = {
  question: string;
  options: string[];
  answer: string;
};

type QuizData = {
  title: string;
  icon: string;
  questions: Question[];
};

export default function Quiz({ quiz }: { quiz: QuizData }) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(-1);
  const [err, setErr] = useState(false);
  const [right, setRight] = useState(-1);
  const [wrong, setWrong] = useState(-1);

  const [correct, setCorrect] = useState(Array(10).fill(false));
  if (current === 10) {
    return (
      <div className="flex flex-col gap-5 mt-10 md:flex-row md:justify-center md:gap-20 md:items-center md:mt-30">
        <div className="flex flex-col gap-5">
          <p className="text-4xl md:text-6xl">Quizz Completed!</p>
          <p className="text-4xl font-bold md:text-6xl">You scored...</p>
        </div>
        <div className="flex flex-col gap-5 m-2">
          <div className="flex flex-col bg-white p-10 rounded-md gap-5 dark:bg-[#3b4d66] items-center lg:px-30 md:w-90">
            <div className="flex items-center gap-3">
              <div className={clsx(" rounded-lg p-1", subjectBg[quiz.title])}>
                <Image
                  alt={quiz.title}
                  src={quiz.icon}
                  width={30}
                  height={30}
                  className="md:w-15 md:h-15"
                />
              </div>
              <p className="font-bold text-xl md:text-3xl">{quiz.title}</p>
            </div>
            <p className="font-bold text-5xl md:text-7xl">
              {correct.filter((c) => c).length}
            </p>
            <p className="md:text-2xl">Out of {quiz.questions.length}</p>
          </div>
          <button
            type="button"
            className="w-full h-18 bg-purple-600 rounded-lg font-bold text-xl text-[#f4f6fa]"
            onClick={() => {
              redirect("/");
            }}
          >
            Play Again
          </button>
        </div>
      </div>
    );
  } else {
    return (
      <div className="flex flex-col items-center mt-10 gap-10   md:flex-row lg:mt-30">
        <div className="flex flex-col gap-5 lg:gap-10 md:w-150 lg:w-300">
          <p className="italic text-[#626c7f] dark:text-[#abc1e1] text-md md:text-xl lg:text-2xl ">
            Question {current + 1} of {quiz.questions.length}
          </p>
          <p className="font-bold text-xl md:text-3xl lg:text-6xl">
            {quiz.questions[current].question}
          </p>
          <div className="sm:w-90 lg:w-90 md:w-80  h-2 bg-white dark:bg-[#3b4d66] rounded-lg">
            <div
              style={{ width: `${(current + 1) * 10}%` }}
              className="bg-purple-600 h-2 rounded-lg transition-all"
            ></div>
          </div>
        </div>
        <div className="flex flex-col gap-3 w-full">
          {quiz.questions[current].options.map((o, index) => (
            <Option
              right={index === right}
              wrong={index === wrong}
              selected={index === selected}
              key={index}
              text={o}
              letter={String.fromCharCode(65 + index)}
              onClick={() => {
                if (wrong === -1 && right === -1) setSelected(index);
              }}
            />
          ))}
          <button
            type="button"
            className="w-full h-18 bg-purple-600 rounded-lg font-bold text-xl text-[#f4f6fa]"
            onClick={() => {
              if (selected === -1) {
                setErr(true);
              } else if (wrong != -1 || right != -1) {
                setCurrent(current + 1);
                setRight(-1);
                setWrong(-1);
                setSelected(-1);
                setErr(false);
              } else {
                const isCorrect =
                  quiz.questions[current].options[selected] ===
                  quiz.questions[current].answer;
                setCorrect(correct.with(current, isCorrect));
                if (isCorrect) {
                  setRight(selected);
                } else {
                  setWrong(selected);
                }
              }
            }}
          >
            {wrong === -1 && right === -1 ? "Submit Answer" : "Next Question"}
          </button>
          <p
            className={clsx(
              "self-center",
              err && selected == -1 ? "text-red-400" : "text-transparent",
            )}
          >
            Select an option to proceed
          </p>
        </div>
      </div>
    );
  }
}
