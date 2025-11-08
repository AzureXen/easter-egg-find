import React, { useState, useEffect } from "react";
import { EasterEggContext, STORAGE_KEY, type EasterEggContextType } from "./EasterEggContext";

export const EasterEggProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const TOTAL_EGGS = 6;
    const [foundEggs, setFoundEggs] = useState<number[]>([]);

    // Load from localStorage and listen for updates
    useEffect(() => {
        const loadEggs = () => {
            const savedEggs = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
            setFoundEggs(savedEggs);
        };
        loadEggs();

        // Listen for updates triggered elsewhere
        window.addEventListener("eggsUpdated", loadEggs);
        return () => window.removeEventListener("eggsUpdated", loadEggs);
    }, []);

    const markEggFound = (id: number) => {
        setFoundEggs((prev) => {
            const updated = Array.from(new Set([...prev, id]));
            localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
            window.dispatchEvent(new Event("eggsUpdated"));
            return updated;
        });
    };

    const resetEggs = () => {
        localStorage.removeItem(STORAGE_KEY);
        setFoundEggs([]);
        window.dispatchEvent(new Event("eggsUpdated"));
    };

    const contextValue: EasterEggContextType = {
        foundEggs,
        markEggFound,
        resetEggs,
        TOTAL_EGGS,
    };

    return (
        <EasterEggContext.Provider value={contextValue}>
            {children}
        </EasterEggContext.Provider>
    );
};
