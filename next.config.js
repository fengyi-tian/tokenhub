/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Docker 部署用：产出独立运行包，无需 node_modules 即可运行
  output: "standalone",
};

module.exports = nextConfig;
