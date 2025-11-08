
import './App.css'
import MainPage from "./pages/MainPage/MainPage.tsx";
import AboutPage from "./pages/AboutPage/AboutPage.tsx";
import {BrowserRouter, Route, Routes} from "react-router-dom";

function App() {
  return (
    <>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<MainPage/>} />
                <Route path="/about" element={<AboutPage/>} />
            </Routes>
        </BrowserRouter>
    </>
  )
}

export default App
