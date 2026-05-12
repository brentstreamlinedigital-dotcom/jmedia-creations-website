import type { OpenNextConfig } from "@opennextjs/cloudflare";

const config: OpenNextConfig = {
  default: {
    runtime: "edge",
  },
  // The name here should match the Cloudflare project name
  name: "jmedia-creations-website",
};

export default config;
