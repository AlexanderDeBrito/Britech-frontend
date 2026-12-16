import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig, type Plugin } from "vite";

/**
 * Injeta o script do Umami somente quando endpoint e id estão configurados.
 * Antes o snippet ficava fixo no index.html com placeholders `%VITE_*%`; sem as
 * variáveis definidas o Vite os deixava crus e toda visita disparava uma
 * requisição quebrada.
 */
function analyticsPlugin(env: Record<string, string | undefined>): Plugin {
  return {
    name: "britech-analytics",
    transformIndexHtml() {
      const { VITE_ANALYTICS_ENDPOINT: endpoint, VITE_ANALYTICS_WEBSITE_ID: websiteId } = env;
      if (!endpoint || !websiteId) return [];
      return [
        {
          tag: "script",
          injectTo: "body" as const,
          attrs: { defer: true, src: `${endpoint}/umami`, "data-website-id": websiteId },
        },
      ];
    },
  };
}

/**
 * IDs públicos de marketing, lidos das variáveis de ambiente no build (no
 * Cloudflare Pages: Settings > Variables). Só entram se tiverem o formato
 * certo; vazios, os pixels ficam desligados e nada quebra. O token da API de
 * Conversões (META_CAPI_TOKEN) NUNCA entra aqui: ele só existe no servidor.
 */
function trackingIds(env: Record<string, string | undefined>) {
  const pick = (value: string | undefined, pattern: RegExp) => {
    const v = (value ?? "").trim();
    return pattern.test(v) ? v : "";
  };
  return {
    metaPixelId: pick(env.META_PIXEL_ID, /^\d{5,20}$/),
    ga4Id: pick(env.GA4_ID, /^G-[A-Z0-9]{4,16}$/),
    gadsId: pick(env.GADS_ID, /^AW-\d{5,15}$/),
    gadsLeadLabel: pick(env.GADS_LEAD_LABEL, /^[A-Za-z0-9_-]{4,40}$/),
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), analyticsPlugin(process.env)],
    define: {
      __BT_TRACKING__: JSON.stringify(trackingIds(process.env)),
    },
    resolve: {
      alias: {
        "@": path.resolve(import.meta.dirname, "client", "src"),
      },
    },
    envDir: path.resolve(import.meta.dirname),
    root: path.resolve(import.meta.dirname, "client"),
    build: {
      outDir: path.resolve(import.meta.dirname, "dist/public"),
      emptyOutDir: true,
      cssCodeSplit: false,
    },
    server: {
      port: 3000,
      strictPort: false,
      host: true,
      fs: {
        strict: true,
        deny: ["**/.*"],
      },
    },
  };
});
