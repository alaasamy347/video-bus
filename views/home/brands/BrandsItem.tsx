"use client";

import Link from "next/link";
import { m } from "framer-motion";
// import { FirstAnimatedPattern } from "@/components/global/AnimatedPattern";
import { AnimatedCardHover } from "@/components/global/AnimatedCardHover";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import GlobalHeading from "@/components/global/GlobalHeading";

const BrandsItem = () => {
  return (
    <div className="container">
      <div className="block sm:flex flex-row flex-wrap justify-between">
        <Carousel>
          <CarouselContent>
            <CarouselItem className="basis-full md:basis-1/2 grow flex justify-center items-start flex-col">
              <GlobalHeading
                heading="Foodsgate Brands"
                subHeading="Brands"
                headingClassName="text-secondary"
                subHeadingClassName="text-secondary/40"
              />
              <m.p
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-white text-lg max-w-3xl mt-10 mx-auto"
              >
                Lorem ipsum dolor sit amet, consectet adipisicing eli sed do eiu
                sm od tempor incididunt ut abore et dolore mag aliqua. Ut enim
                ad minm eniam quis nostrud.
              </m.p>
            </CarouselItem>
            <CarouselItem className="basis-full md:basis-1/2">
              <Link href="#" className="brand_card">
                <m.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="h-full"
                >
                  <AnimatedCardHover
                    imageUrl="/images/restaurant1.jpg"
                    className="rounded-l-[50px] mx-5"
                  >
                    <h3 className="text-3xl md:text-5xl mb-5">Kimono</h3>
                    <p className="text-base md:text-xl">
                      Kimono is a stylish, urban escape for food-savvy diners,
                      serving mouthwatering modern Japanese creations.
                    </p>
                    <Button variant="link" className="mt-5 border-white">
                      View Kimono
                    </Button>
                  </AnimatedCardHover>
                </m.div>
              </Link>
            </CarouselItem>
            <CarouselItem className="basis-full md:basis-1/2">
              <Link href="#" className="brand_card">
                <m.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="h-full"
                >
                  <AnimatedCardHover
                    imageUrl="/images/tokyo2.jpg"
                    className="rounded-r-[50px] mx-5"
                  >
                    <h3 className="text-3xl md:text-5xl mb-5">Tokyo</h3>
                    <p className="text-base md:text-xl">
                      Tokyo, the first Japanese restaurant in Saudi Arabia, is a
                      top-rated fine-dining restaurant with a sophisticated
                      modern ambience.{" "}
                    </p>
                    <Button variant="link" className="mt-5 border-white">
                      View Tokyo
                    </Button>
                  </AnimatedCardHover>
                </m.div>
              </Link>
            </CarouselItem>
          </CarouselContent>
          <div className="flex justify-center items-center mt-24 gap-5">
            <CarouselPrevious
              className="static size-auto"
              iconClassName="size-16"
            />
            <CarouselNext
              className="static size-auto"
              iconClassName="size-16"
            />
          </div>
        </Carousel>

        {/* <div className="relative hidden lg:block max-w-lg pt-30 h-30 basis-3/12">
          <div className="relative h-[500px] overflow-hidden flex items-center">
            <FirstAnimatedPattern />
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default BrandsItem;
