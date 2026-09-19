import "./globals.css";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";

export const metadata = {
  title: "FTM Elite Services | Property & Hospitality Management",
  description:
    "FTM Elite Services helps property owners maximize the value of their investments through property management, hospitality operations, and residential setup.",
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-cream text-ink antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <div className="bg-ink py-2">
          <p className="mx-auto max-w-7xl px-6 md:px-10 text-center text-[10px] tracking-widest text-cream/30">
            <Link href="/docs" className="hover:text-gold-light transition-colors">
              Documentation
            </Link>
          </p>
        </div>
        <ChatWidget />
      </body>
    </html>
  );
}
