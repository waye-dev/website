import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        // NIP-05 verification: web clients need CORS, and the type must be JSON.
        source: "/.well-known/nostr.json",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Content-Type", value: "application/json" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/interest/coach",
        destination:
          "https://wayedev.notion.site/33dad5a072b680a4ba86cb168a8810e8",
        permanent: false,
      },
      {
        source: "/initiatives/permissionless-paths",
        destination: "/initiatives/permissionless-paths/research-report",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
