/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/analyze',
        destination: process.env.FLASK_API_ANALYZE_URL ?? 'http://localhost:5000/api/analyze',
      },
    ]
  },
}

module.exports = nextConfig
