import { Route, Routes } from "react-router-dom";

import PCI_Standards from "./PCI DSS/PCI_DSS";
import GIS_standards from "./ISO 27001/ISO_27001";
import Regulatory_audits from "./Regulatory Audits/Regulatory_audits";
import SOC from "./SOC/SOC";
import Privacy_regulations from "./Privacy_regulations/Privacy_regulations";


export default function Compliance(){
    return (
        <Routes>
            <Route path="/pci-dss" element={<PCI_Standards />} />
            <Route path="/iso-27001" element={<GIS_standards />} />
            <Route path="/soc" element={<SOC/>}/>
            <Route path="/privacy" element={<Privacy_regulations/> } />
            <Route path="/regulatory-audits" element={<Regulatory_audits/> } />
        </Routes>
    )
}