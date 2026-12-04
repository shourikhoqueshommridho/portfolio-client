import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "DevShourik — Shourik Shommridho | Full Stack Web Developer",
  description:
    "DevShourik is Shourik Shommridho, a Full Stack Web Developer building modern, scalable and user-friendly web applications.",
  applicationName: "DevShourik",
  keywords: [
    "DevShourik",
    "Shourik Shommridho",
    "Full Stack Developer",
    "React",
    "Next.js",
    "Portfolio",
  ],
  openGraph: {
    title: "DevShourik — Full Stack Web Developer",
    description:
      "Modern, scalable and user-friendly web applications by Shourik Shommridho.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
