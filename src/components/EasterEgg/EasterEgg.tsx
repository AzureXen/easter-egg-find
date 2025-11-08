import React from "react";
import "./EasterEgg.css";
import { useEasterEggs } from "../EasterEggContext.ts";

interface EasterEggProps {
    id: number;
    position?: React.CSSProperties;
}

const EasterEgg: React.FC<EasterEggProps> = ({ id, position }) => {
    const { markEggFound, foundEggs } = useEasterEggs();
    const isFound = foundEggs.includes(id);


    const handleClick = () => {
        if (isFound) return;
        markEggFound(id);
    };



    return (
        <>
            <div
                className={`easter-egg ${isFound ? "found" : ""}`}
                style={position}
                onClick={handleClick}
                title={isFound ? "Already found!" : "Click me!"}
            >
                🥚
            </div>


        </>
    );
};

export default EasterEgg;
