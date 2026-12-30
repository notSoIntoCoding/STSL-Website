import { Route, Routes } from "react-router-dom";
import CSR from "./CSR/CSR.jsx";
import AnalystRelation from "./AnalystRelation/AnalystRelation.jsx";
import AnnualReports from "./AnnualReports/AnnualReports.jsx";
import PurposeAndValues from "./Purpose&Value/Purpose&Value.jsx";
import ContactUs from "./ContactUs/ContactUs.jsx";
import CareersPage from "./Career/Career.jsx";

export default function About() {
    return (
        <Routes>
            <Route path="/contact-us"            element={<ContactUs/> } />
            <Route path="/CSR"                   element={ <CSR/>} />
            <Route path="/analystRelation"       element={ <AnalystRelation/>} />
            <Route path="/annualReports"         element={ <AnnualReports/>} />
            <Route path="/purpose&value"         element={<PurposeAndValues />} />
            <Route path="/careers"                element={<CareersPage/> } />
        </Routes>
    );
}