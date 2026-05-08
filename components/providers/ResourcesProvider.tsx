import { NextIntlClientProvider } from "next-intl";

export default function ResourcesProvider(props: any) {
  const { locale, timeZone, now, ...rest } = props;

  return (
    <NextIntlClientProvider
      // Define non-serializable props here
      defaultTranslationValues={{
        i: (text) => <i>{text}</i>,
      }}
      locale={locale}
      timeZone={timeZone}
      now={now}
      {...rest}
    />
  );
}
