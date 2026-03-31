import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Five Star Transport Co. | Gold Coast Removals & Deliveries",
  description:
    "Gold Coast's most trusted transport & removals company. Home deliveries, residential & commercial removals, furniture assembly. 100% recommended with 34 five-star reviews. Call 0433 936 860.",
  keywords:
    "Gold Coast removals, Gold Coast removalists, furniture delivery Gold Coast, moving company Gold Coast, transport Gold Coast",
  openGraph: {
    title: "Five Star Transport Co. | Gold Coast Removals & Deliveries",
    description:
      "Gold Coast's most trusted transport & removals. 100% recommended, 34 five-star reviews.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-white text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
