import { createContext, useContext, ReactNode } from "react";

interface DataContextType {
  socialMedias?: any;
  projectConfig?: any;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error("useData must be used within a DataProvider");
  }
  return context;
};
type DataProviderProps = {
  children: ReactNode;
  data?: {
    _ProjectConfiguration?: any;
    SocialMedia?: any;
  };
};

export default function DataProvider({
  children,
  data = {},
}: DataProviderProps) {
  const projectConfig = data?._ProjectConfiguration;
  const socialMedias = data?.SocialMedia;

  return (
    <DataContext.Provider value={{ socialMedias, projectConfig }}>
      {children}
    </DataContext.Provider>
  );
}
