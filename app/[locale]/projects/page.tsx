import React from "react";
import ProjectPageView from "@/views/projects/ProjectPageView";
import {
  getCategories,
  getCategoryContent,
  getPageSeo,
} from "@/backend/services/globalService";
import { SeoPagesNames, websiteApiPages } from "@/constants";
import { CategoryType } from "@/types";
import { Metadata } from "next";

type Props = {
  params: {
    locale: string;
  };
};

export async function generateMetadata({
  params: { locale },
}: Props): Promise<Metadata> {
  const metaData = await getPageSeo(locale, SeoPagesNames["ProjectsPage"]);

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

const ProjectsPage = async ({ params: { locale } }: Props) => {
  const homePageCategories = await getCategories(
    websiteApiPages["home"],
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
  return (
    <ProjectPageView
      projectsSection={projectsSection}
      projectsContent={projectsContent}
    />
  );
};

export default ProjectsPage;
