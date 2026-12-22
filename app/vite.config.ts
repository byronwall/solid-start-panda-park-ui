import { solidStart } from "@solidjs/start/config";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";
import lucidePreprocess from "vite-plugin-lucide-preprocess";

// "/tools", "tools" and "/tools/" all mean "/tools/". Unset means "/".
const base = `/${process.env.BASE_PATH ?? ""}/`.replace(/\/+/g, "/");

export default defineConfig({
  base,
  resolve: { tsconfigPaths: true },
  // Vite reads neither PORT nor HOST, and its own default port is 5173.
  server: {
    port: Number(process.env.PORT) || 3000,
    host: process.env.HOST,
    strictPort: Boolean(process.env.PORT),
  },
  optimizeDeps: {
    // Scan every route before the dev server answers. Otherwise Vite finds a
    // route's packages on its first visit, bundles again, and reloads the page.
    entries: ["src/routes/**/*.tsx", "src/app.tsx"],
    // solid-markdown needs the first two. Plugins add the last, so the scan
    // cannot see it.
    include: [
      "solid-markdown > micromark",
      "solid-markdown > unified",
      "@solidjs/start/fns/client",
    ],
  },
  plugins: [
    lucidePreprocess(),
    // solidStart registers the middleware. A file in src/ alone does nothing.
    solidStart({ middleware: "./src/middleware.ts" }),
    nitro({
      preset: "node-server",
      baseURL: base,
      features: { websocket: true },
      routes: { "/ws/jobs": "./src/ws/jobs.ts" },
    }),
  ],
});
