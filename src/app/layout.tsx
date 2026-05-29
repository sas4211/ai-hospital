import type { Metadata } from "next";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  title: "Doctor AI Clinic | Premium Global Care",
  description: "Smart Clinic Management & AI-Powered Appointment Booking on WhatsApp",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body>
          {children}
          <FloatingWhatsApp />
        </body>
      </html>
    </ClerkProvider>
  );
}
