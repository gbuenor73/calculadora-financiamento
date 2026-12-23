import { readFileSync } from 'fs';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CookieConsent } from '@/components/ui/CookieConsent';
import { AdBanner } from '@/components/ui/AdBanner';
import { getConsent, isAdSenseLoaded, openConsent, setConsent } from '../consent';

const setup = () => render(<MemoryRouter><AdBanner slot="1" /><CookieConsent /></MemoryRouter>);
const ads = () => document.querySelectorAll('ins.adsbygoogle').length;

describe('Consentimento de cookies', () => {
    beforeEach(() => {
        localStorage.clear();
        document.getElementById('adsense-script')?.remove();
    });

    it('não carrega terceiros pelo index.html', () => {
        expect(readFileSync('index.html', 'utf8')).not.toMatch(/googlesyndication|googleapis|gstatic/);
    });

    it('não carrega anúncios antes da escolha nem após recusa', () => {
        setup();
        expect(isAdSenseLoaded()).toBe(false);
        fireEvent.click(screen.getByText('Recusar'));
        expect(getConsent()).toBe('rejected');
        expect(isAdSenseLoaded()).toBe(false);
        expect(ads()).toBe(0);
        expect(screen.queryByText('Recusar')).toBeNull();
    });

    it('carrega anúncios só após o aceite e registra a data', () => {
        setup();
        fireEvent.click(screen.getByText('Aceitar'));
        expect(isAdSenseLoaded()).toBe(true);
        expect(ads()).toBe(1);
        expect(JSON.parse(localStorage.getItem('lucidus-consent')!).date).toMatch(/^\d{4}-/);
    });

    it('permite rever a escolha', () => {
        setConsent('accepted');
        setup();
        expect(screen.queryByText('Recusar')).toBeNull();
        act(() => openConsent());
        expect(screen.getByText(/aceitos/)).toBeInTheDocument();
    });

    it('pergunta de novo a quem só tem o registro antigo', () => {
        localStorage.setItem('lucidus-cookie-consent', 'accepted');
        setup();
        expect(screen.getByText('Aceitar')).toBeInTheDocument();
        expect(isAdSenseLoaded()).toBe(false);
    });
});
