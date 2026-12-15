import Link from "next/link";

export default function NotFound() {
  return (
    <div className="h-dvh flex flex-col justify-center items-center py-50 gap-20 ">
      <p className="text-red-500 font-bold text-3xl md:text-5xl">
        Page not found
      </p>
      <Link
        className="block bg-white p-4 rounded-lg dark:bg-[#3b4d66] border-blue-600/40 border hover:border-purple-600 text-lg md:text-2xl"
        href="/"
      >
        Go Home
      </Link>
    </div>
  );
}
