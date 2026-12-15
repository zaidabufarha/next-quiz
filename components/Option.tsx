"use client";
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
      img?: never;
      color?: never;
    }
  | {
      href: string;
      color?: string;
      img: string;
      letter?: never;
      onClick?: never;
    }
);

export default function Option(props: Props) {
  const inner = (
    <div className="flex gap-5 items-center">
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
        <div className="p-1 w-10 h-10 flex items-center justify-center rounded-lg bg-[#f4f6fa] ">
          <p className="text-lg font-bold  text-[#313e51]!">{props.letter}</p>
        </div>
      )}
      <p className="font-bold text-xl">{props.text}</p>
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
    <button
      type="button"
      onClick={props.onClick}
      className="w-full bg-white p-4 rounded-lg dark:bg-[#3b4d66] border-blue-600/40 border hover:border-purple-600"
    >
      {inner}
    </button>
  );
}
