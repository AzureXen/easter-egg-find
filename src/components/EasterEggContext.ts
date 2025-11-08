import { createContext, useContext } from "react";

export const STORAGE_KEY = "foundEasterEggs";

export interface EasterEggContextType {
    foundEggs: number[];
    markEggFound: (id: number) => void;
    resetEggs: () => void;
    TOTAL_EGGS: number;
}

export const EasterEggContext = createContext<EasterEggContextType | null>(null);

export const useEasterEggs = () => {
    const context = useContext(EasterEggContext);
    if (!context) {
        throw new Error("useEasterEggs must be used within EasterEggProvider");
    }
    return context;
};
