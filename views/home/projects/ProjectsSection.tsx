"use client";

import GlobalHeading from "@/components/global/GlobalHeading";
import { m } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { CategoryContentType, CategoryType } from "@/types";
import { ProjectItem } from "./ProjectItem";
import { Button } from "@/components/ui/button";
import Link from "next/link";

type Props = {
  projectsSection: CategoryType;
  projectsContent: CategoryContentType[];
};

const ProjectsSection = ({ projectsSection, projectsContent }: Props) => {
  return (
    <div className="bg-secondary/10">
      <div className="max-w-screen-xl mx-auto p-5 sm:p-10 md:p-16">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto text-center mb-10 lg:mb-14 flex items-center flex-col justify-center"
        >
          <GlobalHeading
            heading={projectsSection?.Name}
            // subHeading="news &"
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
            {projectsSection.DescriptionShort}
          </m.p>
        </m.div>

        <div className="">
          <Carousel className="relative w-full">
            <CarouselContent className="">
              {projectsContent?.map((item, i) => (
                <CarouselItem key={i} className="md:basis-1/2 lg:basis-1/3 p-4">
                  <m.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                  >
                    <ProjectItem data={item} />
                  </m.div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center lg:justify-end items-center gap-5 mt-6 lg:pr-20">
              <m.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <CarouselPrevious
                  className="relative left-0 right-0 top-0 translate-y-0 -translate-x-0"
                  iconClassName="size-6 text-black"
                />
              </m.div>
              <m.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <CarouselNext
                  className="relative left-0 right-0 top-0 translate-y-0 -translate-x-0"
                  iconClassName="size-6 text-black"
                />
              </m.div>
            </div>
          </Carousel>
          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-7 text-center w-full sm:inline-flex justify-center"
          >
            <Button asChild className="my-2 md:my-4">
              <Link className="capitalize" href="#">
                {projectsSection.Link1}
              </Link>
            </Button>
          </m.div>
        </div>
      </div>
    </div>
  );
};

export default ProjectsSection;
