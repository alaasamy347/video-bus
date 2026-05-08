import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumbs";
import { CategoryContentType, CategoryType } from "@/types";
import React from "react";
import { ProjectItem } from "../home/projects/ProjectItem";

type Props = {
  projectsSection: CategoryType;
  projectsContent: CategoryContentType[];
};

const ProjectPageView = ({ projectsSection, projectsContent }: Props) => {
  return (
    <div className="w-full">
      <div
        className="bg-center bg-cover w-full py-10 relative h-[40vh] after:bg-primary/50 after:absolute after:inset-0 after:z-0"
        style={{ backgroundImage: `url('${projectsSection?.ImageUrl}')` }}
      >
        <div className="mx-auto container px-4 md:pl-10 z-10 absolute">
          {/* Container */}
          <div className="mx-auto pb-28 md:pb-32 pt-10 z-10">
            {/* Title */}
            <h1 className="text-white text-4xl font-bold md:text-6xl mb-5 uppercase">
              {projectsSection?.Name}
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
                      {projectsSection?.Name}
                    </BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </div>
          </div>
        </div>
      </div>
      <div className="container py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projectsContent.map((item, i) => (
            <ProjectItem key={i} data={item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectPageView;
