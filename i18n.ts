import { notFound } from "next/navigation";
import { getProjectData } from "./backend/services/globalService";
import { getRequestConfig } from "next-intl/server";
import { locales } from "./config";
const fetchMessages = async () => {
  try {
    const data = await getProjectData();
    return data?.ProjectResource;
  } catch (error) {
    console.log("Error from i18n.js", error);

    return [];
  }
};

const convertResourcesToMessages = (resources: any, locale: string) => {
  if (resources?.length === 0) return {};

  const localeResources = resources?.filter(
    (item: any) => item.LanguageCode === locale
  );

  const messages = localeResources?.reduce((obj: any, item: any) => {
    return {
      ...obj,
      [item.Name]: item.Value,
    };
  }, {});

  return messages;
};

export default getRequestConfig(async ({ locale }) => {
  // Validate that the incoming `locale` parameter is valid
  if (!locales.includes(locale)) notFound();

  const resources = await fetchMessages();

  const messages = convertResourcesToMessages(resources, locale);

  return { messages };
});
