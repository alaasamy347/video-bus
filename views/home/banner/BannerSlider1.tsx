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

const BannerSlider1 = ({ banners }: BannerSectionProps) => {
  return (
    <LazyMotion features={domAnimation}>
      <section className="relative w-full z-30">
        <Carousel className="relative">
          <CarouselContent>
            {banners?.map((item, i) => (
              <CarouselItem
                className="basis-full relative h-[50vh] md:h-[90vh]"
                key={i}
              >
                <NextImage
                  src={item?.Image}
                  alt={item.Alt}
                  fill
                  className="object-cover"
                />
                <div className="container mx-auto mt-24 absolute z-10 top-0">
                  <div className="grid grid-cols-12 lg:text-left">
                    <m.div
                      initial={{ opacity: 0, y: 100 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1 }}
                      className="col-span-full mt-16 p-8 px-2 md:px-20"
                    >
                      <h1 className="lg:text-7xl text-white text-3xl lg:max-w-4xl font-extrabold capitalize mb-2 block">
                        {item.Title}
                      </h1>
                      <p className="mb-4 mt-4 !text-white text-lg md:w-1/2 max-md:hidden">
                        {item.Body}
                      </p>
                      <div className="flex gap-4 lg:justify-start">
                        <Button asChild className="my-2 md:my-4">
                          <Link className="capitalize" href={item.Button1URL}>{item.Button1Name}</Link>
                        </Button>
                      </div>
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

export default BannerSlider1;
