/** @type {import('next').NextConfig} */
const nextConfig = {
  agentRules: false,
  output: "export",
  // /products/ → out/products/index.html, so GitHub Pages serves every page directly.
  trailingSlash: true,
  // Dev-only badge: keep it away from the bottom-left robot while developing.
  devIndicators: { position: "top-right" },
  images: {
    unoptimized: true
  }
};

export default nextConfig;
