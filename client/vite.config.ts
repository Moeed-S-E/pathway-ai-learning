import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

const apiProxy = process.env.CLIENT_API_PROXY_URL || "http://localhost:5000";

export default defineConfig({
  plugins: [tailwindcss(), react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: apiProxy ? {
    proxy: {
      "/api": {
        target: apiProxy,
        changeOrigin: true,
        configure: (proxy) => {
          proxy.on("error", (err: any) => {
            if (err.code === "ECONNREFUSED") return; // Silence harmless startup race condition errors
            console.log("proxy error", err);
          });
        }
      }
    }
  } : {},
});
