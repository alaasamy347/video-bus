"use client";
import { m } from "framer-motion";
import GlobalHeading from "@/components/global/GlobalHeading";
import { Brands, CategoryContentType, CategoryType } from "@/types";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import Link from "next/link";
type Props = {
  brandsContent: CategoryContentType[];
  brandsSection: CategoryType;
};

const BrandsSection = ({ brandsContent, brandsSection }: Props) => {
  const brands: Brands[] = [
    { src: "/images/tokyo.svg", alt: "tokyo-logo" },
    { src: "/images/kimono.svg", alt: "kimono-logo" },
    // { src: "/images/kimono.svg", alt: "kimono-logo" },
  ];
  return (
    <section className="bg-[url('/images/bg-gray.webp')] pb-10 md:pb-20 overflow-hidden relative">
      <div className="max-md:container block relative">
        <div className="pb-7">
          <GlobalHeading
            heading={brandsSection?.Name}
            subHeading=""
            headingClassName="text-secondary"
            subHeadingClassName="text-primary tracking-wider"
            wrapperClassName="justify-center items-center"
          />
        </div>
        <div className="container mx-auto w-full sm:w-3/4">
          <Carousel carouselType="normal" className="relative z-20">
            <CarouselContent className="-ml-4">
              {brandsContent.map((item, i) => (
                <CarouselItem
                  key={i}
                  className="brand_card  basis-full lg:basis-1/2"
                >
                  <m.div
                    initial={{ opacity: 0, x: -100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1.3 }}
                    className="h-full flex flex-col justify-center"
                  >
                    <div className="flex flex-col justify-center items-center">
                      <img
                        src={item?.ImageUrl}
                        alt={item?.Name}
                        width={400}
                        height={400}
                        className="max-md:scale-75"
                      />
                      {item?.Link2 && (
                        <Link
                          href={item?.Link2}
                          target="_blank"
                          className="mt-5 font-medium text-sm md:text-lg uppercase text-primary border-0 hover:text-secondary transition-all"
                        >
                          {item?.Link1}
                        </Link>
                      )}
                    </div>
                  </m.div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div
              className={cn(
                "flex justify-center lg:justify-end items-center mt-16 lg:mt-24 gap-5 lg:pr-20",
                brands.length <= 2 && "lg:hidden"
              )}
            >
              <CarouselPrevious
                className="absolute -left-11 max-lg:top-[40%] lg:-left-28 size-14 border-0"
                iconClassName="size-8 text-black"
              />
              <CarouselNext
                className="absolute -right-11 max-lg:top-[40%] lg:-right-28 size-14 border-0"
                iconClassName="size-8 text-black"
              />
            </div>
          </Carousel>
        </div>
      </div>
      <img
        src="/images/fg-pattern.svg"
        className="opacity-10  absolute md:bottom-0 md:-left-[580px] -z-0 -bottom-[200px] -left-[420px] max-md:size-[750px] max-sm:-left-[60%] max-sm:-bottom-[60%]"
        width={1000}
        height={1000}
        alt="fg-pattern"
      />
    </section>
  );
};

export default BrandsSection;
