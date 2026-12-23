import { readFileSync } from 'fs';
import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ROUTES, SITE_URL, renderHead } from '../routes';
import { Seo } from '../Seo';

const html = readFileSync('index.html', 'utf8');

describe('SEO por rota', () => {
    it.each(Object.keys(ROUTES))('gera título e canonical próprios para %s', (path) => {
        const doc = new DOMParser().parseFromString(renderHead(html, path), 'text/html');
        expect(doc.title).toBe(ROUTES[path].title);
        expect(doc.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(SITE_URL + path);
        expect(doc.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(ROUTES[path].description);
    });

    it('não repete títulos e cobre todas as URLs do sitemap', () => {
        const titles = Object.values(ROUTES).map(r => r.title);
        expect(new Set(titles).size).toBe(titles.length);
        const urls = [...readFileSync('public/sitemap.xml', 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
        expect(urls.sort()).toEqual(Object.keys(ROUTES).map(p => SITE_URL + p).sort());
    });

    it('marca rotas desconhecidas como noindex', () => {
        expect(renderHead(html, '/nao-existe')).toContain('name="robots" content="noindex"');
    });

    it('atualiza o head na navegação', () => {
        document.head.innerHTML = '<link rel="canonical" href="x">';
        render(<MemoryRouter initialEntries={['/guia-amortizacao/']}><Seo /></MemoryRouter>);
        expect(document.title).toBe(ROUTES['/guia-amortizacao'].title);
        expect(document.querySelector('link')?.getAttribute('href')).toBe(`${SITE_URL}/guia-amortizacao`);
    });
});
