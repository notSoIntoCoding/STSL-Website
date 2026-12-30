import Hero from "../home/Hero/Hero.jsx";  
import Verticals from "../home/Verticals/Verticals.jsx"  
import Values from "../home/Values/Values.jsx";
import MarqueeGallery from "../home/MarqueeGallery/MarqueeGallery.jsx"
import IntelDisplay from "./Research/IntelDisplay.jsx";
import EmergeRisk from "./EmergRisk/EmergerRisk.jsx";
import ChatWidget from "./ChatbotFE/ChatBot.jsx";


export default function Home() {
    return (
        <>
            <Hero/>
            <Verticals/>
            <Values />
            <EmergeRisk/>
            <IntelDisplay/>
            <MarqueeGallery />
            <ChatWidget/>
        </>
    );
}