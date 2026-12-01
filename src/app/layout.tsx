import type { Metadata } from "next";
import { Patrick_Hand, Plus_Jakarta_Sans } from "next/font/google";
import { AuthProvider } from "@/components/auth/AuthProvider";
import { GameFeedbackProvider } from "@/hooks/useGameFeedback";
import { AppStoreProvider } from "@/store/appStore";
import { ConditionalBarraSuperior } from "@/components/meta/ConditionalBarraSuperior";
import "./globals.css";

const patrickHand = Patrick_Hand({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-doodle",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

const appName =
  process.env.NEXT_PUBLIC_APP_NAME?.trim() || "PUMA-META STEM · Kidcore Sketch Doodle";

export const metadata: Metadata = {
  title: appName,
  description: "Plataforma educativa Sketch Doodle Art + Minimalism Kidcore",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${patrickHand.variable} ${plusJakarta.variable}`}>
      <body className="min-h-screen bg-[#FEFEFA] font-sans text-[#123850] antialiased">
        <AppStoreProvider>
          <AuthProvider>
            <GameFeedbackProvider>
              <ConditionalBarraSuperior />
              {children}
            </GameFeedbackProvider>
          </AuthProvider>
        </AppStoreProvider>
      </body>
    </html>
  );
}
