/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    unoptimized: true,
  },
  // Old addresses from the previous site keep working.
  async redirects() {
    return [
      { source: "/projects", destination: "/work", permanent: true },
      { source: "/experience", destination: "/about", permanent: true },
      { source: "/skills", destination: "/about", permanent: true },
      { source: "/certifications", destination: "/about", permanent: true },
    ]
  },
}

export default nextConfig
