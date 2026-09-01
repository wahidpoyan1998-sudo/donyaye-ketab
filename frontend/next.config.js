/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: { appDir: false },
  i18n: {
    locales: ['fa'],
    defaultLocale: 'fa'
  }
}
module.exports = nextConfig
