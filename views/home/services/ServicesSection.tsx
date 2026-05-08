"use client";

import GlobalHeading from "@/components/global/GlobalHeading";
import NextImage from "@/components/global/NextImage";
import { CategoryType } from "@/types";
import { motion } from "framer-motion";

type Props = {
  servicesSection: CategoryType;
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
    },
  },
};

const ServicesSection = ({ servicesSection }: Props) => {
  return (
    <section id="services" className="py-8 bg-white sm:py-10 lg:py-16">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center mb-10 lg:mb-14 flex items-center flex-col justify-center"
        >
          <GlobalHeading
            heading={servicesSection?.Name}
            // subHeading="news &"
            headingClassName="text-primary text-center mb-5 lg:mb-10"
            subHeadingClassName="text-primary"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-1 text-gray-600"
          >
            {servicesSection?.DescriptionShort}
          </motion.p>
        </motion.div>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          dangerouslySetInnerHTML={{ __html: servicesSection?.DescriptionLong }}
        />
      </div>
      <div className="md:px-8 lg:px-14 w-20 h-20 rounded-full bg-primary flex justify-center items-center fa-solid fa-chart-column text-3xl text-primary md:px-8 lg:px-14 md:border-l md:border-gray-200 flex flex-col justify-center items-center flex-col justify-center items-center hidden" />
    </section>
  );
};

export default ServicesSection;
