import {
  getCategories,
  getCategoryContent,
  getPageSeo,
  getSingleCategoryMedia,
} from "@/backend/services/globalService";
import { SeoPagesNames, websiteApiPages } from "@/constants";
import { CategoryType } from "@/types";
import AboutPageView from "@/views/About/AboutPageView";
import { Metadata } from "next";
import React from "react";

type Props = {
  params: {
    locale: string;
  };
};

export async function generateMetadata({
  params: { locale },
}: Props): Promise<Metadata> {
  const metaData = await getPageSeo(locale, SeoPagesNames["AboutPage"]);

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

const AboutPage = async ({ params: { locale } }: Props) => {
  const aboutPageCategories = await getCategories(
    websiteApiPages["about"],
    locale
  );

  const aboutSection = aboutPageCategories?.find(
    (category: CategoryType) => category.PageTitle === "sec1"
  );
  const aboutSecMedia = await getSingleCategoryMedia(
    websiteApiPages["about"],
    aboutSection?.UniqueName,
    locale
  );

  const strategySection = aboutPageCategories?.find(
    (category: CategoryType) => category.PageTitle === "sec2"
  );

  const valuesSection = aboutPageCategories?.find(
    (category: CategoryType) => category.PageTitle === "sec3"
  );

  return (
    <AboutPageView
      aboutSection={aboutSection}
      aboutSecMedia={aboutSecMedia}
      strategySection={strategySection}
      valuesSection={valuesSection}
    />
  );
};

export default AboutPage;
