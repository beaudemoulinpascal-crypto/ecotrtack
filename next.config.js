/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pour déploiement FTP statique, décommentez ces lignes :
  // output: 'export',
  // trailingSlash: true,

  images: {
    // Pour export statique, décommentez cette ligne :
    // unoptimized: true,

    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'inaturalist-open-data.s3.amazonaws.com',
      },
      {
        protocol: 'https',
        hostname: 'static.inaturalist.org',
      },
    ],
  },
}

module.exports = nextConfig
