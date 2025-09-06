import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import TeamPage from "./pages/TeamPage";
import CalculatorsPage from "./pages/CalculatorsPage";
import ResourcesPage from "./pages/ResourcesPage";
import ContactPage from "./pages/ContactPage";
import IncomeTaxCalculator from "./pages/calculators/IncomeTaxCalculator";
import EMICalculator from "./pages/calculators/EMICalculator";
import HRACalculator from "./pages/calculators/HRACalculator";
import GSTCalculator from "./pages/calculators/GSTCalculator";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navigation />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/calculators" element={<CalculatorsPage />} />
          <Route path="/calculators/income-tax" element={<IncomeTaxCalculator />} />
          <Route path="/calculators/emi" element={<EMICalculator />} />
          <Route path="/calculators/hra" element={<HRACalculator />} />
          <Route path="/calculators/gst" element={<GSTCalculator />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;