import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CursorDot from "@/components/CursorDot";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mayashoukry.vercel.app"),
  title: {
    default: "Maya Shoukry, Graphic Designer",
    template: "%s | Maya Shoukry",
  },
  description:
    "Maya Shoukry is a graphic designer working across branding, posters, social media and merch. Loud, playful, hand-made-feeling design.",
  openGraph: {
    title: "Maya Shoukry, Graphic Designer",
    description:
      "Branding, posters, social media and merch. Loud, playful, hand-made-feeling design.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={bricolage.variable}>
      <body className="grain antialiased">
        <CursorDot />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
