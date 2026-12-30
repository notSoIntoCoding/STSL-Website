import { Route, Routes } from "react-router-dom"
import PrivacyPage from "./PrivacyPage"
import Disclaimer from "./Disclaimer"
import TermsOfUse from "./TermsofUse"
import Cookies from "./Cookies"


export default function LegalPage() {
    return (
        <div>
            <Routes>
                <Route path="/privacypolicy" element={<PrivacyPage />} />
                <Route path="/disclaimer"    element={<Disclaimer/> } />
                <Route path="/termsOfUse"    element={<TermsOfUse/> } />
                <Route path="/cookies"       element={<Cookies/> } />
            </Routes>
        </div>
    )
}