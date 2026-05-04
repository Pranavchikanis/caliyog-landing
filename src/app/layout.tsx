import type { Metadata, Viewport } from "next";
import { Oswald, Montserrat } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  title: "Caliyog Fitness Club",
  description: "Join Caliyog Fitness Club in Sangli. Outdoor fitness, calisthenics, and HYROX community.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${oswald.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="w-full min-h-screen bg-zinc-950 text-white font-montserrat overflow-x-hidden relative pb-24">
        <main className="max-w-md mx-auto w-full flex flex-col">
          {children}
        </main>
      </body>
    </html>
  );
}
