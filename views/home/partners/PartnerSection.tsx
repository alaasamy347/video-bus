"use client";
import GlobalHeading from "@/components/global/GlobalHeading";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Brands, CategoryContentMediaType, CategoryType } from "@/types";
import { m } from "framer-motion";
type Props = {
  patrnersSectionMedia: CategoryContentMediaType[];
  patrnersSection: CategoryType;
};

export default function PartnerSection({
  patrnersSectionMedia,
  patrnersSection,
}: Props) {
  return (
    <section className="py-10  w-full z-30 overflow-hidden bg-secondary/10">
      <m.div
        initial={{ opacity: 0, y: 100, x: 0 }}
        whileInView={{ opacity: 1, y: 0, x: 0 }}
        transition={{ duration: 1, delay: 0.4 }}
        className="max-md:container  mx-auto flex items-center flex-col justify-center"
      >
        <GlobalHeading
          heading={patrnersSection?.Name}
          // subHeading="news &"
          headingClassName="text-primary text-center mb-5 lg:mb-10"
          subHeadingClassName="text-primary"
        />
        <Carousel carouselType="normal" className="relative w-full sm:w-3/4">
          <CarouselContent className="-ml-4 items-center">
            {patrnersSectionMedia?.map((item, i) => (
              <CarouselItem
                className="pl-4 basis-full max-sm:scale-90 sm:basis-1/3 md:basis-1/4  2xl:basis-1/6 flex justify-center items-center"
                key={i}
              >
                {item?.ActualImage && (
                  <img
                    src={item?.ActualImage}
                    alt={item?.Name}
                    width={150}
                    height={150}
                  />
                )}
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center lg:justify-end items-center mt-16 lg:mt-24 gap-5 lg:pr-20">
            <CarouselPrevious
              className="absolute max-sm:top-[40%] -left-7 sm:-left-20 lg:-left-28 size-14 border-0"
              iconClassName="size-8 text-black"
            />
            <CarouselNext
              className="absolute max-sm:top-[40%] -right-7 sm:-right-20 lg:-right-28 size-14 border-0"
              iconClassName="size-8 text-black"
            />
          </div>
        </Carousel>
        {/* <div className="grid grid-cols-6 self">
          {partners.map(({ src, alt }, i) => (
            <div className="col-span-1" key={i}>
              <img src={src} alt={alt} width={150} height={150} />
            </div>
          ))}
        </div> */}
      </m.div>
    </section>
  );
}
