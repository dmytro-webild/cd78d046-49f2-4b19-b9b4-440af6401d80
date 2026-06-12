import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Open_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Angelo | Frontend Developer & Visual Creator Portfolio',
  description: 'Scopri il portfolio di Angelo, un multipotenziario che fonde sviluppo web (React, WordPress) e creazione visiva (Premiere Pro, Photoshop) per esperienze digitali uniche.',
  keywords: ["Frontend Developer, Visual Creator, Angelo portfolio, Webflow, React, WordPress, Premiere Pro, DaVinci Resolve, Photoshop, Lightroom, sviluppo web, videoproduzione, photo editing, freelance tech, portfolio creativo"],
  openGraph: {
    "title": "Angelo | Frontend Developer & Visual Creator Portfolio",
    "description": "Scopri il portfolio di Angelo, un multipotenziario che fonde sviluppo web (React, WordPress) e creazione visiva (Premiere Pro, Photoshop) per esperienze digitali uniche.",
    "url": "https://yourportfolio.com",
    "siteName": "Angelo's Portfolio",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/photo-processing-software-interface-computer-screens-creative-agency-studio_482257-82219.jpg",
        "alt": "Angelo's Digital Creations"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Angelo | Frontend Developer & Visual Creator Portfolio",
    "description": "Scopri il portfolio di Angelo, un multipotenziario che fonde sviluppo web (React, WordPress) e creazione visiva (Premiere Pro, Photoshop) per esperienze digitali uniche.",
    "images": [
      "http://img.b2bpic.net/free-photo/photo-processing-software-interface-computer-screens-creative-agency-studio_482257-82219.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});
const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${inter.variable} ${openSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
