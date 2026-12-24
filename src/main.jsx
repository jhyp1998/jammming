import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
import AppContainer from "../App.container";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AppContainer />
  </StrictMode>,
);
