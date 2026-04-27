import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Certificate Verification",
  description: "Static certificate verification portal",
  icons: {
    icon: [
      { url: "/givemycert/icon.png", type: "image/png", sizes: "32x32" },
      { url: "/givemycert/favicon.ico" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
