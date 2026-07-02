import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";
import AnimatedBackground from "@/components/AnimatedBackground";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "TokenHub · AI Token 零售站",
  description:
    "一站式 AI Token 零售平台，聚合 GPT-4o、Claude、Gemini、Midjourney 等顶级模型额度，即买即用。",
  keywords: ["AI Token", "GPT-4o", "Claude", "Gemini", "Midjourney", "API 额度"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen font-sans">
        <CartProvider>
          <AnimatedBackground />
          <Navbar />
          <main className="relative">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
