import { getCategories, getPageSeo } from "@/backend/services/globalService";
import { bannersNames, SeoPagesNames, websiteApiPages } from "@/constants";
import { CategoryType } from "@/types";
import { contactPageResources } from "@/types/resources";

import ContactViewPage from "@/views/Contact/ContactViewPage";

import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
type Props = {
  params: {
    locale: string;
  };
};

export async function generateMetadata({
  params: { locale },
}: Props): Promise<Metadata> {
  const metaData = await getPageSeo(locale, SeoPagesNames["ContactPage"]);

  return {
    title: metaData?.PageTitle,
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

const Page = async ({ params: { locale } }: Props) => {
  const contactUsData = await getCategories(
    websiteApiPages["contactUs"],
    locale
  );

  const t = await getTranslations();
  const resources: contactPageResources = {
    fillTheForm: t("fillTheForm"),
    Home: t("Home"),
    Name: t("Name"),
    Email: t("Email"),
    Subject: t("Subject"),
    Message: t("Message"),
    Submit: t("Submit"),
    successfullySubmitted: t("successfullySubmitted"),
    isRequired: t("isRequired"),
    enterYour: t("enterYour"),
    requiredCaptcha: t("requiredCaptcha"),
    contactUs: t("contactUs"),
  };
  return <ContactViewPage data={contactUsData[0]} resources={resources} />;
  // <ContactViewPage data={socials} resources={resources} />
};

export default Page;
