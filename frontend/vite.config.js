import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),

    VitePWA({
      registerType: "autoUpdate",

      includeAssets: ["favicon.svg"],

      manifest: {
        name: "किसान सहायक",
        short_name: "किसान सहायक",

        description: "किसानों के लिए आसान और उपयोगी डिजिटल सहायक",

        theme_color: "#c2522e",
        background_color: "#fdf8f1",

        display: "standalone",

        start_url: "/",

        scope: "/",

        icons: [],
      },

      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,ico,woff,woff2}"],

        /*
         * Exclude large image files from precache.
         * Images are loaded on-demand rather than cached upfront.
         */
        globIgnores: ["**/*.{png,jpg,jpeg,webp,gif}"],

        /*
         * Raise the limit for any assets that pass the filter.
         */
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
      },
    }),
  ],
});

