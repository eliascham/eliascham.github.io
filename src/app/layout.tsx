import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Elias Chamariq",
  description:
    "Engineer & builder. Production AI systems, enterprise deployments, and human-in-the-loop workflows.",
  openGraph: {
    title: "Elias Chamariq",
    description:
      "Engineer & builder. Production AI systems, enterprise deployments, and human-in-the-loop workflows.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Inter:wght@300;400;500&family=JetBrains+Mono:wght@400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
