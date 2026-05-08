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
    Image: "/images/slider3.jpg",
    Alt: "slider",
    Title: "Templates Modules",
    Button1Name: "Read More",
    Button1URL: "/",
    Body: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
  {
    Image: "/images/slider4.jpg",
    Alt: "slider",
    Title: "Templates Modules",
    Button1Name: "Read More",
    Button1URL: "/",
    Body: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
];
const BannerSlider3 = () => {
  return (
    <LazyMotion features={domAnimation}>
      <section className="relative w-full z-30">
        <Carousel className="relative">
          <CarouselContent>
            {banners?.map((item, i) => (
              <CarouselItem
                className="basis-full relative h-[50vh] md:h-[90vh] flex max-md:flex-col  bg-secondary-300"
                key={i}
              >
                <NextImage
                  src={item?.Image}
                  alt={item.Alt}
                  fill
                  className="object-cover !right-0 !left-auto md:!w-3/4 "
                />
                <div className="container mx-auto mt-24 absolute z-10 top-0 md:w-1/2">
                  <div className="grid grid-cols-12 lg:text-left">
                    <m.div
                      initial={{ opacity: 0, y: 100 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1 }}
                      className="col-span-full mt-6 p-8 px-8 "
                    >
                      <h1 className="lg:text-7xl text-primary-800 text-3xl lg:max-w-3xl font-extrabold capitalize mb-2 block mix-blend-multiply">
                        <span className="stroked-title lg:text-9xl block opacity-35 -mb-12 mix-blend-plus-lighter">
                          informative
                        </span>
                        {item.Title}
                      </h1>
                      <p className="mb-4 mt-4 !text-primary text-lg  max-md:hidden">
                        {item.Body}
                      </p>
                      <div className="flex gap-4 lg:justify-start">
                        <Button asChild className="my-2 md:my-4">
                          <Link href={item.Button1URL}>{item.Button1Name}</Link>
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

export default BannerSlider3;
