import type { Metadata } from "next";
import "./globals.css";
import { Header } from "../components/Header";

export const metadata: Metadata = {
  title: "Northpeak — winter outdoor gear",
  description: "Jackets, boots and packs for the cold months.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="container">{children}</main>
        <footer className="container footer">© Northpeak Outfitters · Free returns within 30 days</footer>
      </body>
    </html>
  );
}
