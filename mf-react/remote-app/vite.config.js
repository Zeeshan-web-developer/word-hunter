import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "remote_app",   // ✅ remote name
      filename: "remoteEntry.js",

      exposes: {
        "./Routes": "./src/App.jsx",   // expose routes
      },

      shared: {
        react: {
          singleton: true,
          eager: true,
        },
        "react-dom": {
          singleton: true,
          eager: true,
        },
        "react-router-dom": {
          singleton: true,
          eager: true,
        },
      },
    }),
  ],

  build: {
    modulePreload: false,
    target: "esnext",
    minify: false,
    cssCodeSplit: false,
  },

  preview: {
    port: 4000,        // ✅ remote runs on 4000
    strictPort: true,
  },

  server: {
    port: 4000,        // ✅ dev server (not devServer in Vite)
    strictPort: true,
  },
});
