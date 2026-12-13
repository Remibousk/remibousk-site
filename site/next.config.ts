import type { NextConfig } from "next";
import { withDialKit } from "dialkit/next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default withDialKit(nextConfig);
