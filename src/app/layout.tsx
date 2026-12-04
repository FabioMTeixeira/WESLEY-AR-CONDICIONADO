import type { Metadata } from "next";
import { Archivo, IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import "lenis/dist/lenis.css";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-google",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-mono-google",
  display: "swap",
});

const petricor = localFont({
  src: "../../public/fonts/Petricor.woff2",
  variable: "--font-handwriting",
  weight: "100 900",
  display: "swap",
});

const petricorCaligrafia = localFont({
  src: "../../public/fonts/PetricorCaligrafia.woff2",
  variable: "--font-caligrafia",
  weight: "100 600",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Wesley Ar Condicionado | Caraguatatuba e Litoral Norte — Instalação e Manutenção",
  description:
    "Qualidade, técnica e segurança em cada serviço. Instalação a partir de R$ 850, higienização a partir de R$ 250, infraestrutura, recarga de gás e desinstalação. Nota 5,0 com 151 avaliações no Google.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${archivo.variable} ${ibmPlexSans.variable} ${jetbrainsMono.variable} ${petricor.variable} ${petricorCaligrafia.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground antialiased">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
