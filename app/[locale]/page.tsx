import {
  getBanners,
  getPageSeo,
  getCategories,
  getCategoryContent,
  getSingleCategoryMedia,
} from "@/backend/services/globalService";
import { SeoPagesNames, websiteApiPages } from "@/constants";
import { CategoryType } from "@/types";
import HomeView from "@/views/home/HomeView";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";

type Props = {
  params: {
    locale: string;
  };
};

export async function generateMetadata({
  params: { locale },
}: Props): Promise<Metadata> {
  const metaData = await getPageSeo(locale, SeoPagesNames["HomePage"]);

  return {
    title: metaData?.PageTitle,
    description: metaData?.PageDescription,
    keywords: metaData?.PageKeywords,
    openGraph: {
      title: metaData?.OGtitle,
      description: metaData?.OGdescription || "",
      type: "website",
      images: metaData?.OGimage
        ? [{ url: metaData.OGimage, width: 32, height: 32 }]
        : undefined,
      url: `/`,
    },
    twitter: {
      title: metaData?.Twittertitle || metaData.PageTitle,
      description: metaData?.Twitterdescription || metaData?.PageDescription,
      images: metaData?.Twitterimage || metaData?.OGimage,
    },
  };
}

export default async function Home({ params: { locale } }: Props) {
  const banners = await getBanners("homeBanner", locale);
  const homePageCategories = await getCategories(
    websiteApiPages["home"],
    locale
  );
  const aboutSection = homePageCategories?.find(
    (category: CategoryType) => category.PageTitle === "about section"
  );

  const numberSection = homePageCategories?.find(
    (category: CategoryType) => category.PageTitle === "number section"
  );

  const servicesSection = homePageCategories?.find(
    (category: CategoryType) => category.PageTitle === "services"
  );

  const patrnersSection = homePageCategories?.find(
    (category: CategoryType) => category.PageTitle === "OUR PARTNERS"
  );
  const patrnersSectionMedia = await getSingleCategoryMedia(
    websiteApiPages["home"],
    patrnersSection?.UniqueName,
    locale
  );

  const certificationsSection = homePageCategories?.find(
    (category: CategoryType) => category.PageTitle === "certifications"
  );
  const certificationsSectionMedia = await getSingleCategoryMedia(
    websiteApiPages["home"],
    certificationsSection?.UniqueName,
    locale
  );

  const productsSection = homePageCategories?.find(
    (category: CategoryType) => category.PageTitle === "products"
  );

  const productsContent = await getCategoryContent(
    websiteApiPages["home"],
    productsSection?.UniqueName,
    locale
  );
  const projectsSection = homePageCategories?.find(
    (category: CategoryType) => category.PageTitle === "projects"
  );

  const projectsContent = await getCategoryContent(
    websiteApiPages["home"],
    projectsSection?.UniqueName,
    locale
  );
  const newsSection = homePageCategories?.find(
    (category: CategoryType) => category.PageTitle === "news"
  );

  const newsContent = await getCategoryContent(
    websiteApiPages["home"],
    newsSection?.UniqueName,
    locale
  );

  const t = await getTranslations();
  const resources = {
    exploreMore: t("exploreMore"),
    leadingCompany: t("leadingCompany"),
  };
  return (
    <HomeView
      banners={banners}
      aboutSection={aboutSection}
      numberSection={numberSection}
      servicesSection={servicesSection}
      patrnersSection={patrnersSection}
      patrnersSectionMedia={patrnersSectionMedia}
      certificationsSection={certificationsSection}
      certificationsSectionMedia={certificationsSectionMedia}
      projectsSection={projectsSection}
      projectsContent={projectsContent}
      productsSection={productsSection}
      productsContent={productsContent}
      newsSection={newsSection}
      newsContent={newsContent}
    />
  );
}
