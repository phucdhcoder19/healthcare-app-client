import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import { DoctorProvider } from "../context/DoctorContext";
import { CycleProvider } from "../context/CycleContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AuthProvider>
      <DoctorProvider>
        <CycleProvider>
          <App />
        </CycleProvider>
      </DoctorProvider>
    </AuthProvider>
  </BrowserRouter>
);
