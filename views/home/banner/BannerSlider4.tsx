"use client";

import { domAnimation, LazyMotion, m } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { BannerType } from "@/types";
import NextImage from "@/components/global/NextImage";
type BannerSectionProps = {
  banners: BannerType[];
};
const banners = [
  {
    Image: "/images/slider5.jpg",
    Alt: "slider",
    Title: "Informative Templates Modules",
    Button1Name: "Read More",
    Button1URL: "/",
    Body: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
  {
    Image: "/images/slider9.jpg",
    Alt: "slider",
    Title: "Informative Templates Modules",
    Button1Name: "Read More",
    Button1URL: "/",
    Body: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
];
const BannerSlider4 = () => {
  return (
    <LazyMotion features={domAnimation}>
      <section className="relative w-full z-30">
        <Carousel className="relative">
          <CarouselContent>
            {banners?.map((item, i) => (
              <CarouselItem
                className="basis-full relative h-[50vh] md:h-[90vh] flex max-md:flex-col  bg-secondary-300 justify-center"
                key={i}
              >
                <NextImage
                  src={item?.Image}
                  alt={item.Alt}
                  fill
                  className="object-cover md:!w-3/4 m-auto"
                />
                <div className="container mx-auto absolute z-10 top-0 flex items-center justify-center h-full">
                  <div className="">
                    <m.div
                      initial={{ opacity: 0, y: 100 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1 }}
                      className="col-span-full mt-6"
                    >
                      <h1 className="lg:text-9xl text-3xl font-extrabold capitalize mb-2 block stroked-title text-center">
                        {item.Title}
                      </h1>
                    </m.div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex lg:justify-end items-center mt-0 lg:mt-12 gap-5 lg:pr-20 absolute bottom-0 right-4 z-[51]">
            <CarouselPrevious
              className="static size-10 lg:size-14  border-white"
              iconClassName="size-5 lg:size-8 text-white"
              iconColor="#fff"
            />
            <CarouselNext
              className="static size-10 lg:size-14 border-white"
              iconClassName="size-5 lg:size-8 text-white"
              iconColor="#fff"
            />
          </div>
          <div className="container mx-auto mt-24 absolute bottom-4 lg:bottom-6 z-10">
            <div className="grid grid-cols-12">
              <div className="col-span-full -mt-6  px-2 md:px-20">
                <CarouselDots className="bg-primary border-gray-500" />
              </div>
            </div>
          </div>
        </Carousel>
      </section>
    </LazyMotion>
  );
};

export default BannerSlider4;
