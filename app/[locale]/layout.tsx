import {
  getContactInfo,
  getPageSeo,
  getProjectData,
} from "@/backend/services/globalService";
import GlobalProvider from "@/components/providers/GlobalProvider";
import { default_locale, locales } from "@/config";
import {
  poppins_regular,
  poppins_medium,
  poppins_semibold,
  poppins_bold,
  poppins_extrabold,
} from "@/lib/fonts";
import { cn } from "@/lib/utils";
import { getCountryAndLang } from "@/utils/utils";
import {
  getMessages,
  getNow,
  getTimeZone,
  getTranslations,
} from "next-intl/server";
import "@/styles/globals.css";
import { Toaster } from "@/components/ui/sonner";
import { footerResources, headerResources } from "@/types/resources";
import { Metadata } from "next";
import { SeoPagesNames } from "@/constants";
import MainLayout from "@/components/layout/MainLayout";

export async function generateMetadata({
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}): Promise<Metadata> {
  const metaData = await getPageSeo(locale, SeoPagesNames["WebsiteGlobalSeo"]);

  return {
    title: {
      template: `${metaData?.PageTitle} | %s`,
      default: metaData?.PageTitle,
    },
    description: metaData?.PageDescription,
    keywords: metaData?.PageKeywords,
    openGraph: {
      title: metaData?.OGtitle,
      description: metaData?.OGdescription || "",
      type: "website",
      images: metaData?.OGimage
        ? [{ url: metaData.OGimage, width: 32, height: 32 }]
        : undefined,
      url: `/`,
    },
    twitter: {
      title: metaData?.Twittertitle || metaData.PageTitle,
      description: metaData?.Twitterdescription || metaData?.PageDescription,
      images: metaData?.Twitterimage || metaData?.OGimage,
    },
  };
}

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const contactUsInfo = await getContactInfo(locale);

  const { lang } = getCountryAndLang(locale);
  const [messages, timeZone, now] = await Promise.all([
    getMessages(),
    getTimeZone(),
    getNow(),
  ]);

  const projectData = await getProjectData();
  delete projectData.ProjectResource;

  const providersData = {
    locale,
    projectData,
    messages,
    now,
    timeZone,
  };
  const t = await getTranslations();
  const headerResources: headerResources = {
    aboutUs: t("aboutUs"),
    products: t("products"),
    services: t("services"),
    projects: t("projects"),
    news: t("news"),
    contactUs: t("contactUs"),
  };
  const footerResources: footerResources = {
    aboutUs: t("aboutUs"),
    products: t("products"),
    projects: t("projects"),
    contactUs: t("contactUs"),
    News: t("News"),
    services: t("services"),
    FollowUs: t("FollowUs"),
    Explore: t("Explore"),
    OtherLinks: t("OtherLinks"),
    joinOurNewsLetter: t("joinOurNewsLetter"),
    enterYour: t("enterYour"),
    Subject: t("Subject"),
    Subscribe: t("Subscribe"),
    emailAlreadySubscribed: t("emailAlreadySubscribed"),
    subscribedSuccessfully: t("subscribedSuccessfully"),
    invalidEmail: t("invalidEmail"),
    Email: t("Email"),
    isRequired: t("isRequired"),
    allRightsReserved: t("allRightsReserved"),
    PSdigital: t("PSdigital"),
    GetInTouch: t("GetInTouch"),
  };

  return (
    <html
      lang={locales.includes(lang) ? lang : default_locale}
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <body
        className={cn(
          "min-h-screen flex flex-col justify-between",
          poppins_regular.variable,
          poppins_medium.variable,
          poppins_semibold.variable,
          poppins_bold.variable,
          poppins_extrabold.variable
        )}
      >
        <GlobalProvider data={providersData}>
          <MainLayout
            locale={locale}
            lang={lang}
            headerResources={headerResources}
            footerResources={footerResources}
            contactUsInfo={contactUsInfo}
          >
            {children}
          </MainLayout>
        </GlobalProvider>
        <Toaster
          position={locale === "ar" ? "top-left" : "top-right"}
          dir={locale === "ar" ? "rtl" : "ltr"}
          closeButton
          offset={64}
          toastOptions={{
            duration: 5000,
            classNames: {
              error: "bg-white border-red-500 text-red-500",
              success: "bg-white border-green-500 text-green-500",
              closeButton:
                "text-primary top-2 ltr:left-auto rtl:right-auto ltr:-right-1 rtl:-left-1",
            },
            className: "top-10",
          }}
        />
      </body>
    </html>
  );
}
