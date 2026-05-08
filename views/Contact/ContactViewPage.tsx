"use client";
import GlobalHeading from "@/components/global/GlobalHeading";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumbs";
import { Button } from "@/components/ui/button";
import { domAnimation, LazyMotion } from "framer-motion";
import React from "react";
import ContactForm from "./ContactForm";
import { CategoryType } from "@/types";
import { contactPageResources } from "@/types/resources";

type Props = {
  data: CategoryType;
  resources: contactPageResources;
};

const ContactViewPage = ({ data, resources }: Props) => {
  return (
    <LazyMotion features={domAnimation}>
      <section className="bg-white">
        <div className="mx-auto max-w-7xl py-12 ">
          <div className="lg:flex lg:-mx-6">
            <div className="lg:w-1/2 lg:mx-6">
              <div className="p-4">
                <GlobalHeading
                  heading={data?.Name}
                  headingClassName="text-primary"
                />
                <Breadcrumb>
                  <BreadcrumbList className="text-primary">
                    <BreadcrumbItem>
                      <BreadcrumbLink className="hover:text-secondary" href="/">
                        {resources["Home"]}
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbPage className="text-primary">
                        {data?.Name}
                      </BreadcrumbPage>
                    </BreadcrumbItem>
                  </BreadcrumbList>
                </Breadcrumb>
              </div>

              <div
                dangerouslySetInnerHTML={{ __html: data?.DescriptionLong }}
              ></div>
              <div className="mx-2 mx-10 space-y-4 hidden" />
            </div>

            <div className="lg:w-1/2 lg:mx-6 ">
              <div className="w-full px-8 py-10 mx-auto overflow-hidden bg-primary/10 rounded-3xl shadow-2xl dark:bg-gray-900 lg:max-w-xl">
                <h1 className="text-2xl text-primary">
                  {resources["fillTheForm"]}
                </h1>
                <ContactForm titlesData={data} resources={resources} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </LazyMotion>
  );
};

export default ContactViewPage;
