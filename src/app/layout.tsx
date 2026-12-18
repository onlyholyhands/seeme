import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono, Nunito } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Eze Joel — Mobile Software Engineer",
  description:
    "Portfolio of Eze Joel (Francisco Pacheco), Mobile Software Engineer specializing in Kotlin, Jetpack Compose, and Clean Architecture.",
  icons: {
    icon: "/img/logo/Logo_with_letters_EOJ_fb15ab21.png",
    shortcut: "/img/logo/Logo_with_letters_EOJ_fb15ab21.png",
    apple: "/img/logo/Logo_with_letters_EOJ_fb15ab21.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${nunito.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-canvas text-ink">{children}</body>
    </html>
  );
}
