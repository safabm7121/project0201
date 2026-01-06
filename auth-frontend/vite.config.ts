import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 2700, // dev server
  },
  preview: {
    port: 2700, // preview server
  },
});
