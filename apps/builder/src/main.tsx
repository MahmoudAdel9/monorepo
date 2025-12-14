import React from "react";
import ReactDOM from "react-dom/client";
import { AdapterProvider } from "@landing/ui/client";
import App from "./App";
import "./index.css";

// Builder uses default adapters (standard <img> elements)
// No next/image or next/font needed here
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AdapterProvider config={{}}>
      <App />
    </AdapterProvider>
  </React.StrictMode>
);
