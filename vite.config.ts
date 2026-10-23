import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, loadEnv } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";
import routes from "./app/routes";
import vercelConfig from "./vercel.json";

const SHORT_LINK_PATTERN = `^${vercelConfig.rewrites[0].source}(?:\\?.*)?$`;

for (const { path } of await routes) {
  const firstSegment = path?.split("/")[0];
  if (firstSegment && new RegExp(SHORT_LINK_PATTERN).test(`/${firstSegment}`)) {
    throw new Error(
      `Route "/${path}" would be treated as a short link. Add "${firstSegment}" to the reserved words in vercel.json and in the API's config/validators.js.`
    );
  }
}

export default defineConfig(({ mode, command }) => {
  const env = loadEnv(mode, process.cwd());
  const { VITE_NODE_URI } = env;
  const missing = ["VITE_NODE_URI", "VITE_SITE_URL"].filter(
    (name) => !env[name]
  );

  if (command === "build" && missing.length > 0) {
    throw new Error(
      `Missing environment variables: ${missing.join(", ")}. Set them before building.`
    );
  }

  return {
    plugins: [tailwindcss(), reactRouter(), tsconfigPaths()],
    server: {
      proxy: VITE_NODE_URI
        ? {
            [SHORT_LINK_PATTERN]: {
              target: VITE_NODE_URI,
              changeOrigin: true,
              rewrite: (path) => `/api${path}`,
            },
          }
        : undefined,
    },
  };
});
