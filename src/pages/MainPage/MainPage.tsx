import "./MainPage.css";
import EasterEgg from "../../components/EasterEgg/EasterEgg.tsx";
import {useEasterEggs} from "../../components/EasterEggContext.ts";

const MainPage = () => {
    const { foundEggs, resetEggs, TOTAL_EGGS } = useEasterEggs();
    const showProgress = foundEggs.length > 0;
    const handleReset = () => {
        if (window.confirm("Reset all Easter eggs?")) resetEggs();
    };
    return (
        <div className="main-page">
            <h1 className="page-title">Welcome to the Secret Garden 🌸</h1>
            <p className="page-subtitle">
                Explore around... you might find something *egg-citing*!
            </p>

            <div className="content-area" style={{position:"relative"}}>
                <div className="card">
                    <h2>About this site</h2>
                    <p>
                        This page hides some special Easter eggs — click them when you find
                        them! Your progress will be saved across pages.
                    </p>
                </div>

                <div className="card" style={{zIndex: 200}}>
                    <h2>Fun fact</h2>
                    <p>
                        The first Easter egg in software was hidden inside the 1979 Atari
                        game *Adventure* 👾
                    </p>
                </div>
                <EasterEgg id={6} position={{ bottom: "200px", right: "600px", zIndex:"5" }} />
            </div>

            <EasterEgg id={1} position={{ top: "50px", left: "636px", scale:"0.5" }} />
            <EasterEgg id={2} position={{ bottom: "120px", left: "60px" }} />
            <EasterEgg id={3} position={{ bottom: "-15px", right: "-15px" }} />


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

export default MainPage;
