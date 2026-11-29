import { createContext, useContext } from "react";

export const LanguageContext = createContext(undefined);

export const useLanguage = () => useContext(LanguageContext);
