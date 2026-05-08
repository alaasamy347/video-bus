"use client";

import GlobalHeading from "@/components/global/GlobalHeading";
import { News } from "@/data";
import { m } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { CategoryContentType, CategoryType } from "@/types";
import { AnnouncementItem } from "./AnnouncementItem";

type Props = {
  newsSection: CategoryType;
  newsContent: CategoryContentType[];
};

const AnnouncementSection = ({ newsSection, newsContent }: Props) => {
  return (
    <div className="max-w-screen-xl mx-auto p-5 sm:p-10 md:p-16">
      <m.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto text-center mb-10 lg:mb-14 flex items-center flex-col justify-center"
      >
        <GlobalHeading
          heading={newsSection?.Name}
          headingClassName="text-primary text-center mb-5 lg:mb-10"
          subHeadingClassName="text-primary"
        />
        <m.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-1 text-gray-600"
        >
          {newsSection?.DescriptionShort}
        </m.p>
      </m.div>

      <div className="">
        <Carousel className="relative">
          <CarouselContent className="flex">
            {newsContent?.map((item, i) => (
              <CarouselItem
                className="focus:outline-hidden md:w-1/2 w-full flex-shrink-0 !basis-auto"
                key={i}
              >
                <m.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <AnnouncementItem data={item} />
                </m.div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center lg:justify-end items-center max-lg:mt-16 gap-5 lg:pr-20">
            <m.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <CarouselPrevious
                className="absolute max-sm:top-[40%] -left-7 sm:-left-20 lg:-left-28 size-14 border-0"
                iconClassName="size-8 text-black"
              />
            </m.div>
            <m.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <CarouselNext
                className="absolute max-sm:top-[40%] -right-7 sm:-right-20 lg:-right-28 size-14 border-0"
                iconClassName="size-8 text-black"
              />
            </m.div>
          </div>
        </Carousel>
      </div>
    </div>
  );
};

export default AnnouncementSection;
