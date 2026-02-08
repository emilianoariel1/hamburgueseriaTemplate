import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hamburgueseria",
  description: "Pedí las mejores hamburguesas online - Envíos sin cargo",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        {children}
      </body>
    </html>
  );
}
