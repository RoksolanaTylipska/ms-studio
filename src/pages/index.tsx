import FAQ from "@/features/home/components/FAQ";
import Feedback from "@/features/home/components/Feedback";
import { VideoBlock } from "@/features/home/components/VideoBlock";
import MobileHero from "@/features/home/components/MobileHero";
import Masters from "@/features/home/components/Masters";
import RemovalMethods from "@/features/home/components/RemovalMethods";
import { Seo } from "@/components/Seo";
import { Box } from "@mui/material";
import Head from "next/head";
import Photo from "../features/home/components/Photo";
import Reviews from "../features/home/components/Reviews";
import WelcomeCarousel from "../features/home/components/WelcomeCarousel";
import Prices from "@/features/prices";
import { SITE_URL } from "@/constants/site";
import { SERVICE_PAGES, servicePagePath } from "@/features/servicePages/constants";
import { beautySalonSchema } from "@/features/servicePages/seo";
import { fetchPriceSettings } from "@/lib/priceOverrides";
import i18n from "@/I18n/i18nConfig";
import { GetStaticProps } from "next";

function Home() {
  return (
    <>
      <Seo
        title="MS STUDIO LASER | Студія лазерної епіляції та електроепіляції у Львові"
        description="Лазерна епіляція олександритовим лазером, електроепіляція, шугаринг і воскова депіляція у Львові. Досвідчені майстри, безпечні процедури, запис онлайн."
        path="/"
      />
      <Head>
        {/* The studio as a local business, with links to every service page */}
        <script
          key="studio-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              ...beautySalonSchema(),
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Послуги студії",
                itemListElement: SERVICE_PAGES.map((page) => ({
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: i18n.t(page.name, { lng: "ua" }),
                    url: `${SITE_URL}${servicePagePath(page.slug)}`,
                  },
                })),
              },
            }).replace(/</g, "\\u003c"),
          }}
        />
        {/* Hero slide background is the LCP element: start loading it before CSS is parsed */}
        <link
          rel="preload"
          as="image"
          href="/assets/photos/carousel_1.webp"
          media="(min-width: 768px)"
        />
      </Head>
      <MobileHero />
      {/* Phones get MobileHero instead. The wrapper hides it: swiper.css overrides display on the slider itself */}
      <Box sx={{ display: { xs: "none", sm: "block" } }}>
        <WelcomeCarousel />
      </Box>
      <RemovalMethods />
      <Prices mainTitle="header.services&prices" />
      <Masters />
      {/* Google rating and reviews right after the team, while trust is being built */}
      <Feedback />
      <Photo />
      <VideoBlock />
      <Reviews />
      <FAQ />
    </>
  );
}

export default Home;

export const getStaticProps: GetStaticProps = async () => ({
  props: { priceSettings: await fetchPriceSettings() },
  // Prices edited in /admin show up on the site within a minute
  revalidate: 60,
});
