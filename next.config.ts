import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/products/voice-ai", destination: "/products/echo", permanent: true },
      { source: "/en/products/voice-ai", destination: "/en/products/echo", permanent: true },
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
