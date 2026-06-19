import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [
    react({
      jsxRuntime: "automatic"
    })
  ],

  build: {
    lib: {
        entry: "./src/Icon.jsx",
        formats: ["es"],
        fileName: () => "index.js"
    },

    rollupOptions: {
        external: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react/jsx-dev-runtime"
        ]
    },

    cssCodeSplit: false,
    target:"esnext"
    }
});