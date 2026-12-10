import type { Metadata } from "next";
import { Archivo, Barlow_Semi_Condensed, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim();
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], display: "swap" });
const barlow = Barlow_Semi_Condensed({ variable: "--font-barlow", subsets: ["latin"], weight: ["500", "600", "700"], display: "swap" });

const site = new URL("https://product-dev.advanc3dinc.com/");
const title = "Medical Device Prototyping in North Carolina | Advanced 3D";
const description = "3D printed medical device prototypes, anatomical models, and pilot builds made in Kinston, North Carolina. Bring a sketch or CAD model for fit checks and bench testing.";
const isPreview = process.env.VERCEL_ENV === "preview";

export const metadata: Metadata = {
  metadataBase: site,
  title,
  description,
  alternates: { canonical: site },
  openGraph: { type: "website", url: site, title, description, siteName: "Advanced 3D", images: ["/medical-social.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/medical-social.png"] },
  robots: isPreview ? { index: false, follow: false } : undefined,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${archivo.variable} ${barlow.variable}`}>
      <body>
        {children}
        {gaId && !isPreview ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="gtag-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                window.gtag = gtag;
                gtag('js', new Date());
                gtag('config', ${JSON.stringify(gaId)});
                document.addEventListener('click', function (event) {
                  var link = event.target && event.target.closest ? event.target.closest('a[href]') : null;
                  if (!link) return;
                  var href = link.getAttribute('href') || '';
                  if (href.indexOf('mailto:') === 0) {
                    gtag('event', 'email_click', { page_location: location.href });
                  } else if (href.indexOf('tel:') === 0) {
                    gtag('event', 'phone_click', { page_location: location.href });
                  } else if (link.hostname !== location.hostname && (link.pathname.indexOf('/contact-us') === 0 || link.pathname.indexOf('/request-a-quote') === 0)) {
                    gtag('event', 'contact_form_click', { page_location: location.href, link_url: link.href });
                  }
                }, true);
              `}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
