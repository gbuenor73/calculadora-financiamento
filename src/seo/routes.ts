export const SITE_URL = 'https://www.lucidusapp.com.br';

export interface RouteMeta {
  title: string;
  description: string;
}

/** Metadados de cada página. Usado no navegador (Seo.tsx) e no build (vite.config.ts). */
export const ROUTES: Record<string, RouteMeta> = {
  '/': {
    title: 'Lucidus - Calculadora de Financiamento Imobiliário | Simule Grátis',
    description:
      'Simule seu financiamento imobiliário gratuitamente. Compare SAC e PRICE, calcule amortizações extras e descubra como economizar milhares de reais em juros.',
  },
  '/guia-financiamento': {
    title: 'Guia de Financiamento Imobiliário: SAC, PRICE e FGTS | Lucidus',
    description:
      'Entenda como funciona o financiamento imobiliário no Brasil: SAC ou PRICE, entrada, uso do FGTS, capacidade de compra e como conseguir taxas melhores.',
  },
  '/guia-amortizacao': {
    title: 'Amortização Extra: Reduzir Prazo ou Parcela? | Lucidus',
    description:
      'Veja quanto a amortização extra economiza em juros, se vale mais reduzir o prazo ou a parcela e quando compensa amortizar ou investir.',
  },
  '/sobre': {
    title: 'Sobre a Lucidus | Calculadora de Financiamento',
    description: 'Conheça a Lucidus, a calculadora gratuita de financiamento imobiliário e amortização extra.',
  },
  '/contato': {
    title: 'Contato | Lucidus',
    description: 'Fale com a Lucidus: dúvidas, sugestões e parcerias sobre a calculadora de financiamento imobiliário.',
  },
  '/privacidade': {
    title: 'Política de Privacidade | Lucidus',
    description: 'Saiba como a Lucidus trata dados de navegação, cookies e publicidade, conforme a LGPD.',
  },
  '/termos': {
    title: 'Termos de Uso | Lucidus',
    description: 'Condições de uso da calculadora de financiamento imobiliário Lucidus.',
  },
};

export const NOT_FOUND_META: RouteMeta = {
  title: 'Página não encontrada | Lucidus',
  description: 'A página que você procura não existe ou mudou de endereço.',
};

export interface HeadTag {
  selector: string;
  attr: 'content' | 'href';
  value: string;
}

/** Valores das tags do <head> para uma rota. Rotas desconhecidas não devem ser indexadas. */
export function getHead(pathname: string): { title: string; tags: HeadTag[] } {
  const path = pathname.replace(/\/+$/, '') || '/';
  const known = Object.hasOwn(ROUTES, path);
  const meta = known ? ROUTES[path] : NOT_FOUND_META;
  const url = SITE_URL + (known ? path : '/');

  return {
    title: meta.title,
    tags: [
      { selector: 'meta[name="description"]', attr: 'content', value: meta.description },
      { selector: 'meta[name="robots"]', attr: 'content', value: known ? 'index, follow' : 'noindex' },
      { selector: 'link[rel="canonical"]', attr: 'href', value: url },
      { selector: 'meta[property="og:title"]', attr: 'content', value: meta.title },
      { selector: 'meta[property="og:description"]', attr: 'content', value: meta.description },
      { selector: 'meta[property="og:url"]', attr: 'content', value: url },
      { selector: 'meta[name="twitter:title"]', attr: 'content', value: meta.title },
      { selector: 'meta[name="twitter:description"]', attr: 'content', value: meta.description },
    ],
  };
}

/** Aplica os metadados de uma rota ao HTML gerado no build. */
export function renderHead(html: string, pathname: string): string {
  const { title, tags } = getHead(pathname);
  let out = html.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`);

  for (const { selector, attr, value } of tags) {
    const [, tag, key, name] = selector.match(/^(\w+)\[(\w+)="([^"]+)"\]$/)!;
    const pattern = new RegExp(`(<${tag}\\s+${key}="${name}"\\s+${attr}=")[^"]*(")`);
    if (!pattern.test(out)) throw new Error(`Tag não encontrada no index.html: ${selector}`);
    out = out.replace(pattern, `$1${value}$2`);
  }
  return out;
}
