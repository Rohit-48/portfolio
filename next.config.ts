import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  // Enable MDX file extensions
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  // Set turbopack root to silence workspace warning
  turbopack: {
    root: process.cwd(),
  },
  async redirects() {
    return [
      { source: "/llm.txt", destination: "/llms.txt", permanent: true },
      { source: "/documents/uResume.pdf", destination: "/documents/myResume.pdf", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.scdn.co",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
      },
    ],
  },
};

const withMDX = createMDX({
  // Add markdown plugins here if needed later
});

export default withMDX(nextConfig);