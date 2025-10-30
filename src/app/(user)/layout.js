import { Orbitron, Poppins } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import LayoutWrapper from "./LayoutWrapper";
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
  title: "Car Accessories Shop | Car Modification in dubai",
  description:
    "Trusted car tinting and Accessories services in Dubai.CarOpticz offers premium automotive care,window tinting and detailing with expert technicians.",

  // Open Graph
  openGraph: {
    title: "Car Accessories Shop | Car Modification in dubai",
    description:
      "Trusted car tinting and Accessories services in Dubai.CarOpticz offers premium automotive care,window tinting and detailing with expert technicians.",
    url: "https://www.caropticz.com/",
    site_name: "Caropticz",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://caropticz.com/assets/images/logo/caropticz_logo_plane.png",
        width: 800,
        height: 600,
        alt: "Car Accessories Shop | Car Modification in dubai",
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta
          name="google-site-verification"
          content="-NjhOUAkUWE7OGl9Cerug6v-1UsUCHJM2Wd7zcGhLQ8"
        />
        <meta name="author" content="Webeyecraft Technologies" />
        <meta name="publisher" content="Caropticz" />
        <Script id="gtm-head" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-5R4MDX6V');
          `}
        </Script>
      </head>
      <body
        className={`${orbitron.className} ${poppins.className} antialiased`}
      >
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
          <LayoutWrapper>{children}</LayoutWrapper>
        </ReduxProvider>
      </body>
    </html>
  );
}
