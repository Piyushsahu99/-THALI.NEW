import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AITD.Events - AI-Powered Community Platform",
  description: "Smart hub for students providing real-time updates on hackathons, tech events, scholarships, and innovation challenges",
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
