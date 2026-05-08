import {
  getSingleContent,
  getCategoryContent,
  getCategories,
} from "@/backend/services/globalService";
import { websiteApiPages } from "@/constants";
import InnerNewsViewPage from "@/views/News/InnerNewViewPage";
import { Metadata } from "next";
import React from "react";

type Props = {
  params: {
    locale: string;
    innerNews: string;
  };
};

export async function generateMetadata({
  params: { locale, innerNews },
}: Props): Promise<Metadata> {
  const data = await getSingleContent(
    websiteApiPages["home"],
    innerNews,
    locale
  );

  return {
    title: data?.PageTitle,
    description: data?.PageDescription,
    keywords: data?.PageKeywords,
    openGraph: {
      title: data?.OGtitle,
      description: data?.OGdescription || "",
      type: "website",
      images: data?.OGimage
        ? [{ url: data.OGimage, width: 32, height: 32 }]
        : undefined,
      url: `/`,
    },
    twitter: {
      title: data?.Twittertitle || data.PageTitle,
      description: data?.Twitterdescription || data?.PageDescription,
      images: data?.Twitterimage || data?.OGimage,
    },
  };
}

const Page = async (props: Props) => {
  const {
    params: { innerNews, locale },
  } = props;

  // Get the current news
  const currentNews = await getSingleContent(
    websiteApiPages["home"],
    innerNews,
    locale
  );

  // Get all news for navigation
  const newsSection = await getCategories(websiteApiPages["home"], locale).then(
    (categories) => categories.find((cat: any) => cat.PageTitle === "news")
  );

  let allNews: any[] = [];
  if (newsSection?.UniqueName) {
    allNews = await getCategoryContent(
      websiteApiPages["home"],
      newsSection.UniqueName,
      locale
    );
  }

  // Find current index and get next/previous news
  const currentIndex = allNews.findIndex((n) => n.UniqueName === innerNews);
  const prevNews = currentIndex > 0 ? allNews[currentIndex - 1] : null;
  const nextNews =
    currentIndex < allNews.length - 1 ? allNews[currentIndex + 1] : null;

  return (
    <InnerNewsViewPage
      data={currentNews}
      prevNews={prevNews}
      nextNews={nextNews}
    />
  );
};

export default Page;
