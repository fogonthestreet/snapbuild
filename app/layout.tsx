import type { Metadata } from "next";
import { copy } from "@/content/strings";
import "./globals.css";
import "./source.css";

export const metadata: Metadata = {
  title: copy.Site.title,
  description: copy.Site.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}


