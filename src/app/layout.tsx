import type { Metadata } from "next";
import { Inter, Merriweather, Fira_Code, Caveat } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const merriweather = Merriweather({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-merriweather" });
const firaCode = Fira_Code({ subsets: ["latin"], variable: "--font-fira-code" });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat" });

export const metadata: Metadata = {
  title: "Antigravity Notes",
  description: "Hierarchical Post-it memo tool",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${merriweather.variable} ${firaCode.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full h-screen overflow-hidden flex font-sans">
        {children}
      </body>
    </html>
  );
}
