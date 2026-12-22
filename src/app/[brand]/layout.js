import Header from "@/components/Header/Header";
import "../globals.css";
import Footer from "@/components/Footer/Footer";
import MobileCta from "@/components/MobileCta/MobileCta";
import PageJsonLd from "@/components/PageJsonLd/PageJsonLd";
import { GoogleAnalytics } from "@next/third-parties/google";
import Providers from "@/components/Nprogress";
import { ReactLenis } from "lenis/react";
import { getBrand } from "@/config/getBrand";
import { BRAND_KEYS } from "@/config/brands";
import { ORG, CANONICAL_ORIGIN } from "@/config/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return BRAND_KEYS.map((brand) => ({ brand }));
}

export function generateMetadata({ params }) {
  const brand = getBrand(params);
  return {
    title: brand.legalName,
    description: brand.legalName,
    metadataBase: new URL(brand.domain),
    robots: { index: true, follow: true },
    openGraph: { siteName: brand.companyName, type: "website", locale: "en_IN" },
  };
}

export default function RootLayout({ children, params }) {
  const brand = getBrand(params);
  // Cache-buster: new value on every deploy (see next.config).
  const v = process.env.ASSET_VERSION;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${CANONICAL_ORIGIN}/#organization`,
        name: ORG.name,
        url: CANONICAL_ORIGIN,
        logo: `${CANONICAL_ORIGIN}${ORG.logo}`,
        foundingDate: ORG.foundingDate,
        email: ORG.email,
        telephone: ORG.phone,
        address: { "@type": "PostalAddress", ...ORG.address },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: ORG.phone,
          email: ORG.email,
          contactType: "sales",
          areaServed: "Worldwide",
          availableLanguage: ["English", "Hindi"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${CANONICAL_ORIGIN}/#website`,
        url: CANONICAL_ORIGIN,
        name: "RAS Polytex",
        publisher: { "@id": `${CANONICAL_ORIGIN}/#organization` },
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        {brand.favicon && (
          <link rel="shortcut icon" href={brand.favicon} type="image/x-icon" />
        )}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cedarville+Cursive&family=Rubik:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&display=swap"
        />
        <link rel="stylesheet" href="/assets/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/assets/css/font-awesome.min.css" />
        <link rel="stylesheet" href="/assets/css/Pe-icon-7-stroke.css" />
        <link rel="stylesheet" href="/assets/css/animate.min.css" />
        <link rel="stylesheet" href="/assets/css/swiper-bundle.min.css" />
        <link rel="stylesheet" href="/assets/css/nice-select.css" />
        <link rel="stylesheet" href="/assets/css/magnific-popup.min.css" />
        <link rel="stylesheet" href="/assets/css/ion.rangeSlider.min.css" />
        <link rel="stylesheet" href={`/assets/css/style.css?v=${v}`} />
        <link rel="stylesheet" href={`/assets/css/mobile.css?v=${v}`} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <ReactLenis root>
          <div className="main-wrapper">
            <Providers>
              <Header brand={brand} />
              {children}
              <Footer brand={brand} />
              <MobileCta />
              <PageJsonLd />
            </Providers>
          </div>
        </ReactLenis>
        <GoogleAnalytics gaId="G-064ZQKMCLZ" />
        <script src="/assets/js/vendor/bootstrap.bundle.min.js"></script>
        <script src="/assets/js/vendor/jquery-3.6.0.min.js"></script>
        <script src="/assets/js/vendor/jquery-migrate-3.3.2.min.js"></script>
        <script src="/assets/js/vendor/jquery.waypoints.js"></script>
        <script src="/assets/js/vendor/modernizr-3.11.2.min.js"></script>
        <script src="/assets/js/plugins/wow.min.js"></script>
        <script src="/assets/js/plugins/swiper-bundle.min.js"></script>
        <script src="/assets/js/plugins/jquery.nice-select.js"></script>
        <script src="/assets/js/plugins/parallax.min.js"></script>
        <script src="/assets/js/plugins/jquery.magnific-popup.min.js"></script>
        <script src="/assets/js/plugins/tippy.min.js"></script>
        <script src="/assets/js/plugins/ion.rangeSlider.min.js"></script>
        <script src="/assets/js/plugins/mailchimp-ajax.js"></script>
        <script src="/assets/js/plugins/jquery.counterup.js"></script>
        <script src={`/assets/js/main.js?v=${v}`}></script>
        <script src="https://cdn.lordicon.com/lordicon.js" async></script>
      </body>
    </html>
  );
}
