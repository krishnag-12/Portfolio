import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://krishnag-12.github.io/Portfolio"),
  title: {
    default: "Krishna Gupta — Hardware Engineer",
    template: "%s | Krishna Gupta",
  },
  description:
    "Hardware engineer specializing in RTL design, embedded systems, FPGA development, and RISC-V processor architecture. Published patent holder in disaster-alert systems.",
  keywords: [
    "hardware engineer",
    "RTL design",
    "embedded systems",
    "FPGA",
    "Verilog",
    "SystemVerilog",
    "RISC-V",
    "PCB design",
    "digital design",
    "VLSI",
    "Krishna Gupta",
  ],
  authors: [{ name: "Krishna Gupta" }],
  creator: "Krishna Gupta",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://krishnag-12.github.io/Portfolio",
    title: "Krishna Gupta — Hardware Engineer",
    description:
      "Hardware engineer specializing in RTL design, embedded systems, FPGA development, and RISC-V processor architecture.",
    siteName: "Krishna Gupta Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Krishna Gupta — Hardware Engineer",
    description:
      "Hardware engineer specializing in RTL design, embedded systems, FPGA development, and RISC-V processor architecture.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Krishna Gupta",
              url: "https://krishnag-12.github.io/Portfolio",
              email: "gkrishna7976@gmail.com",
              jobTitle: "Hardware Engineer",
              alumniOf: {
                "@type": "CollegeOrUniversity",
                name: "BMS College of Engineering",
              },
              knowsAbout: [
                "RTL Design",
                "Embedded Systems",
                "FPGA Development",
                "RISC-V",
                "Verilog",
                "SystemVerilog",
                "PCB Design",
                "VLSI",
              ],
              sameAs: [
                "https://github.com/krishnag-12",
                "https://www.linkedin.com/in/krishnagupta125/",
                "https://www.instagram.com/krishna.gupta_88/",
              ],
            }),
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
        style={{
          fontFamily: "var(--font-inter), var(--font-sans)",
        }}
      >
        {children}
      </body>
    </html>
  );
}
