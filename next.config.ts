import type { NextConfig } from "next";
import { initOpenNextCloudflare } from "@opennextjs/cloudflare";

initOpenNextCloudflare();

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
