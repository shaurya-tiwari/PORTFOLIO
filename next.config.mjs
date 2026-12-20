/** @type {import('next').NextConfig} */
const nextConfig = {
  // ✅ SEO Fix: Ensure consistent trailing slash behavior.
  // Google was seeing both /path and /path/ as separate URLs — this unifies them.
  trailingSlash: false,

  images: {
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/sdb7qfxr/**",
      },
    ],
  },
}

export default nextConfig