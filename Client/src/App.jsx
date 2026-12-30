import "./styles/globals.css";
import { Route, Routes } from "react-router-dom";
import { ThemeProvider } from "./ThemeContext.jsx";

import Navbar from "../src/components/common/navbar/Navbar.jsx";
import Footer from "../src/components/common/footer/Footer.jsx";
import TopBar from "./components/common/Topbar/TopBar.jsx"; 
import UnderConstruction from "./components/common/Under Const/UnderConstruction.jsx";

import Home from "./pages/home/home.jsx" 

import Industries from "./pages/Industries/Industries.jsx";
import Insights from "./pages/Insights/Insights.jsx"; 
import WhySecurWires from "./pages/WhySecurWires/WhySecurWires.jsx";
import LegalPage from "./legal/LegalPage.jsx";
import Compliance from "./pages/Compliance/Compliance.jsx";
import Services from "./pages/Services/Services.jsx";
import About from "./pages/About/AboutUs.jsx";

export default function App() {
  return (
    <ThemeProvider>
      <TopBar/>
      <Navbar />
      <main>
        <Routes>
          <Route path="/"                   element={<Home />} />
          <Route path="/whySecurWires/*"    element={<WhySecurWires/>} />
          <Route path="/industries/*"       element={<Industries/>} />
          <Route path="/services/*"         element={<Services/>} />
          <Route path="/compliance/*"       element={<Compliance/>} />
          <Route path="/insights/*"         element={<Insights/>}  />
          <Route path="/about/*"            element={<About />} />
          <Route path="/legal/*"            element={<LegalPage />} />
          
          <Route path="/notyetbuild" element={<UnderConstruction/> } />
        </Routes>
      </main>
      <Footer />
    </ThemeProvider>
  );
}