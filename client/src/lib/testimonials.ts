export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  /** Data e forma da autorização (ex.: "e-mail de 10/01/2027"). Obrigatório. */
  authorization: string;
}

/**
 * Depoimentos de clientes reais, com autorização expressa.
 *
 * Vazio de propósito: nada de texto fictício. Quando houver um depoimento
 * autorizado, ele entra aqui e a seção aparece sozinha na home e no portfólio.
 */
export const TESTIMONIALS: Testimonial[] = [];
