import { Route, Routes } from "react-router-dom"

import Hardening from "./Cloud & Infrastructure Hardening/Hardening"
import CyberStratergy from "./Cyber Strategy & GRC Engineering/CyberStrategy&GRCengineering"
import EmergingTech from "./Specialized & Emerging Tech Security/EmergingTech"
import IncidentResponse from "./Incident Response & Managed SOC/IncidentResponse&SOC"
import DPP from "./Data Privacy & Protection/DPP"
import Testing_VAPT from "./Security Testing & VAPT/Testing&VAPT"


export default function Services() {
    return (
        <div>
            <Routes>
                <Route path="/cloud-infrastructure-security" element={<Hardening/> } />
                <Route path="/cyber-strategy-grc" element={<CyberStratergy/> } />
                <Route path="/incident-response-managed-security" element={<IncidentResponse />} />
                <Route path="/security-testing-vapt" element={<Testing_VAPT/> } />
                <Route path="/data-privacy-protection" element={<DPP/> } />
                <Route path="/emerging-technology-security" element={<EmergingTech/> } />
            </Routes>
        </div>
    )
}