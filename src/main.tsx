import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./styles.css";
import HomePage from "./pages/HomePage";
import PreventivoPage from "./pages/PreventivoPage";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/preventivo" element={<PreventivoPage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
