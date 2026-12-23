import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(() => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    target: "es2022",
    cssCodeSplit: true,
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, "index.html"),
        "maquina-de-lavar": path.resolve(__dirname, "maquina-de-lavar.html"),
        "lava-e-seca": path.resolve(__dirname, "lava-e-seca.html"),
        "instalacao-de-coifa": path.resolve(__dirname, "instalacao-de-coifa.html"),
        "conserto-de-coifa": path.resolve(__dirname, "conserto-de-coifa.html"),
        "lava-loucas": path.resolve(__dirname, "lava-loucas.html"),
        "coifas-comerciais": path.resolve(__dirname, "coifas-comerciais.html"),
      },
      output: {
        manualChunks: {
          vendor: ["react", "react-dom", "react-router-dom"],
          icons: ["lucide-react"],
        },
      },
    },
  },
}));
