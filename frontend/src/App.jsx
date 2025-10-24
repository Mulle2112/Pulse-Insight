import { useState } from 'react'
import LandingPage from './Pages/landingpage/LandingPage'
import Dashboard from './Pages/DashboardPage/Dashborad'
import { Routes, Route } from "react-router-dom";


function App() {

  return (
    <>
        <Routes>
        <Route path="/" element={  <LandingPage />} />
         <Route path="/Dashboard" element={  <Dashboard />} />
      </Routes>
    </>
  )
}

export default App
