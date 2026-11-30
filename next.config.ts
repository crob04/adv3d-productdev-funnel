import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return ["adv3d-productdev-funnel-v1.vercel.app", "adv3d-productdev-funnel.vercel.app", "adv3d-productdev-funnel-crob04s-projects.vercel.app", "adv3d-productdev-funnel-git-main-crob04s-projects.vercel.app"].map((host) => ({
      source: "/:path*",
      has: [{ type: "host", value: host }],
      destination: "https://product-dev.advanc3dinc.com/:path*",
      permanent: true,
    }));
  },
};
export default nextConfig;
