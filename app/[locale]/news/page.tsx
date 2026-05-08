import {
  getCategories,
  getCategoryContent,
  getPageSeo,
} from "@/backend/services/globalService";
import { SeoPagesNames, websiteApiPages } from "@/constants";
import { CategoryType } from "@/types";
import NewsPageView from "@/views/News/NewsPageView";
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
  const metaData = await getPageSeo(locale, SeoPagesNames["NewsPage"]);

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

const NewsPage = async ({ params: { locale } }: Props) => {
  const homePageCategories = await getCategories(
    websiteApiPages["home"],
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

  return <NewsPageView newsSection={newsSection} newsContent={newsContent} />;
};

export default NewsPage;
