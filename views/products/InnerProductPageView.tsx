"use client";
import React from "react";
import { CategoryContentType } from "@/types";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumbs";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProjectItem } from "../home/projects/ProjectItem";
import { motion as m } from "framer-motion";

interface InnerProductPageViewProps {
  data: CategoryContentType;
  prevProduct: CategoryContentType | null;
  nextProduct: CategoryContentType | null;
  relatedProjects?: CategoryContentType[];
}

const InnerProductPageView = ({
  data,
  prevProduct,
  nextProduct,
  relatedProjects = [],
}: InnerProductPageViewProps) => {
  // Create an array of all available images
  const allImages = [
    data?.ImageUrl,
    data?.MediumImage,
    data?.ThumbnailImage,
  ].filter(Boolean);

  return (
    <section className="bg-primary">
      {/* Container */}
      <div className="mx-auto container px-4 md:pl-10">
        {/* Container */}
        <div className="mx-auto pb-6 pt-10">
          {/* Title */}
          <h1 className="text-white text-2xl font-bold md:text-5xl lg:mb-4 mt-10">
            {data?.Name}
          </h1>
          <div className="text-white mt-4 md:mb-10">
            <Breadcrumb>
              <BreadcrumbList className="text-white">
                <BreadcrumbItem>
                  <BreadcrumbLink className="hover:text-secondary" href="/">
                    Home
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink
                    className="hover:text-secondary"
                    href="/products"
                  >
                    Products
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage className="text-secondary">
                    {data?.Name}
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </div>

        {/* Content */}
        <div className="grid justify-items-stretch md:mb-12 md:grid-cols-3 md:gap-4 lg:mb-16 lg:gap-6">
          <div className="relative flex md:h-[500px] h-[300px] flex-col gap-4 rounded-md md:px-4 pb-4 [grid-area:1/1/2/2] md:p-0 md:[grid-area:1/1/2/4]">
            {allImages.length === 1 ? (
              // Single image view
              <img
                src={allImages[0]!}
                alt={data?.Name}
                className="inline-block h-full w-full object-cover rounded-3xl"
              />
            ) : (
              // Carousel for multiple images
              <Carousel className="relative w-full">
                <CarouselContent className="">
                  {allImages.map((img, index) => (
                    <CarouselItem
                      key={index}
                      className="md:basis-1/2 lg:basis-1/3 p-4"
                    >
                      <div className="md:h-[500px] h-[300px] w-full">
                        <img
                          src={img!}
                          alt={`${data?.Name} - ${index + 1}`}
                          className="w-full h-full object-cover rounded-3xl"
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <div className="flex justify-center lg:justify-end items-center gap-5 mt-6 lg:pr-20">
                  <m.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                  >
                    <CarouselPrevious
                      className="relative left-0 right-0 top-0 translate-y-0 -translate-x-0"
                      iconClassName="size-6 text-black"
                    />
                  </m.div>
                  <m.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                  >
                    <CarouselNext
                      className="relative left-0 right-0 top-0 translate-y-0 -translate-x-0"
                      iconClassName="size-6 text-black"
                    />
                  </m.div>
                </div>
              </Carousel>
            )}
          </div>
        </div>
      </div>

      <div className="py-10 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div
            dangerouslySetInnerHTML={{
              __html: data.DescriptionLong,
            }}
          />
          {data?.Source2 || data?.Source3 ? (
            <section className="mb-4 flex justify-center items-center gap-6 py-10 max-h-fit max-md:flex-col-reverse">
              <div className="md:w-1/2 w-full">
                {data?.Source2 && <p>{data.Source2}</p>}
                {data?.Source3 && <p className="mt-4">{data.Source3}</p>}
              </div>
              {data?.MediumImage && (
                <div className="md:w-1/2 w-full">
                  <img
                    src={data.MediumImage}
                    alt={data.Name}
                    className="inline-block h-96 w-full object-cover"
                  />
                </div>
              )}
            </section>
          ) : null}
        </div>

        <div className="max-w-6xl mx-auto px-4">
          <h3 className="text-2xl font-bold mt-6 mb-4">Projects Used</h3>
          {relatedProjects.length > 0 ? (
            <Carousel className="relative w-full">
              <CarouselContent className="">
                {relatedProjects.map((project, i) => (
                  <CarouselItem
                    key={project.UniqueName}
                    className="md:basis-1/2 lg:basis-1/3 p-4"
                  >
                    <ProjectItem data={project} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="flex justify-center lg:justify-end items-center gap-5 mt-6 lg:pr-20">
                <m.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <CarouselPrevious
                    className="relative left-0 right-0 top-0 translate-y-0 -translate-x-0"
                    iconClassName="size-6 text-black"
                  />
                </m.div>
                <m.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <CarouselNext
                    className="relative left-0 right-0 top-0 translate-y-0 -translate-x-0"
                    iconClassName="size-6 text-black"
                  />
                </m.div>
              </div>
            </Carousel>
          ) : (
            <p>No projects found using this product.</p>
          )}
        </div>
      </div>

      {/* Product Navigation */}
      <div className="bg-white py-10 border-t border-gray-200">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center">
            {prevProduct ? (
              <Link
                href={`/products/${prevProduct.UniqueName}`}
                className="flex items-center gap-2 text-primary hover:text-secondary transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
                <div className="text-left">
                  <span className="text-sm text-gray-500">Previous</span>
                  <p className="font-medium line-clamp-1">{prevProduct.Name}</p>
                </div>
              </Link>
            ) : (
              <div></div>
            )}

            {nextProduct ? (
              <Link
                href={`/products/${nextProduct.UniqueName}`}
                className="flex items-center gap-2 text-primary hover:text-secondary transition-colors text-right"
              >
                <div>
                  <span className="text-sm text-gray-500">Next</span>
                  <p className="font-medium line-clamp-1">{nextProduct.Name}</p>
                </div>
                <ChevronRight className="h-5 w-5" />
              </Link>
            ) : (
              <div></div> // Empty div for flex spacing
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InnerProductPageView;
