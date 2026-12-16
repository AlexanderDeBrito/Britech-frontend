/**
 * IDs públicos de marketing, vindos das variáveis de ambiente do build
 * (META_PIXEL_ID, GA4_ID, GADS_ID, GADS_LEAD_LABEL). Sem eles, tudo fica
 * pronto e desligado: nenhum script de terceiro carrega e o aviso de cookies
 * nem aparece (não há cookie de marketing para pedir).
 */
const ids =
  typeof __BT_TRACKING__ !== 'undefined'
    ? __BT_TRACKING__
    : { metaPixelId: '', ga4Id: '', gadsId: '', gadsLeadLabel: '' };

export const TRACKING = ids;

export const TRACKING_ENABLED = Boolean(ids.metaPixelId || ids.ga4Id || ids.gadsId);
