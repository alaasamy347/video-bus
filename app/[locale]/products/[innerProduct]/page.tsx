import {
  getSingleContent,
  getCategoryContent,
  getCategories,
  getPageSeo,
} from "@/backend/services/globalService";
import { SeoPagesNames, websiteApiPages } from "@/constants";
import InnerProductPageView from "@/views/products/InnerProductPageView";
import { Metadata } from "next";
import React from "react";

type Props = {
  params: {
    locale: string;
  };
};

export async function generateMetadata({
  params: { locale, innerProduct },
}: {
  params: { locale: string; innerProduct: string };
}): Promise<Metadata> {
  // Fetch the product data
  const product = await getSingleContent(
    websiteApiPages["home"],
    innerProduct,
    locale
  );

  // Get the base SEO data
  const metaData = await getPageSeo(locale, SeoPagesNames["ProductsPage"]);

  // Create dynamic title and description
  const productName = product?.Name || "";
  const dynamicTitle = productName
    ? `${productName} | ${metaData?.PageTitle || ""}`
    : metaData?.PageTitle;

  const dynamicDescription =
    product?.DescriptionShort || metaData?.PageDescription;
  const productImage = product?.ImageUrl || metaData?.OGimage;

  return {
    title: dynamicTitle,
    description: dynamicDescription,
    keywords: metaData?.PageKeywords,
    openGraph: {
      title: dynamicTitle,
      description: dynamicDescription,
      type: "website",
      images: productImage
        ? [{ url: productImage, width: 1200, height: 630 }]
        : metaData?.OGimage
        ? [{ url: metaData.OGimage, width: 1200, height: 630 }]
        : undefined,
      url: `/products/${innerProduct}`,
    },
    twitter: {
      title: dynamicTitle,
      description: dynamicDescription,
      images: productImage
        ? { url: productImage, width: 1200, height: 630 }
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
const InnerProductPage = async ({
  params,
}: {
  params: { innerProduct: string; locale: string };
}) => {
  const { innerProduct, locale } = params;

  // Get the current product
  const currentProduct = await getSingleContent(
    websiteApiPages["home"],
    innerProduct,
    locale
  );

  // Get all products for navigation
  const productsSection = await getCategories(
    websiteApiPages["home"],
    locale
  ).then((categories) =>
    categories.find((cat: any) => cat.PageTitle === "products")
  );

  let allProducts: any[] = [];
  if (productsSection?.UniqueName) {
    allProducts = await getCategoryContent(
      websiteApiPages["home"],
      productsSection.UniqueName,
      locale
    );
  }

  // Get all projects
  const projectsSection = await getCategories(
    websiteApiPages["home"],
    locale
  ).then((categories) =>
    categories.find((cat: any) => cat.PageTitle === "projects")
  );

  let relatedProjects: any[] = [];
  if (projectsSection?.UniqueName) {
    const allProjects = await getCategoryContent(
      websiteApiPages["home"],
      projectsSection.UniqueName,
      locale
    );
    // Filter projects where source1 matches the current product's name
    relatedProjects = allProjects.filter(
      (project: any) => project.Source1 === currentProduct.Name
    );
  }

  // Find current index and get next/previous products
  const currentIndex = allProducts.findIndex(
    (p) => p.UniqueName === innerProduct
  );
  const prevProduct = currentIndex > 0 ? allProducts[currentIndex - 1] : null;
  const nextProduct =
    currentIndex < allProducts.length - 1
      ? allProducts[currentIndex + 1]
      : null;

  if (!currentProduct) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
          <p className="text-gray-600">
            The requested product could not be found.
          </p>
        </div>
      </div>
    );
  }

  return (
    <InnerProductPageView
      data={currentProduct}
      prevProduct={prevProduct}
      nextProduct={nextProduct}
      relatedProjects={relatedProjects}
    />
  );
};

export default InnerProductPage;
