import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { ThemeSwitch } from "@/components/ThemeSwitch";
import { ThemeProvider } from "next-themes";
const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const rubik = localFont({
  variable: "--font-rubik",
  src: [
    {
      path: "./fonts/Rubik-VariableFont_wght.ttf",
      weight: "300 900",
      style: "normal",
    },
    {
      path: "./fonts/Rubik-Italic-VariableFont_wght.ttf",
      weight: "300 900",
      style: "italic",
    },
  ],
});

export const metadata: Metadata = {
  title: "Frontend Mentor | Frontend quiz app",
  description: "Frontend quiz app built with Next.js",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        rubik.variable,
        "font-sans",
        geist.variable,
      )}
    >
      <body
        className="min-h-full flex flex-col   text-[#313e51] dark:text-[#f4f6fa] 
"
      >
        <div
          className="flex flex-col gap-10 lg:px-40 lg:py-10  bg-[#f4f6fa] min-h-dvh px-5 py-10 dark:bg-[#313e51] bg-no-repeat bg-cover
bg-[url(/assets/images/pattern-background-mobile-light.svg)]
lg:bg-[url(/assets/images/pattern-background-tablet-light.svg)]
lg:bg-[url(/assets/images/pattern-background-desktop-light.svg)]
dark:bg-[url(/assets/images/pattern-background-mobile-dark.svg)]
dark:lg:bg-[url(/assets/images/pattern-background-tablet-dark.svg)]
dark:lg:bg-[url(/assets/images/pattern-background-desktop-dark.svg)] lg:px-100 "
        >
          <ThemeProvider attribute="class">{children}</ThemeProvider>
        </div>
      </body>
    </html>
  );
}
