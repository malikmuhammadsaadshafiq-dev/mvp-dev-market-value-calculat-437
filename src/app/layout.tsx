import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dev Market Value Calculator",
  description: "Calculate your real market value and job security score based on current tech stack demand",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}