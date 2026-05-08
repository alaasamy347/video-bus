"use client";

import GlobalHeading from "@/components/global/GlobalHeading";
import { News } from "@/data";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { CategoryContentType, CategoryType } from "@/types";
import Image from "next/image";
import { useRef } from "react";
import Link from "next/link";

type Props = {
  productsSection: CategoryType;
  productsContent: CategoryContentType[];
};

const ProductSection = ({ productsSection, productsContent }: Props) => {
  return (
    <div className="w-full mx-auto py-10 bg-[#ede9e6]">
      {/* Title */}
      <div className="max-w-2xl mx-auto text-center  w-full flex flex-col items-center select-none container">
        <GlobalHeading
          heading={productsSection?.Name}
          headingClassName="text-primary mt-2 mb-5"
          subHeadingClassName="text-primary"
        />
        <p className="mt-1 text-third">{productsSection?.DescriptionShort}</p>
      </div>
      <div className="">
        <Carousel
          className="relative"
          opts={{
            loop: true,
            align: "start",
            containScroll: "keepSnaps",
            skipSnaps: false,
          }}
        >
          <CarouselContent className="flex py-10">
            {productsContent?.map((item, i) => (
              <motion.div key={i}>
                <CarouselItem className="pl-4">
                  {item.ImageUrl && (
                    <Link
                      key={i}
                      href={`/products/${item.UniqueName}`}
                      className="block md:w-[750px] w-[430px] overflow-hidden"
                    >
                      <div className="relative h-[420px] w-full mb-20 ">
                        <Image
                          src={item.ImageUrl}
                          alt={item.Name}
                          fill
                          className="object-cover transition-transform duration-300 hover:scale-105 "
                        />

                        {/* Overlay info box */}
                        <div className="absolute left-0 right-0 -bottom-20 z-10 px-0 pb-0 w-3/4">
                          <div className="relative bg-primary px-10 py-8 shadow-lg overflow-hidden group">
                            <div className="absolute inset-0 bg-secondary transform translate-x-full transition-transform duration-300 group-hover:translate-x-0 z-10"></div>
                            <div className="relative z-10">
                              <h3 className="text-xl md:text-3xl font-texas uppercase font-extrabold text-white group-hover:text-primary mb-4 leading-tight">
                                {item.Name}
                              </h3>
                              <div className="md:text-lg text-sm text-white mb-4 group-hover:text-primary line-clamp-4">
                                {item.DescriptionShort}
                              </div>
                              <div>
                                <div className="flex items-center">
                                  <div className=" flex items-center gap-2">
                                    <h4 className="text-secondary group-hover:text-primary">
                                      Read more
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
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  )}
                </CarouselItem>
              </motion.div>
            ))}
          </CarouselContent>
          <div className="flex justify-end gap-2 px-4 z-50 mt-10">
            <CarouselPrevious
              className="relative right-0 left-0 top-0 bottom-0 border border-third rounded-full w-16 h-16 flex items-center justify-center bg-white text-third text-3xl hover:text-secondary hover:border-secondary transition shadow-none"
              iconClassName="size-8 text-third hover:text-secondary"
            />
            <CarouselNext
              className="relative right-0 left-0 top-0 bottom-0 border border-third rounded-full w-16 h-16 flex items-center justify-center bg-white text-third text-3xl hover:text-secondary hover:border-secondary transition shadow-none"
              iconClassName="size-8 text-third hover:text-secondary"
            />
          </div>
        </Carousel>
      </div>
    </div>
  );
};

export default ProductSection;
