import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: {
    default: "Malak Ashraf | Applied Arts Portfolio",
    template: "%s | Malak Ashraf"
  },
  description:
    "Portfolio of Malak Ashraf, a final-year Applied Arts student focused on visual communication, branding, spatial experiences, and interior retail concepts.",
  openGraph: {
    title: "Malak Ashraf | Applied Arts Portfolio",
    description: "Visual communication, retail interiors, spatial models, and academic design projects.",
    images: ["/images/pool-terrace-axis.jpeg"]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <Header />
        {children}
      </body>
    </html>
  );
}
