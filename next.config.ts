import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // The site ships its own carefully sized photography. Serving the files
    // directly also keeps local previews independent of Cloudflare Images.
    unoptimized: true,
  },
};

export default nextConfig;
