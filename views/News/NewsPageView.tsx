"use client";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumbs";
import {
  domAnimation,
  LazyMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import { CategoryContentType, CategoryType } from "@/types";

import { Button } from "@/components/ui/button";
import Link from "next/link";

type Props = {
  newsSection: CategoryType;
  newsContent: CategoryContentType[];
};

const NewsPageView = ({ newsSection, newsContent }: Props) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const translateY = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const y = useTransform(scrollYProgress, [0, 1], [-300, 300]);
  return (
    <LazyMotion features={domAnimation}>
      <section className="relative text-white">
        <div
          className="bg-center bg-cover w-full py-10 relative h-[40vh] after:bg-primary/50 after:absolute after:inset-0 after:z-0"
          style={{ backgroundImage: `url('${newsSection?.ImageUrl}')` }}
        >
          <div className="mx-auto container px-4 md:pl-10 z-10 absolute">
            {/* Container */}
            <div className="mx-auto pb-28 md:pb-32 pt-10 z-10">
              {/* Title */}
              <h1 className="text-white text-4xl font-bold md:text-6xl mb-5 uppercase">
                {newsSection?.Name}
              </h1>
              <div className="text-white">
                <Breadcrumb>
                  <BreadcrumbList className="text-white">
                    <BreadcrumbItem>
                      <BreadcrumbLink className="text-secondary" href="/">
                        Home
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbPage className="text-white capitalize">
                        {newsSection?.Name}
                      </BreadcrumbPage>
                    </BreadcrumbItem>
                  </BreadcrumbList>
                </Breadcrumb>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full py-10">
          <div className="container flex flex-wrap justify-center">
            {newsContent.map((item, i) => (
              <div
                key={i}
                className="focus:outline-hidden md:w-1/2 w-full flex-shrink-0 !basis-auto"
              >
                <Link
                  href={`/news/${item.UniqueName}`}
                  className=" group sm:flex rounded-xl focus:outline-hidden w-full mb-4"
                >
                  <div className="shrink-0 relative rounded-xl overflow-hidden h-50 sm:w-60 sm:h-80 w-full">
                    <img
                      width="200"
                      height="300"
                      className="size-full md:absolute top-0 start-0 object-cover"
                      src={item?.ImageUrl}
                      alt={item?.Name}
                    />
                  </div>
                  <div className="grow">
                    <div className="p-4 flex flex-col h-full sm:p-6">
                      <h3 className="text-lg sm:text-2xl text-primary group-hover:text-primary group-focus:text-primary line-clamp-2">
                        {item?.Name}
                      </h3>
                      <p className="text-xs text-gray-500 mt-4">
                        {item?.Source1}
                      </p>
                      <p className="mt-3 text-gray-600 line-clamp-4">
                        {item?.DescriptionShort}
                      </p>

                      <div className="mt-5 sm:mt-auto">
                        {/* <!-- Avatar --> */}
                        <div className="flex items-center">
                          <div className=" flex items-center gap-2">
                            <h4 className="text-secondary group-hover:text-primary">
                              {item?.Link1}
                            </h4>
                            <svg
                              className="h-2 group-hover:fill-primary fill-secondary group-hover:pl-1 transition-all"
                              viewBox="0 0 492.004 492.004"
                              stroke="currentColor"
                            >
                              <g>
                                <path
                                  d="M382.678 226.804 163.73 7.86C158.666 2.792 151.906 0 144.698 0s-13.968 2.792-19.032 7.86l-16.124 16.12c-10.492 10.504-10.492 27.576 0 38.064L293.398 245.9l-184.06 184.06c-5.064 5.068-7.86 11.824-7.86 19.028 0 7.212 2.796 13.968 7.86 19.04l16.124 16.116c5.068 5.068 11.824 7.86 19.032 7.86s13.968-2.792 19.032-7.86L382.678 265c5.076-5.084 7.864-11.872 7.848-19.088.016-7.244-2.772-14.028-7.848-19.108z"
                                  opacity="1"
                                ></path>
                              </g>
                            </svg>
                          </div>
                        </div>
                        {/* <!-- End Avatar --> */}
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </LazyMotion>
  );
};

export default NewsPageView;
