import type { Metadata } from "next";
import { Inter, Calistoga } from "next/font/google";
import "./globals.css";
import { twMerge } from "tailwind-merge";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const calistoga = Calistoga({
  weight: '400', // Calistoga typically only comes in 400 weight
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-calistoga', // This creates a CSS variable for use in Tailwind
});

const siteUrl = "https://joshuaosunlakin.vercel.app";
const siteTitle = "Joshua Osunlakin · Fullstack Engineer";
const siteDescription =
  "Fullstack engineer with a frontend focus. Founder of GilRevv. Building with TypeScript, React, Next.js, AI and Web3.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Joshua Osunlakin",
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={twMerge(
          inter.variable,
          `bg-gray-900 ${calistoga.variable}  text-white antialiased font-sans`
        )}  
  
      >
        {children}
      </body>
    </html>
  );
}
