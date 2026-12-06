import type { Metadata } from "next";
import "./globals.css";
import ModernNav from "@/components/ModernNav";
import ModernFooter from "@/components/ModernFooter";
import PourScroll from "@/components/PourScroll";

export const metadata: Metadata = {
  title: "Daniel Tadesse — Full-stack engineer",
  description:
    "Full-stack engineer building multi-tenant SaaS, agent memory infrastructure, and end-to-end products. Architecture, backend, frontend, and product.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen text-ink antialiased">
        <PourScroll />
        <ModernNav />
        <main className="pt-16">{children}</main>
        <ModernFooter />
      </body>
    </html>
  );
}
