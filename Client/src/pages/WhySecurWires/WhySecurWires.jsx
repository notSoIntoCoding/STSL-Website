import { Routes, Route } from "react-router-dom"
import ValuedProp from "./ValuedProposition/ValuedProposition"
import EmergingTech from "./EmergingTech/EmergingTech"
import OurApproach from "./OurApproach/OurApproach"
import KeyEndorsements from "./KeyEndorsements/KeyEndorsements"
import FocusImpacts from "./Focus&Impacts/FocusImpacts"
import GlobalCap from "./GlobalCap/GlobalCap"

export default function WhySecurWires() {
    return (
        <div>
            <Routes>
                <Route path="/value-proposition"  element={<ValuedProp/> } />
                <Route path="/emerging-technology"      element={<EmergingTech/> } />
                <Route path="/our-approach"       element={<OurApproach/>} />
                <Route path="/key-endorsements"   element={<KeyEndorsements/> } />
                <Route path="/focus-impact"    element={<FocusImpacts/> } />
                <Route path="/global-capabilities"    element={<GlobalCap/> } />
            </Routes>
        </div>
    )
}