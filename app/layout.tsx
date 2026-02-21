import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-gules-eta-9jbd07t9q.vercel.app"),
  title: {
    default: "Bahodir Sadullayev",
    template: "%s | AI Systems Engineer",
  },
  description:
    "AI Systems Engineer building intelligent systems with backend architecture and scalable data infrastructure.",
  openGraph: {
    title: "Bahodir Sadullayev — AI Systems Engineer",
    description:
      "AI Systems Engineer building intelligent systems with backend architecture and scalable data infrastructure.",
    url: "https://portfolio-gules-eta-9jbd07t9q.vercel.app",
    siteName: "Bahodir Sadullayev",
    type: "website",
  },
  alternates: {
    canonical: "https://portfolio-gules-eta-9jbd07t9q.vercel.app",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}