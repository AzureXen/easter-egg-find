import "./AboutPage.css";
import EasterEgg from "../../components/EasterEgg/EasterEgg.tsx";
import {useEasterEggs} from "../../components/EasterEggContext.ts";

const AboutPage = () => {
    const { foundEggs, resetEggs, TOTAL_EGGS } = useEasterEggs();
    const showProgress = foundEggs.length > 0;
    const handleReset = () => {
        if (window.confirm("Reset all Easter eggs?")) resetEggs();
    };

    return (
        <div className="about-page">
            <h1>About This Game</h1>
            <p>There might be some hidden secrets here...</p>

            <EasterEgg id={4} position={{ top: "30%", left: "10%" }} />
            <EasterEgg id={5} position={{ top: "70%", left: "70%" }} />

            {showProgress && (
                <div className="egg-progress">
                    <div className="progress-text">
                        {foundEggs.length}/{TOTAL_EGGS} eggs found!
                    </div>
                    <div className="progress-bar">
                        <div
                            className="progress-fill"
                            style={{
                                width: `${(foundEggs.length / TOTAL_EGGS) * 100}%`,
                            }}
                        />
                    </div>
                    <button className="reset-btn" onClick={handleReset}>
                        Reset
                    </button>
                </div>
            )}
        </div>
    );
};

export default AboutPage;
