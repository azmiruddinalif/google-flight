import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@pages": path.resolve(__dirname, "src/pages"),
      "@globalComponents": path.resolve(__dirname, "src/globalComponents"),
      "@images": path.resolve(__dirname, "src/assets/images"),
      "@layout": path.resolve(__dirname, "src/layout"),
      "@service": path.resolve(__dirname, "src/service"),
      "@queries": path.resolve(__dirname, "src/queries"),
      "@utils": path.resolve(__dirname, "src/utils"),
      "@hooks": path.resolve(__dirname, "src/hooks"),
    },
  },
});
