import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SAI Tech | Certificados laborales",
  description: "Prototipo web para el sistema de gestion de certificados laborales.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="/design-system/colors_and_type.css" />
        <link rel="stylesheet" href="/design-system/components.css" />
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
