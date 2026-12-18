/** @type {import('next').NextConfig} */
const nextConfig = {
  // keep the SQL Server driver out of the webpack bundle
  experimental: { serverComponentsExternalPackages: ["mssql"] },
};

export default nextConfig;
