import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/products/forge", destination: "/products/websites", permanent: true },
      { source: "/en/products/forge", destination: "/en/products/websites", permanent: true },
      {
        source: "/",
        has: [{ type: "cookie", key: "bera-language", value: "en" }],
        destination: "/en",
        permanent: false,
      },
    ];
  },
};
export default config;
