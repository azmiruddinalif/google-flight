import { setGlobalHeaders } from "@service/apiFetch";
import React, { createContext, useContext, useEffect } from "react";

interface GlobalHeaderProviderProps {
  children: React.ReactNode;
}

const GlobalHeaderContext = createContext(undefined);

export const GlobalHeaderProvider: React.FC<GlobalHeaderProviderProps> = ({
  children,
}) => {
  useEffect(() => {
    if (typeof window !== "undefined") {
      setGlobalHeaders({
        "x-rapidapi-key": import.meta.env.VITE_RAPIDAPI_KEY!,
        "x-rapidapi-host": "sky-scrapper.p.rapidapi.com",
      });
    }
  }, []);

  return (
    <GlobalHeaderContext.Provider value={undefined}>
      {children}
    </GlobalHeaderContext.Provider>
  );
};

export const useGlobalHeader = () => useContext(GlobalHeaderContext);
