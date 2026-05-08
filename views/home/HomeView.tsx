"use client";

import { LazyMotion, domAnimation } from "framer-motion";
import PartnerSection from "./partners/PartnerSection";
import {
  BannerType,
  CategoryContentMediaType,
  CategoryContentType,
  CategoryType,
} from "@/types";
import BannerSlider1 from "./banner/BannerSlider1";
import AboutSection from "./about/AboutSection";
import ServicesSection from "./services/ServicesSection";
import AnnouncementSection from "./announcement/AnnouncementSection";
import ProjectsSection from "./projects/ProjectsSection";
import ProductSection from "./products/ProductSection";
import Certifications from "./certifications/Certifications";
import NumberSection from "./about/NumberSection";

type Props = {
  banners: BannerType[];
  aboutSection: CategoryType;
  numberSection: CategoryType;
  servicesSection: CategoryType;
  patrnersSection: CategoryType;
  patrnersSectionMedia: CategoryContentMediaType[];
  projectsSection: CategoryType;
  projectsContent: CategoryContentType[];
  productsSection: CategoryType;
  productsContent: CategoryContentType[];
  newsSection: CategoryType;
  newsContent: CategoryContentType[];
  certificationsSection: CategoryType;
  certificationsSectionMedia: CategoryContentMediaType[];
};
const HomeView = (props: Props) => {
  const {
    banners,
    aboutSection,
    numberSection,
    servicesSection,
    patrnersSection,
    patrnersSectionMedia,
    projectsSection,
    projectsContent,
    productsSection,
    productsContent,
    certificationsSection,
    certificationsSectionMedia,
    newsSection,
    newsContent,
  } = props;
  return (
    <div className="w-full block">
      <LazyMotion features={domAnimation}>
        <BannerSlider1 banners={banners} />
        <AboutSection aboutSection={aboutSection} />
        <NumberSection numberSection={numberSection} />

        <ServicesSection servicesSection={servicesSection} />
        <ProductSection
          productsSection={productsSection}
          productsContent={productsContent}
        />

        <ProjectsSection
          projectsSection={projectsSection}
          projectsContent={projectsContent}
        />
        <Certifications
          certificationsSection={certificationsSection}
          certificationsSectionMedia={certificationsSectionMedia}
        />
        <AnnouncementSection
          newsContent={newsContent}
          newsSection={newsSection}
        />

        <PartnerSection
          patrnersSection={patrnersSection}
          patrnersSectionMedia={patrnersSectionMedia}
        />
      </LazyMotion>
    </div>
  );
};

export default HomeView;
