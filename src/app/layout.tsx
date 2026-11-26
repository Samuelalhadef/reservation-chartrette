import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import HelpChat from "@/components/HelpChat";
import Footer from "@/components/Footer";
import SessionProvider from "@/components/SessionProvider";
import ChristmasTheme from "@/components/ChristmasTheme";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Réservation Chartrettes - Système de réservation de salles",
  description:
    "Application de gestion et réservation des salles pour les associations de Chartrettes",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={inter.variable}>
      {/* suppressHydrationWarning : certaines extensions (ColorZilla, Grammarly…)
          ajoutent des attributs au <body> avant le chargement de React. */}
      <body className="antialiased" suppressHydrationWarning>
        <SessionProvider>
          <div className="flex min-h-screen flex-col">
            <div className="flex-1">{children}</div>
            <Footer />
          </div>
          <HelpChat />
          <ChristmasTheme />
        </SessionProvider>
      </body>
    </html>
  );
}
