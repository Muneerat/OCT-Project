import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Offa Tech Community",
  description:
    "We are on a mission to bridge the digital divide by nurturing talent, hosting tech events, and building a supportive community right here in Offa. ",
  keywords: [
    "Offa",
    "Tech",
    "Community",
    "Kwara",
    "Ilorin",
    "offa technology community",
    "Tech",
    "innovation Tech ",
    "innovation ",
    "Tech in Ilorin",
    "offa tech community",
    "offa tech community Ilorin",
    "offa tech community in Kwara",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
