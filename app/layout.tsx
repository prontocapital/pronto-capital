import type { Metadata } from "next";
import { ScrollRevealManager } from "@/components/scroll-reveal-manager";
import { WhatsAppChatButton } from "@/components/whatsapp-chat-button";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"]
});

export const metadata: Metadata = {
  title: "Pronto Capital",
  description:
    "Pronto Capital offers structured logbook-secured personal and business loans with transparent indicative pricing, rapid turnaround, and a client-facing eligibility calculator."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={poppins.className}>
        <ScrollRevealManager />
        {children}
        <WhatsAppChatButton />
      </body>
    </html>
  );
}
