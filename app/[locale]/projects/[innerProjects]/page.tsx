import React from "react";
import {
  getCategories,
  getCategoryContent,
  getSingleContent,
  getPageSeo,
} from "@/backend/services/globalService";
import { SeoPagesNames, websiteApiPages } from "@/constants";
import InnerProjectPageView from "@/views/projects/InnerProjectPageView";
import { Metadata } from "next";
type Props = {
  params: {
    locale: string;
    innerProjects: string;
  };
};

export async function generateMetadata({
  params: { locale, innerProjects },
}: {
  params: { locale: string; innerProjects: string };
}): Promise<Metadata> {
  // Fetch the project data
  const project = await getSingleContent(
    websiteApiPages["home"],
    innerProjects,
    locale
  );

  // Get the base SEO data
  const metaData = await getPageSeo(locale, SeoPagesNames["ProjectsPage"]);

  // Create dynamic title and description
  const projectName = project?.Name || "";
  const dynamicTitle = projectName
    ? `${projectName} | ${metaData?.PageTitle || ""}`
    : metaData?.PageTitle;

  const dynamicDescription =
    project?.DescriptionShort || metaData?.PageDescription;
  const projectImage = project?.ImageUrl || metaData?.OGimage;

  return {
    title: dynamicTitle,
    description: dynamicDescription,
    keywords: metaData?.PageKeywords,
    openGraph: {
      title: dynamicTitle,
      description: dynamicDescription,
      type: "website",
      images: projectImage
        ? [{ url: projectImage, width: 1200, height: 630 }]
        : metaData?.OGimage
        ? [{ url: metaData.OGimage, width: 1200, height: 630 }]
        : undefined,
      url: `/`,
    },
    twitter: {
      title: dynamicTitle,
      description: dynamicDescription,
      images: projectImage
        ? { url: projectImage, width: 1200, height: 630 }
        : metaData?.Twitterimage || metaData?.OGimage
        ? {
            url: metaData.Twitterimage || metaData.OGimage!,
            width: 1200,
            height: 630,
          }
        : undefined,
    },
  };
}
const InnerProjectsPage = async ({
  params: { locale, innerProjects },
}: Props) => {
  // Get the current project
  const currentProject = await getSingleContent(
    websiteApiPages["home"],
    innerProjects,
    locale
  );

  // Get all projects for navigation
  const projectsSection = await getCategories(
    websiteApiPages["home"],
    locale
  ).then((categories) =>
    categories.find((cat: any) => cat.PageTitle === "projects")
  );

  let allProjects: any[] = [];
  if (projectsSection?.UniqueName) {
    allProjects = await getCategoryContent(
      websiteApiPages["home"],
      projectsSection.UniqueName,
      locale
    );
  }

  // Find current index and get next/previous projects
  const currentIndex = allProjects.findIndex(
    (p) => p.UniqueName === innerProjects
  );
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < allProjects.length - 1
      ? allProjects[currentIndex + 1]
      : null;

  if (!currentProject) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Project Not Found</h1>
          <p className="text-gray-600">
            The requested project could not be found.
          </p>
        </div>
      </div>
    );
  }

  return (
    <InnerProjectPageView
      data={currentProject}
      prevProject={prevProject}
      nextProject={nextProject}
    />
  );
};

export default InnerProjectsPage;
