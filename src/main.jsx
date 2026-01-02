import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import Context from "./Utils/Context.jsx";
import { AuthProvider } from "./Utils/AuthContext"; // Adjust path as needed

createRoot(document.getElementById("root")).render(
  <Context>
    <BrowserRouter>
      <AuthProvider>
        {/* <StrictMode> */}
        <App />
        {/* </StrictMode> */}
      </AuthProvider>
    </BrowserRouter>
  </Context>
);
