/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // snjain.tech/ and www.snjain.tech/ → the 3D mission
      { source: "/", destination: "/sambhav/mission.html", permanent: false },
      // /sambhav is now the 3D mission (static files in public/sambhav/)
      { source: "/sambhav", destination: "/sambhav/mission.html", permanent: false },
    ];
  },
};

export default nextConfig;
