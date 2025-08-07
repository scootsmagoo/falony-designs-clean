import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Falony Designs - Modern Web Design Solutions",
  description: "Professional web design and development services. Creating beautiful, accessible, and responsive websites that drive results.",
  keywords: "web design, web development, responsive design, accessibility, modern websites",
  authors: [{ name: "Falony Designs" }],
  robots: "index, follow",
  icons: {
    icon: '/favicon.svg',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
