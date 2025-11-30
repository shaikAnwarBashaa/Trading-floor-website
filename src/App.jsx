
import React from "react";
import { Routes, Route } from "react-router-dom";
import TopNavbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import ServicesIndex from "./pages/services/ServicesIndex";
import EquityTrading from "./pages/services/EquityTrading";
import CommodityTrading from "./pages/services/CommodityTrading";
import DerivativeTrading from "./pages/services/DerivativeTrading";
import NotFound from "./pages/NotFound";
import Pricing from "./pages/Pricing";
import Performance from "./pages/Performance";

import Analysis from "./pages/Analysis";
import IndexOption from "./pages/analysis/IndexOption";
import EquityAnalysis from "./pages/analysis/EquityAnalysis";
import CommodityAnalysis from "./pages/analysis/CommodityAnalysis";
import Policies from "./pages/Policies";
import Contact from "./pages/Contact";
export default function App() {
  return (
    <>
      <TopNavbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />



 {/* Analysis parent page */}
 <Route path="/analysis" element={<Analysis />} />
        {/* Analysis sub-pages */}
        <Route path="/analysis/index-option" element={<IndexOption />} />
        <Route path="/analysis/equity" element={<EquityAnalysis />} />
        <Route path="/analysis/commodity" element={<CommodityAnalysis />} />




        {/* Services routes */}
        <Route path="/services" element={<ServicesIndex />} />
        <Route path="/services/equity" element={<EquityTrading />} />
        <Route path="/services/commodity" element={<CommodityTrading />} />
        <Route path="/services/derivative" element={<DerivativeTrading />} />
        <Route path="/services/equity" element={<EquityTrading />} />
        <Route path="/services/commodity" element={<CommodityTrading />} />
        <Route path="/services/derivative" element={<DerivativeTrading />} />

        <Route path="/pricing" element={<Pricing />} />

        <Route path="/performance" element={<Performance />} />
        <Route path="/policies" element={<Policies />} />
        <Route path="/contact" element={<Contact />} />


        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </>
  );
}


