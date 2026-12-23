export type ConsentStatus = 'accepted' | 'rejected';

export const ADSENSE_CLIENT = 'ca-pub-4203013113910059';
export const CONSENT_CHANGED = 'cookie-consent-changed';
export const CONSENT_OPEN = 'cookie-consent-open';

const STORAGE_KEY = 'lucidus-consent';
const LEGACY_KEY = 'lucidus-cookie-consent';
/** Aumente quando as finalidades mudarem: o visitante será perguntado de novo. */
const CONSENT_VERSION = 1;
const AD_COOKIES = ['__gads', '__gpi', '__eoi', 'FCCDCF', 'FCNEC'];

export function getConsent(): ConsentStatus | null {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
        if (saved?.version !== CONSENT_VERSION) return null;
        return saved.status === 'accepted' || saved.status === 'rejected' ? saved.status : null;
    } catch {
        return null;
    }
}

export function setConsent(status: ConsentStatus): void {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ status, version: CONSENT_VERSION, date: new Date().toISOString() }));
        localStorage.removeItem(LEGACY_KEY);
    } catch {
        // Sem armazenamento disponível, o visitante segue sem anúncios.
    }
    if (status === 'rejected') clearAdCookies();
    window.dispatchEvent(new CustomEvent(CONSENT_CHANGED));
}

export function openConsent(): void {
    window.dispatchEvent(new CustomEvent(CONSENT_OPEN));
}

export function isAdSenseLoaded(): boolean {
    return document.getElementById('adsense-script') !== null;
}

/** Só carrega o script do Google depois do aceite. */
export function loadAdSense(): void {
    if (getConsent() !== 'accepted' || isAdSenseLoaded()) return;
    const script = document.createElement('script');
    script.id = 'adsense-script';
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;
    document.head.appendChild(script);
}

/** Remove os cookies de anúncio gravados no nosso domínio (os do domínio do Google só o navegador apaga). */
function clearAdCookies(): void {
    const parts = window.location.hostname.split('.');
    const domains = parts.map((_, i) => parts.slice(i).join('.'));
    for (const name of AD_COOKIES) {
        const expired = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
        document.cookie = expired;
        domains.forEach(domain => { document.cookie = `${expired}; domain=.${domain}`; });
    }
}
