import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const rubik = localFont({
  variable: "--font-rubik",
  src: [
    { path: "./fonts/Rubik-VariableFont_wght.ttf", weight: "300 900", style: "normal" },
    { path: "./fonts/Rubik-Italic-VariableFont_wght.ttf", weight: "300 900", style: "italic" },
  ],
});

export const metadata: Metadata = {
  title: "Frontend Mentor | Frontend quiz app",
  description: "Frontend quiz app built with Next.js",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn("h-full", "antialiased", rubik.variable, "font-sans", geist.variable)}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
