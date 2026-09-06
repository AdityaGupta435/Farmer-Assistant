import {
    createContext,
    useContext,
    useState
} from "react";

import hi from "../locales/hi";
import en from "../locales/en";


const translations = {
    hi,
    en
};


const LANGUAGE_KEY = "farmer_assistant_language";


const getInitialLanguage = () => {

    const savedLanguage =
        localStorage.getItem(LANGUAGE_KEY);

    if (
        savedLanguage === "hi" ||
        savedLanguage === "en"
    ) {
        return savedLanguage;
    }

    return "hi";
};


const LanguageContext =
    createContext(null);


export function LanguageProvider({ children }) {

    const [language, setLanguageState] =
        useState(getInitialLanguage);


    const setLanguage = (newLanguage) => {

        if (
            newLanguage !== "hi" &&
            newLanguage !== "en"
        ) {
            return;
        }


        setLanguageState(newLanguage);

        localStorage.setItem(
            LANGUAGE_KEY,
            newLanguage
        );
    };


    const t = (key) => {

        const keys = key.split(".");

        let value =
            translations[language];


        for (const item of keys) {

            value = value?.[item];

        }


        if (value !== undefined) {
            return value;
        }


        value = translations.hi;


        for (const item of keys) {

            value = value?.[item];

        }


        return value !== undefined
            ? value
            : key;
    };


    return (
        <LanguageContext.Provider
            value={{
                language,
                setLanguage,
                t
            }}
        >
            {children}
        </LanguageContext.Provider>
    );
}


export function useLanguage() {

    const context =
        useContext(LanguageContext);


    if (!context) {

        throw new Error(
            "useLanguage must be used inside LanguageProvider"
        );

    }


    return context;
}