/* eslint-disable @typescript-eslint/no-var-requires */
const path = require("path")

// O Content-Security-Policy agora é definido no middleware.ts, com nonce por requisição.
// Não defina CSP aqui: dois cabeçalhos CSP somam as restrições e voltariam a bloquear os scripts.

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  sassOptions: {
    includePaths: [path.join(__dirname, "styles")],
  },
}

module.exports = nextConfig
