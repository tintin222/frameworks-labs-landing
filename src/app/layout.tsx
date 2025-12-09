import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Frameworks Labs - AI Agent Solutions for Business",
  description: "Frameworks Labs brings intelligent AI agents to your business operations, automating workflows for HR, Finance, Marketing, Sales, and Procurement departments.",
  keywords: ["AI agents", "business automation", "AI solutions", "digital agency", "workflow automation", "HR automation", "sales automation"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
