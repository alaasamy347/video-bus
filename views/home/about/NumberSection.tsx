"use client";

import { m, useScroll, useTransform, useInView, motion } from "framer-motion";
import { CategoryType } from "@/types";
import NextImage from "@/components/global/NextImage";
import { useRef, useEffect, useState } from "react";

type Props = {
  numberSection: CategoryType;
};
const useCountAnimation = (end: number, duration: number = 2) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let startTime: number;
      let animationFrame: number;

      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min(
          (currentTime - startTime) / (duration * 1000),
          1
        );
        setCount(Math.floor(progress * end));

        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate);
        }
      };

      animationFrame = requestAnimationFrame(animate);
      return () => cancelAnimationFrame(animationFrame);
    }
  }, [isInView, end, duration]);

  return { count, ref };
};

const NumberSection = ({ numberSection }: Props) => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, 80]);

  const officesCount = useCountAnimation(12);
  const colleaguesCount = useCountAnimation(300);
  const hoursCount = useCountAnimation(40);
  const timeOffCount = useCountAnimation(600);

  return (
    <div className="relative isolate overflow-hidden bg-gray-900 py-24 sm:py-28 z-10">
      <div className="absolute inset-0 bg-primary opacity-60 z-0"></div>
      <NextImage
        src={numberSection.ImageUrl!}
        alt="number-bg"
        width={1000}
        height={1000}
        className="absolute inset-0 -z-10 size-full object-cover object-right md:object-center"
      />
      <div className="mx-auto max-w-7xl px-6 lg:px-8 z-10 relative">
        <m.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-4xl lg:mx-0"
        >
          <h2 className="md:text-6xl text-3xl text-white">
            {numberSection.Name}
          </h2>
          {/* <p className="mt-8 text-lg font-medium text-pretty text-white sm:text-xl/8">
            We're more than glass installers—we're security solution providers.
            Our team combines technical skill with top-grade materials to
            deliver bulletproof glass installations and emergency repairs you
            can count on. From residential upgrades to high-security commercial
            projects, our mission is to protect what matters most with clarity
            and strength.
          </p> */}
        </m.div>
        <div className="mx-auto mt-10 max-w-2xl lg:mx-0 lg:max-w-none">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            dangerouslySetInnerHTML={{
              __html: numberSection.DescriptionLong,
            }}
          />

          {/* comment */}
          <div className="text-6xl text-3xl text-bold text-secondary absolute text-xl top-4 -top-5 p-2 mt-16 grid grid-cols-1 gap-8 sm:mt-20 sm:grid-cols-2 lg:grid-cols-4 hidden"></div>
        </div>
      </div>
    </div>
  );
};

export default NumberSection;
