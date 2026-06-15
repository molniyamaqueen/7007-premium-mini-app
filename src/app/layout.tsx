import type { Metadata } from "next";
import "./globals.css"; // ТА САМАЯ СТРОЧКА, КОТОРАЯ ВКЛЮЧАЕТ TAILWIND

export const metadata: Metadata = {
  title: "Grand Giveaway",
  description: "Cryptomannn Giveaway",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className="bg-[#08090A] text-white antialiased">
        {children}
      </body>
    </html>
  );
}