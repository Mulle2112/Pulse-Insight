import { useState } from "react";
import LandingPage from "./Pages/landingpage/LandingPage";
import Dashboard from "./Pages/DashboardPage/Dashborad";
import { Routes, Route } from "react-router-dom";
import Report from "./Pages/ReportPage/Report";
import Shell from "./helpers/shell";
import Regulations from "./Pages/RegulationPage/Regulation";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route element={<Shell />}>
          <Route path="/News" element={<Dashboard />} />
          <Route path="/Dashboard" element={<Report />} />
          <Route path="/Regulations" element={<Regulations />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
