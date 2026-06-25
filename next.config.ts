import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  reactCompiler: true,
  output: 'standalone',
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
      },
    ],
  },
  async redirects() {
    return [
      // ──  FR → /en ──────────────────────────────────────────
      { source: '/fr', destination: '/en', permanent: true },
      { source: '/fr/home', destination: '/en', permanent: true },
      { source: '/fr/naviguer-dans-les-reglements-nis2-un-guide-pour-les-entreprises-2', destination: '/en', permanent: true },
      { source: '/fr/naviguer-dans-les-reglements-nis2-un-guide-pour-les-entreprises', destination: '/en', permanent: true },
      { source: '/fr/navigating-nis2-regulations-a-guide-for-enterprises-2', destination: '/en', permanent: true },
      { source: '/fr/a-propos-de-nous', destination: '/en', permanent: true },
      { source: '/fr/consultation', destination: '/en', permanent: true },
      { source: '/fr/gestion-des-services-informatiques', destination: '/en', permanent: true },
      { source: '/bonjour', destination: '/en', permanent: true },
      // ──  PT → /en ──────────────────────────────────────────
      { source: '/pt', destination: '/en', permanent: true },
      { source: '/pt/home', destination: '/en', permanent: true },
      { source: '/pt/qosqo-it-e-cybercoach-anunciam-parceria-estrategica-para-reforcar-a-ciberseguranca-e-a-responsabilidade-social', destination: '/en', permanent: true },
      // ──  ES → /es ──────────────────────────────────────────
      { source: '/es/home', destination: '/es', permanent: true },
      { source: '/es/comments/feed', destination: '/es', permanent: true },
      { source: '/es/gestion-de-servicios-informaticos', destination: '/es', permanent: true },
      { source: '/es/autor/alexander-pimentel-guevara/page/2', destination: '/es', permanent: true },
      { source: '/es/consulta', destination: '/es', permanent: true },
      { source: '/es/su-equipo-es-experto-en-seguridad-asi-puede-ayudarle-la-ai', destination: '/es', permanent: true },
      { source: '/es/categoria/inteligencia-artificial', destination: '/es', permanent: true },
      { source: '/hola', destination: '/es', permanent: true },
      // ──  DE → /de ──────────────────────────────────────────
      { source: '/de/impressum', destination: '/de', permanent: true },
      { source: '/de/navigieren-durch-die-nis2-verordnungen-ein-leitfaden-fur-unternehmen-2', destination: '/de', permanent: true },
      { source: '/de/navigieren-durch-die-nis2-verordnungen-ein-leitfaden-fur-unternehmen', destination: '/de', permanent: true },
      { source: '/de/it-dienstleistungsmanagement', destination: '/de', permanent: true },
      { source: '/de/optimierung-des-lebenszyklus-von-druckern', destination: '/de', permanent: true },
      { source: '/de/ist-ihr-team-sicherheitsbewusst-hier-ist-wie-ki-helfen-kann', destination: '/de', permanent: true },
      { source: '/de/navigating-nis2-regulations-a-guide-for-enterprises-2', destination: '/de', permanent: true },
      { source: '/de/heiser-draht', destination: '/de', permanent: true },
      { source: '/de/feed', destination: '/de', permanent: true },
      { source: '/willkommen', destination: '/de', permanent: true },
      // ── /en ───────────────────────────────
      { source: '/en/home', destination: '/en', permanent: true },
      { source: '/imprint', destination: '/en', permanent: true },
      { source: '/hot-wire', destination: '/en', permanent: true },
      { source: '/search/:path*', destination: '/en', permanent: true },
      { source: '/consultation', destination: '/en', permanent: true },
      { source: '/is-your-team-security-savvy-heres-how-ai-can-help', destination: '/en', permanent: true },
      { source: '/hello', destination: '/en', permanent: true },
    ]
  },
}

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);