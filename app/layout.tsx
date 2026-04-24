import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Safepal",
  description: "Modern financial software platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col antialiased font-sans">
        {children}
      </body>
    </html>
  );
}