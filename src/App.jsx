import React from "react";
import { Router, Routes, Route, Link } from "react-router-dom";
import LandingPage from "./LandingPage";
import AuthPage from "./AuthPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/auth" element={<AuthPage />} />
    </Routes>
  );
}
