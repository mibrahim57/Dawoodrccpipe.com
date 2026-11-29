/** @type {import('next').NextConfig} */
const nextConfig = {
  agentRules: false,
  output: "export",
  // /products/ → out/products/index.html, so GitHub Pages serves every page directly.
  trailingSlash: true,
  images: {
    unoptimized: true
  }
};

export default nextConfig;
