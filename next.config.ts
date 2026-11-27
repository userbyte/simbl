import type { NextConfig } from "next";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const json = require("./package.json");

const nextConfig: NextConfig = {
  /* config options here */
  output: "standalone",
  publicRuntimeConfig: {
    version: json.version,
  },
  async headers() {
    return [
      {
        // matching all API routes
        source: "/api/:path*",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" }, // probably should secure this more lol
        ],
      },
    ];
  },
};

export default nextConfig;
