// src/app/layout.js

import { Orbitron, Poppins } from "next/font/google";
import "../admin.css";
import Script from "next/script";
import AdminLayoutWrapper from "./AdminLayoutWrapper";
import ReduxProvider from "@/src/shared/redux/Provider";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  title: "Caropticz",
  description: "Caropticz",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta
          name="google-site-verification"
          content="-NjhOUAkUWE7OGl9Cerug6v-1UsUCHJM2Wd7zcGhLQ8"
        />
        {/* Google Tag Manager */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-16919636557"
          strategy="beforeInteractive"
        />
        <Script id="gtag-init" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-16919636557');
            gtag('config', 'G-VMRPMRJPB3');
          `}
        </Script>
      </head>

      <body
        className={`${orbitron.className} ${poppins.className} antialiased`}
      >
        {/* GTM fallback */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5R4MDX6V"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          ></iframe>
        </noscript>

        {/* Client-only logic wrapped in a client component */}
        <ReduxProvider>
          <AdminLayoutWrapper>{children}</AdminLayoutWrapper>
        </ReduxProvider>
      </body>
    </html>
  );
}
