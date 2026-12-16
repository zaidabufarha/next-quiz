"use client";
import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";

//to ensure that options always have letters and onclick, and links always have images
type Props = {
  text: string;
} & (
  | {
      onClick: () => void;
      href?: never;
      letter: string;
      selected: boolean;
      right: boolean;
      wrong: boolean;
      img?: never;
      color?: never;
    }
  | {
      href: string;
      color?: string;
      img: string;
      letter?: never;
      onClick?: never;
      selected?: never;
      right?: never;
      wrong?: never;
    }
);

export default function Option(props: Props) {
  const inner = (
    <div className="flex gap-5 items-center justify-between ">
      <div className="flex items-center gap-5">
        {props.img ? (
          <div className="rounded-lg " style={{ backgroundColor: props.color }}>
            <Image
              className="p-1"
              src={props.img}
              alt="Light mode"
              width={40}
              height={40}
            />
          </div>
        ) : (
          <div
            className={clsx(
              "p-1 w-10 h-10 flex items-center justify-center rounded-lg",
              props.right
                ? "bg-green-600"
                : props.wrong
                  ? "bg-red-600"
                  : props.selected
                    ? "bg-[#9810fa]"
                    : "bg-[#f4f6fa]",
            )}
          >
            <p
              className={clsx(
                "text-lg font-bold  ",
                props.selected ? "text-[#ffffff]" : "text-[#313e51]",
              )}
            >
              {props.letter}
            </p>
          </div>
        )}
        <p className="font-bold text-md">{props.text}</p>
      </div>
      <Image
        alt={props.right ? "Correct" : "Incorrect"}
        src={
          props.right
            ? "./assets/images/icon-correct.svg"
            : "./assets/images/icon-incorrect.svg"
        }
        width={40}
        height={40}
        hidden={!props.right && !props.wrong}
      />
    </div>
  );
  return props.href ? (
    <Link
      href={props.href}
      className="block bg-white p-4 rounded-lg dark:bg-[#3b4d66] border-blue-600/40 border hover:border-purple-600  "
    >
      {inner}
    </Link>
  ) : (
    <div
      className={clsx(
        "rounded-lg transition-all border ",
        props.right
          ? "border-green-600"
          : props.wrong
            ? "border-red-600"
            : props.selected
              ? "border-[#9810fa]"
              : "border-transparent",
      )}
    >
      <button
        type="button"
        onClick={props.onClick}
        className="w-full flex-1 bg-white p-4 rounded-lg dark:bg-[#3b4d66] border-blue-600/10 border hover:border-purple-600 "
      >
        {inner}
      </button>
    </div>
  );
}
