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

interface InnerProjectPageViewProps {
  data: CategoryContentType;
  prevProject: CategoryContentType | null;
  nextProject: CategoryContentType | null;
}

const InnerProjectPageView = ({
  data,
  prevProject,
  nextProject,
}: InnerProjectPageViewProps) => {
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
                    href="/projects"
                  >
                    Projects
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
          <div className="relative flex md:h-[500px] flex-col gap-4 rounded-md md:px-4 pb-4 [grid-area:1/1/2/2] md:p-0 md:[grid-area:1/1/2/4]">
            {allImages.length === 1 ? (
              // Single image view
              <img
                src={allImages[0]!}
                alt={data?.Name}
                className="inline-block h-full w-full object-cover rounded-3xl"
              />
            ) : (
              // Carousel for multiple images
              <Carousel className="w-full h-full">
                <CarouselContent className="h-full">
                  {allImages.map((img, index) => (
                    <CarouselItem key={index} className="h-full">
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
                <CarouselPrevious className="left-4" />
                <CarouselNext className="right-4" />
              </Carousel>
            )}
          </div>
        </div>
      </div>

      <div className="py-10 bg-white">
        <div className="max-w-6xl mx-auto p-4">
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
      </div>

      {/* Product Navigation */}
      <div className="bg-white py-10 border-t border-gray-200">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center">
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.UniqueName}`}
                className="flex items-center gap-2 text-primary hover:text-secondary transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
                <div className="text-left">
                  <span className="text-sm text-gray-500">Previous</span>
                  <p className="font-medium line-clamp-1">{prevProject.Name}</p>
                </div>
              </Link>
            ) : (
              <div></div>
            )}

            {nextProject ? (
              <Link
                href={`/projects/${nextProject.UniqueName}`}
                className="flex items-center gap-2 text-primary hover:text-secondary transition-colors text-right"
              >
                <div>
                  <span className="text-sm text-gray-500">Next</span>
                  <p className="font-medium line-clamp-1">{nextProject.Name}</p>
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

export default InnerProjectPageView;
