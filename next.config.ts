import type { NextConfig } from "next";

const config: NextConfig = {
  images: {remotePatterns: [{protocol: "https", hostname: "cf.shopee.vn", pathname: "/file/**"}]},
  agentRules: false,
  experimental: {cpus: 2, agentUpgrade: false},
};
export default config;
