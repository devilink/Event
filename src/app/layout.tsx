import type { Metadata } from "next";
import { Cormorant_Garamond, Lato } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const lato = Lato({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Reverie | Premium Vintage Event Design",
  description:
    "Curating Timeless Experiences. Reverie designs extraordinary gatherings, blending classical sophistication with flawless modern execution.",
  keywords: ["event design", "vintage events", "luxury events", "weddings", "corporate events"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${lato.variable}`} suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <div id="webgl-container"></div>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
