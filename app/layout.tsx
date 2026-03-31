import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Callexio — Turn Missed Calls Into Jobs",
  description:
    "Callexio helps HVAC, plumbing, and electrical businesses recover lost revenue with missed-call text back, lead capture, quote follow-up, and review requests.",
  openGraph: {
    title: "Callexio — Turn Missed Calls Into Jobs",
    description:
      "Stop losing jobs to voicemail. Callexio's revenue recovery system runs in the background so you never miss another lead.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
