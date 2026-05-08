import {
  contactInfoResources,
  footerResources,
  headerResources,
} from "@/types/resources";
import Footer from "./footer/Footer";
import ScrollToTop from "../global/ScrollToTop";
import { DesktopHeader } from "./header/DesktopHeader";

type Props = {
  children: React.ReactNode;
  locale: string;
  headerResources: headerResources;
  footerResources: footerResources;
  contactUsInfo: contactInfoResources[];
  lang: string;
};

export default function MainLayout(props: Props) {
  const {
    children,
    locale,
    headerResources,
    footerResources,
    contactUsInfo,
    lang,
  } = props;

  return (
    <>
      <DesktopHeader
        lang={lang}
        contactUsInfo={contactUsInfo}
        headerResources={headerResources}
        // socialMedia={socialMedia}
      />

      <main className="flex flex-col flex-grow w-full">{children}</main>
      <ScrollToTop />
      <Footer
        contactUsInfo={contactUsInfo}
        locale={locale}
        // socialMedia={socialMedia}
        footerResources={footerResources}
      />
    </>
  );
}
