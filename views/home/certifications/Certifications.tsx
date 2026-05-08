"use client";

import { useState } from "react";
import NextImage from "@/components/global/NextImage";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import GlobalHeading from "@/components/global/GlobalHeading";
import { CategoryContentMediaType, CategoryType } from "@/types";

type Props = {
  certificationsSection: CategoryType;
  certificationsSectionMedia: CategoryContentMediaType[];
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

const Certifications = ({
  certificationsSection,
  certificationsSectionMedia,
}: Props) => {
  const [selectedCert, setSelectedCert] = useState<number | null>(null);

  return (
    <section className="relative w-full py-20">
      {/* Background Image */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="absolute inset-0 -z-10"
      >
        <NextImage
          src="/images/4.jpg"
          alt="Certifications Background"
          fill
          className="object-cover"
        />
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="absolute inset-0 bg-primary/40"
        />
      </motion.div>

      {/* Content */}
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto text-center mb-10 lg:mb-14 flex items-center flex-col justify-center"
        >
          <GlobalHeading
            heading={certificationsSection?.Name}
            headingClassName="text-primary text-center mb-5 lg:mb-5"
            subHeadingClassName="text-primary"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-1 text-white"
          >
            {certificationsSection?.DescriptionShort}
          </motion.p>
        </motion.div>

        {/* Certifications Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          {certificationsSectionMedia.map((cert, index) => (
            <motion.div
              key={cert.ID}
              variants={itemVariants}
              className="relative group cursor-pointer"
              onClick={() => setSelectedCert(cert.ID)}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <div className="relative aspect-[2/3] overflow-hidden rounded-xs">
                <NextImage
                  src={cert.ActualImage!}
                  alt={cert.Name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 bg-black/40 flex items-center justify-center"
                >
                  <motion.span
                    initial={{ y: 20, opacity: 0 }}
                    whileHover={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="text-white text-lg"
                  >
                    View Certificate
                  </motion.span>
                </motion.div>
              </div>
              <motion.h3
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-white text-xl mt-4"
              >
                {cert.Name}
              </motion.h3>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.button
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedCert(null)}
                className="absolute -right-16 z-10 text-white hover:text-gray-300 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <X size={32} />
              </motion.button>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className="relative aspect-[4/3] w-full"
              >
                <NextImage
                  src={
                    certificationsSectionMedia.find(
                      (c) => c.ID === selectedCert
                    )?.ActualImage || ""
                  }
                  alt="Certificate"
                  fill
                  className="object-contain"
                />
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certifications;
