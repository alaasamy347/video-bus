"use client";

import { Button } from "@/components/ui/button";
import { m, useScroll, useTransform } from "framer-motion";
import { CategoryType } from "@/types";
import NextImage from "@/components/global/NextImage";
import Link from "next/link";

type Props = {
  aboutSection: CategoryType;
};

const AboutSection = ({ aboutSection }: Props) => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, 80]);

  return (
    <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid md:grid-cols-2 gap-4 md:gap-8 xl:gap-20 md:items-center">
        <m.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <m.h1
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="block text-3xl font-bold text-third sm:text-4xl lg:text-5xl lg:leading-tight"
          >
            {aboutSection.Name}
            <m.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="text-secondary"
            >
              {aboutSection.DescriptionShort}
            </m.span>
          </m.h1>

          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-3 text-lg text-third"
            dangerouslySetInnerHTML={{ __html: aboutSection.DescriptionLong }}
          />

          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-7 grid gap-3 w-full sm:inline-flex"
          >
            <Button asChild className="my-2 md:my-4">
              <Link className="capitalize" href="#">
                {aboutSection.Link1}
              </Link>
            </Button>
          </m.div>
        </m.div>

        <m.div
          className="relative py-4 ms-4"
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          style={{ y }}
        >
          <m.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            whileHover={{ scale: 1.02 }}
          >
            <NextImage
              className="w-full object-cover h-[500px] rounded-md"
              width="400"
              height="900"
              src={aboutSection.ImageUrl || ""}
              alt={aboutSection.Name}
            />
          </m.div>
        </m.div>
      </div>
    </div>
  );
};

export default AboutSection;
