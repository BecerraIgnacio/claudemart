import type { Metadata } from "next";
import { Space_Mono } from "next/font/google";
import { StackProvider } from "@/components/stack-provider";
import "./globals.css";

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Claudemart",
  description: "Discover and install agents, skills, plugins, and packs for Claude Code",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${spaceMono.variable} antialiased`}
      >
        <StackProvider>
          {children}
        </StackProvider>
      </body>
    </html>
  );
}
