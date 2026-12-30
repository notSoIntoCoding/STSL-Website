import { Route, Routes } from "react-router-dom";

import BFSI from "./BFSI/BFSI.jsx";
import HP from "./Health&Pharma/H&P.jsx";
import Technology from "./Tech/Technlogy.jsx";
import Aviation from "./Aviation/Aviation.jsx";
import Retail from "./Retail/Retail.jsx";
import OilGas from "./OilGas/OilGas.jsx";
import Education from "./Education/Education.jsx";
import Telecom from "./Telecom/Telecom.jsx";
import Manufacture from "./Manufracture/Manufracture.jsx";

export default function Industries(){
    return (
        <Routes>
            {/* Industries */}
            <Route path="/BFSI"             element={<BFSI/>} />
            <Route path="/healthcare-pharma"    element={<HP/>} />
            <Route path="/technology-ites" element={<Technology/>} />
            <Route path="/aviation-transportation"         element={<Aviation />} />
            <Route path="/retail-ecommerce"      element={<Retail />} />
            <Route path="/oil-gas"           element={<OilGas />} />
            <Route path="/higher-education-research"              element={<Education />} />
            <Route path="/manufracturing-automotive"   element={<Manufacture/> } />
            <Route path="/telecom"          element={<Telecom/> } />
        </Routes>
    );
}