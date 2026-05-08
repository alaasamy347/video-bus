"use client";

import DataProvider from "@/contexts/DataContext";
import ResourcesProvider from "../providers/ResourcesProvider";
import React from "react";
type Props = {
  children: React.ReactNode;
  data: {
    locale: string;
    projectData: any;
    messages: any;
    now: Date;
    timeZone: string;
  };
};
export default function GlobalProvider({ children, data }: Props) {
  const { locale, projectData, messages, now, timeZone } = data;
  return (
    <ResourcesProvider
      messages={messages}
      locale={locale}
      now={now}
      timeZone={timeZone}
    >
      <DataProvider data={projectData}>{children}</DataProvider>
    </ResourcesProvider>
  );
}
