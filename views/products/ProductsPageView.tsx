"use client";

import React from "react";
import { CategoryContentType, CategoryType } from "@/types";
import GlobalHeading from "@/components/global/GlobalHeading";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumbs";

const ProductsPageView = ({
  productsSection,
  productsContent,
}: {
  productsSection: CategoryType;
  productsContent: CategoryContentType[];
}) => {
  // Get unique source1 values from products
  const sources = React.useMemo(() => {
    const sourceSet = new Set<string>();
    productsContent.forEach((product) => {
      if (product.Source1) {
        sourceSet.add(product.Source1);
      }
    });
    return ["All", ...Array.from(sourceSet).sort()];
  }, [productsContent]);

  const [activeSource, setActiveSource] = React.useState("All");

  // Filter products based on active source
  const filteredProducts = React.useMemo(() => {
    if (activeSource === "All") return productsContent;
    return productsContent.filter(
      (product) => product.Source1 === activeSource
    );
  }, [productsContent, activeSource]);

  return (
    <div className="w-full">
      <div
        className="bg-center bg-cover w-full py-10 relative h-[40vh] after:bg-primary/50 after:absolute after:inset-0 after:z-0"
        style={{ backgroundImage: `url('${productsSection?.ImageUrl}')` }}
      >
        <div className="mx-auto container px-4 md:pl-10 z-10 absolute">
          {/* Container */}
          <div className="mx-auto pb-16 pt-10 z-10">
            {/* Title */}
            <h1 className="text-white text-4xl font-bold md:text-6xl mb-5 uppercase">
              {productsSection?.Name}
            </h1>
            <div className="text-white">
              <Breadcrumb>
                <BreadcrumbList className="text-white">
                  <BreadcrumbItem>
                    <BreadcrumbLink className="text-secondary" href="/">
                      Home
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage className="text-white capitalize">
                      {productsSection?.Name}
                    </BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 pt-4">
        {/* Source Tabs */}
        <div className="flex justify-center flex-wrap gap-2">
          {sources.map((source) => (
            <button
              key={source}
              className={`md:px-6 md:py-4 py-2 px-2 transition-colors md:text-sm text-xs uppercase font-poppins_semibold ${
                activeSource === source
                  ? "bg-primary text-white"
                  : "bg-gray-100 hover:bg-gray-200 text-gray-700"
              }`}
              onClick={() => setActiveSource(source)}
            >
              {source}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="relative flex flex-wrap py-4">
          {filteredProducts?.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
              className="md:w-1/3 w-full mb-10"
            >
              <div className="pl-4">
                <div className="block overflow-hidden">
                  <div className="relative h-[420px] w-full mb-20 ">
                    {item.ImageUrl && (
                      <Image
                        src={item.ImageUrl}
                        alt={item.Name}
                        fill
                        className="object-cover transition-transform duration-300 hover:scale-105"
                      />
                    )}

                    {/* Overlay info box */}
                    <Link
                      href={`/products/${item.UniqueName}`}
                      className="absolute left-0 right-0 -bottom-20 z-10 px-0 pb-0 w-3/4"
                    >
                      <motion.div
                        className="relative bg-primary px-6 py-8 shadow-lg overflow-hidden group"
                        whileHover={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <div className="absolute inset-0 bg-secondary transform translate-x-full transition-transform duration-300 group-hover:translate-x-0 z-10"></div>
                        <div className="relative z-10">
                          <h3 className="text-xl md:text-2xl font-texas uppercase font-extrabold text-white group-hover:text-primary mb-4 leading-tight">
                            {item.Name}
                          </h3>
                          <div className="md:text-base text-sm text-white mb-4 group-hover:text-primary line-clamp-4">
                            {item.DescriptionShort}
                          </div>
                          <div>
                            <div className="flex items-center">
                              <div className="flex items-center gap-2">
                                <h4 className="text-secondary group-hover:text-primary">
                                  Read more
                                </h4>
                                <svg
                                  className="h-2 group-hover:fill-primary fill-secondary group-hover:pl-1 transition-all"
                                  viewBox="0 0 492.004 492.004"
                                  stroke="currentColor"
                                >
                                  <g>
                                    <path
                                      d="M382.678 226.804 163.73 7.86C158.666 2.792 151.906 0 144.698 0s-13.968 2.792-19.032 7.86l-16.124 16.12c-10.492 10.504-10.492 27.576 0 38.064L293.398 245.9l-184.06 184.06c-5.064 5.068-7.86 11.824-7.86 19.028 0 7.212 2.796 13.968 7.86 19.04l16.124 16.116c5.068 5.068 11.824 7.86 19.032 7.86s13.968-2.792 19.032-7.86L382.678 265c5.076-5.084 7.864-11.872 7.848-19.088.016-7.244-2.772-14.028-7.848-19.108z"
                                      opacity="1"
                                    ></path>
                                  </g>
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductsPageView;
