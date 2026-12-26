import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/dm-sans/index.css";
import "@fontsource-variable/lora/index.css";
import "@fontsource-variable/lora/wght-italic.css";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";
import api from "./services/api";
import "./styles/global.css";

// fora do modo demonstração, este código não entra no build
if (import.meta.env.MODE === "demo") {
  const { createDemoAdapter } = await import("./services/demo/adapter");
  api.defaults.adapter = createDemoAdapter();
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>
);
