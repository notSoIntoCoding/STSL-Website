import { Routes, Route } from "react-router-dom";

import CaseStudies from "./CaseStudies/CaseStudies";
import ThreatIntelligence from "./ThreatIntelligence/ThreatIntelligence";
import Compliance from "./Compliance&RiskGoverance/Compliance";
import ReseachWhitePapers from "./Research&WhitePapers/ResearchWhitePapers";
import MediaPress from "./Media&Press/MediaPress";
import Benchmarks from "./Tools&Benchmarks/Tools";

export default function Insights() {
  return (
    <div>
      <Routes>
        <Route path="/threat-intelligence"    element={<ThreatIntelligence/>}></Route>
        <Route path="/compliance-risk"            element={<Compliance/>}></Route>
        <Route path="/case-studies"           element={<CaseStudies/>}></Route>
        <Route path="/research"   element={<ReseachWhitePapers/>}></Route>
        <Route path="/media"            element={<MediaPress/>}></Route>
        <Route path="/tools"            element={<Benchmarks/>}></Route>
      </Routes>
    </div>
  )
}