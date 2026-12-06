/** Development / production server. The app is a static SPA; all paths serve index.html. */
import { serve } from "bun";
import index from "./index.html";

const server = serve({
  routes: {
    "/*": index,
  },
  development: process.env.NODE_ENV !== "production" && {
    hmr: true,
    console: true,
  },
});

console.log(`QFT primer running at ${server.url}`);
