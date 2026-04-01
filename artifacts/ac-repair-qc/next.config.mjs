/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  distDir: 'dist/public',
  trailingSlash: false,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
