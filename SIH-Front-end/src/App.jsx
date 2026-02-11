


import { Routes, Route } from "react-router-dom";
import React from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Market from "./pages/Market";
import Weather from "./pages/Weather";
import Subsidy from "./pages/Subsidy";
import Pest from "./pages/Pest";
import Login from "./auth/Login";
import Register from "./auth/Register";
import Dashboard from "./pages/Dashboard";
import AskQuestion from "./components/AgricultureQA";
import Expert from "./pages/Expert";
import Setting from "./pages/Setting";
import History from "./pages/History";
import QnHistory from "./components/History";
import CropRecommendation from "./components/CropRecommendation";
import SchemesPage from "./pages/SchemesPage";




import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <Navbar />

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/market" element={<Market />} />
          <Route path="/season" element={<Weather />} />
          <Route path="/subsidy" element={<Subsidy />} />
          <Route path="/pest" element={<Pest />} />
          {/* <Route path="/pest" element={<Pest />} /> */}
          <Route path="/ask" element={<AskQuestion/>} />
          <Route path="/expert" element={<Expert/>} />
          <Route path="/Setting" element={<Setting/>} />
          <Route path="/History" element={<History/>} />
          <Route path="/QnHistory" element={<QnHistory/>} />
          <Route path="/CropRecommendation" element={<CropRecommendation/>} />
          <Route path="/SchemesPage" element={<SchemesPage/>} />
          
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<h1 className="p-8">404 Page Not Found</h1>} />
        </Routes>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
