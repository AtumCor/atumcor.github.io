import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/",
  server: {
    // Windows can reserve blocks of ports inside its dynamic range (1024-15000 on
    // the dev machine), which made the default 5173 fail with EACCES.
    port: 15173,
  },
});