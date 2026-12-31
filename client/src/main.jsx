import "@fontsource/noto-sans-devanagari/400.css";
import "@fontsource/noto-sans-devanagari/500.css";
import "@fontsource/noto-sans-devanagari/700.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "@fontsource-variable/plus-jakarta-sans";
import "./index.css";
import "./storefront-glass.css";
import "./button-hover.css";
import "./motion-enhancements.css";
import "./website-theme.css";
import "./admin-polish.css";
import "./frosted-subscriptions.css";
import "./website-entrance.css";
import "./advanced-website-design.css";
import "./advanced-design-editor.css";
import "./scroll-performance.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
