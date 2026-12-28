/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    // /sambhav is now the 3D mission (static files in public/sambhav/)
    return [{ source: "/sambhav", destination: "/sambhav/mission.html", permanent: false }];
  },
};

export default nextConfig;
