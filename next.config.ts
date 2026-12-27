import type { NextConfig } from "next";

// O Next.js manda estatistica anonima de uso para a empresa dele. Aqui nao sai nada.
process.env.NEXT_TELEMETRY_DISABLED = "1";

// Cabeçalhos de segurança aplicados a todas as respostas (painel, vitrine e API).
// A CSP é compatível com o Next.js: scripts/estilos inline do próprio app são
// permitidos, mas nada externo é carregado como script. Imagens de produto podem
// vir de qualquer loja por https e o QR do WhatsApp vem em data:/blob:.
const cabecalhosSeguranca = [
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data:",
      "media-src 'self' data: blob:",
      "connect-src 'self' https:",
      "worker-src 'self' blob:",
      "frame-ancestors 'self'",
      "base-uri 'self'",
      "form-action 'self'",
      "object-src 'none'",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  // Foto e video mandados pela tela Conversas passam pelo middleware
  experimental: { middlewareClientMaxBodySize: "30mb" },
  images: {
    unoptimized: true,
  },
  serverExternalPackages: ["node:sqlite", "playwright-core"],
  async headers() {
    return [{ source: "/:path*", headers: cabecalhosSeguranca }];
  },
  // Telas que viraram uma so na 2.0. O endereco leva junto o ?colar= do botao de favoritos
  redirects: async () => [
    { source: "/funil", destination: "/ofertas", permanent: false },
    { source: "/pedagio", destination: "/atualizacoes", permanent: false },
    { source: "/fila", destination: "/ofertas", permanent: false },
    { source: "/fila/redes", destination: "/redes/contas#regras", permanent: false },
    { source: "/redes/regras", destination: "/redes/contas#regras", permanent: false },
  ],
};

export default nextConfig;
