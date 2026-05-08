"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import GlobalHeading from "@/components/global/GlobalHeading";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumbs";
import { domAnimation, LazyMotion } from "framer-motion";
import { m } from "framer-motion";
import { CategoryContentMediaType, CategoryType } from "@/types";

type Props = {
  aboutSection: CategoryType;
  aboutSecMedia: CategoryContentMediaType[];
  strategySection: CategoryType;
  valuesSection: CategoryType;
};

const AboutPageView = ({
  aboutSection,
  aboutSecMedia,
  valuesSection,
  strategySection,
}: Props) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null; // or return a loading state
  }

  return (
    <LazyMotion features={domAnimation}>
      <>
        <section className="py-10 md:py-20 relative bg-primary">
          <div className="bg-primary text-white">
            <div className="relative after:absolute after:left-0 after:top-0 after:w-full after:h-full container pl-0 md:pl-10 max-md:p-4">
              {/* Container */}
              <div className="mx-auto pb-2 md:pb-32">
                {/* Title */}
                <h1 className="text-white mb-6 max-w-3xl text-4xl font-bold md:mb-10 md:text-6xl lg:mb-12 md:absolute z-10 uppercase">
                  {aboutSection?.Name}
                </h1>
                <div className="md:absolute text-white z-10 mt-4 md:mt-16">
                  <Breadcrumb>
                    <BreadcrumbList>
                      <BreadcrumbItem>
                        <BreadcrumbLink
                          className="hover:text-secondary"
                          href="/"
                        >
                          {aboutSection?.Source1 || "Home"}
                        </BreadcrumbLink>
                      </BreadcrumbItem>
                      <BreadcrumbSeparator />
                      <BreadcrumbItem>
                        <BreadcrumbPage className="text-secondary">
                          {aboutSection?.Name}
                        </BreadcrumbPage>
                      </BreadcrumbItem>
                    </BreadcrumbList>
                  </Breadcrumb>
                </div>
              </div>
            </div>

            <div className="container pb-16 z-20">
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-y-10 lg:gap-10 items-center justify-center">
                {aboutSecMedia?.[0]?.Video && (
                  <m.div
                    initial={{ opacity: 0, x: -100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    className="relative w-full aspect-[1/0.8] lg:h-full xl:aspect-[1/0.8] col-span-1 md:col-span-2 order-2 md:order-1 self-start lg:self-center"
                  >
                    <video
                      className="w-full h-full object-cover rounded-[50px]"
                      autoPlay
                      loop
                      muted
                      playsInline
                      poster={aboutSecMedia[0]?.ActualImage || ""}
                    >
                      <source src={aboutSecMedia[0]?.Video} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </m.div>
                )}
                <div className="md:px-10 col-span-1 md:col-span-3 order-1 md:order-2">
                  <div className="my-7">
                    <GlobalHeading
                      heading={aboutSection?.DescriptionShort}
                      headingClassName="text-secondary lg:w-3/4"
                      subHeadingClassName="text-primary tracking-wider"
                    />
                  </div>
                  <m.p
                    initial={{ opacity: 0, y: 100 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-base lg:text-lg text-white  text-justify"
                    dangerouslySetInnerHTML={{
                      __html: aboutSection?.DescriptionLong,
                    }}
                  />

                  {/* <CounterSection counterContent={counterContent} /> */}
                </div>
              </div>
            </div>
          </div>

          <div className="pl-0  bg-white">
            <div className="container pb-10">
              <div className="container pl-0 md:pl-4 mb-10">
                <div className="mx-auto w-full">
                  {/* Title */}
                  <div className="col-span-1 md:col-span-2 order-1 md:order-2 pt-10">
                    <GlobalHeading
                      heading={strategySection?.Name}
                      headingClassName="text-secondary mb-4"
                    />
                  </div>
                  {/* Content */}
                  <div>
                    <p
                      dangerouslySetInnerHTML={{
                        __html: strategySection?.DescriptionLong,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
            {/* Container */}
            <div className="mx-auto container pl-0 md:pl-10 pb-16 max-md:p-4">
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-y-10 lg:gap-10 items-center justify-center">
                <div className="col-span-1 md:col-span-3 order-1 md:order-2">
                  <GlobalHeading
                    heading={valuesSection?.Name}
                    headingClassName="text-primary mb-4"
                  />
                  <p
                    className="text-lg"
                    dangerouslySetInnerHTML={{
                      __html: valuesSection?.DescriptionLong,
                    }}
                  />
                </div>
                {valuesSection?.ImageUrl && (
                  <div className="col-span-1 md:col-span-2 order-1 md:order-2 rounded-2xl overflow-hidden">
                    <Image
                      src={valuesSection.ImageUrl}
                      alt={valuesSection.Name || "About values"}
                      width={600}
                      height={400}
                      className="w-full h-auto object-cover"
                      priority
                    />
                  </div>
                )}
              </div>

              <div className="w-16 m-auto hidden"></div>
            </div>
          </div>
        </section>
      </>
    </LazyMotion>
  );
};

export default AboutPageView;
