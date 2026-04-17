import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
};

module.exports = {
  allowedDevOrigins: ['192.168.66.34'],
  async rewrites() {
    return [
      {
        source: '/api/departments',
        destination: 'https://192.168.66.34:3000/api/departments', // URL внешнего API
      },
    ];
  },
}

export default nextConfig;
