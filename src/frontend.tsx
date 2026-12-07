/** Entry point: mounts the app (with HMR support in development). */
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Router } from "wouter";
import { App } from "./app/App";
import { basePath } from "./app/base";
import { prefetchChapters } from "../content/site";
import "katex/dist/katex.min.css";
import "mafs/core.css";
import "./index.css";

const elem = document.getElementById("root")!;
const app = (
  <StrictMode>
    <Router base={basePath}>
      <App />
    </Router>
  </StrictMode>
);

if (import.meta.hot) {
  (import.meta.hot.data.root ??= createRoot(elem)).render(app);
} else {
  createRoot(elem).render(app);
}

// Start downloading the chapters now; the browser fetches them in the background.
void prefetchChapters(location.pathname);
