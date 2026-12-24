import { createRoot } from "react-dom/client";
import "@fontsource-variable/manrope";
import "@fontsource-variable/space-grotesk";
import "./style.css";
import { App } from "./app";
createRoot(document.getElementById("root")!).render(<App />);
