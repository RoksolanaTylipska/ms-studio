import { TitleStars } from "@/components";
import { ROUTES } from "@/constants/routes";
import { SITE_NAME } from "@/constants/site";
import { servicePagePath, SERVICE_PAGES } from "@/features/servicePages/constants";
import { useModalWindowContext } from "@/hooks/useModalWindowContext";
import ChevronRight from "@mui/icons-material/ChevronRight";
import LocationOn from "@mui/icons-material/LocationOn";
import Image from "next/image";
import Link from "next/link";
import { Trans, useTranslation } from "react-i18next";
import {
  Actions,
  Banner,
  BannerDiscount,
  BannerTitle,
  BookButton,
  City,
  Hero,
  ServiceList,
  ServicesLink,
  ServicesTitle,
  TeamPhoto,
  Title,
  TopBar,
} from "./styled";

const LISTED_SERVICES = ["laser-epilation", "electroepilation", "sugaring", "waxing", "endosphere"];

// First screen of the home page on phones (wider screens get the carousel)
function MobileHero() {
  const { t } = useTranslation();
  const { handleModalWindow } = useModalWindowContext();
  const [laser, epilation] = t("services.lazer").split(" ");

  return (
    <Hero>
      <TopBar>
        <Image src="/assets/icons/logo-black.png" alt="" width={60} height={60} priority />
        {SITE_NAME}
      </TopBar>
      <City>
        <LocationOn />
        {t("home.hero.city")}
      </City>
      <Title>
        <Trans i18nKey="home.carousel.slogan" />
      </Title>

      <Actions>
        <BookButton type="button" onClick={handleModalWindow}>
          {t("button.bookAppointment")}
          <ChevronRight />
        </BookButton>
        <ServicesLink href="/services">
          {t("header.services")}
          <ChevronRight />
        </ServicesLink>
      </Actions>

      <TeamPhoto>
        <Image
          src="/assets/photos/carousel_2-mobile.webp"
          alt="Команда майстрів MS STUDIO LASER"
          fill
          priority
          sizes="(max-width: 767px) 100vw, 1px"
        />
      </TeamPhoto>

      <Banner href={servicePagePath("laser-epilation")}>
        <BannerTitle>
          {laser}
          <br />
          {epilation}
        </BannerTitle>
        <BannerDiscount>
          <strong>
            -20%
          </strong>
          {t("home.carousel.discount")}
        </BannerDiscount>
        <ChevronRight />
      </Banner>

      <ServicesTitle>
        <TitleStars title="home.hero.ourServices" />
      </ServicesTitle>
      <ServiceList>
        {SERVICE_PAGES.filter((page) => LISTED_SERVICES.includes(page.slug)).map((page) => (
          <li key={page.slug}>
            <Link href={servicePagePath(page.slug)}>
              {t(page.name)}
              <ChevronRight />
            </Link>
          </li>
        ))}
        <li>
          <Link href={ROUTES.courses}>
            {t("header.courses")}
            <ChevronRight />
          </Link>
        </li>
      </ServiceList>
    </Hero>
  );
}

export default MobileHero;
