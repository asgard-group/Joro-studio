import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./rf.css";
import { buildMetadata } from "@/lib/metadata";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CTA from "@/components/sections/CTA";
import Loader from "@/components/layout/Loader";
import ConsentProvider from "@/components/providers/ConsentProvider";
import ContactPanelProvider from "@/components/providers/ContactPanelProvider";
import GoogleAnalytics from "@/components/providers/GoogleAnalytics";
import CookieBanner from "@/components/ui/CookieBanner";
import SmoothScroll from "@/components/providers/SmoothScroll";

const generalSans = localFont({
  src: [
    {
      path: "../public/fonts/GeneralSans-Variable.ttf",
      style: "normal",
    },
    {
      path: "../public/fonts/GeneralSans-VariableItalic.ttf",
      style: "italic",
    },
  ],
  variable: "--font-general-sans",
  display: "swap",
});

export const metadata: Metadata = buildMetadata();

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={generalSans.variable} suppressHydrationWarning>
      <head>
        {/* `js` sur <html> : active les états de départ des animations (sans JS, tout reste visible). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {/* Langue choisie (bouton Fr / En, mémorisée dans le navigateur) posée avant l'affichage : pas de clignotement. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "try{if(localStorage.getItem('joro-lang')==='en'){var h=document.documentElement;h.dataset.lang='en';h.lang='en'}}catch(e){}",
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <ConsentProvider>
          <GoogleAnalytics />
          <ContactPanelProvider>
            <SmoothScroll>
              <Loader />
              <Header />
              {/* Footer reveal : le contenu (au-dessus, fond opaque) remonte et découvre le footer figé en bas (cf. .ft). */}
              <main className="site-main flex-1">
                {children}
                {/* Bandeau de fin (menus sur photo), présent sur toutes les pages, juste avant le footer. */}
                <div id="contact">
                  <CTA />
                </div>
              </main>
              <Footer />
              <CookieBanner />
            </SmoothScroll>
          </ContactPanelProvider>
        </ConsentProvider>
      </body>
    </html>
  );
}
