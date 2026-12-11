import type { NextConfig } from "next";

const config: NextConfig = {
  images: {remotePatterns: [{protocol: "https", hostname: "cf.shopee.vn", pathname: "/file/**"}]},
  experimental: {cpus: 2},
};
export default config;
