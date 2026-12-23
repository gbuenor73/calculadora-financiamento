import React, { useEffect, useRef, useState } from 'react';

interface AdBannerProps {
    slot?: string;
    client?: string;
    className?: string;
}

declare global {
    interface Window {
        adsbygoogle: unknown[];
    }
}

export const AdBanner: React.FC<AdBannerProps> = ({ slot, client = 'ca-pub-4203013113910059', className = '' }) => {
    const insRef = useRef<HTMLModElement>(null);
    const pushedRef = useRef(false);
    const [accepted, setAccepted] = useState(() => {
        try {
            return localStorage.getItem('lucidus-cookie-consent') === 'accepted';
        } catch {
            return false;
        }
    });
    const hasAdConfig = Boolean(slot && client);

    useEffect(() => {
        const handler = () => {
            try {
                setAccepted(localStorage.getItem('lucidus-cookie-consent') === 'accepted');
            } catch {
                setAccepted(false);
            }
        };
        window.addEventListener('cookie-consent-changed', handler);
        return () => window.removeEventListener('cookie-consent-changed', handler);
    }, []);

    useEffect(() => {
        if (accepted && hasAdConfig && insRef.current && !pushedRef.current) {
            pushedRef.current = true;
            try {
                (window.adsbygoogle = window.adsbygoogle || []).push({});
            } catch (err) {
                console.warn('[AdBanner] Adsense push failed:', err);
            }
        }
    }, [accepted, hasAdConfig]);

    if (!accepted || !hasAdConfig) return null;

    return (
        <div className={`relative rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 min-h-[100px] ${className}`}>
            <span className="absolute top-2 left-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-600 z-10">
                Anúncios
            </span>
            <ins
                ref={insRef}
                className="adsbygoogle"
                style={{ display: 'block' }}
                data-ad-client={client}
                data-ad-slot={slot}
                data-ad-format="auto"
                data-full-width-responsive="true"
            />
        </div>
    );
};
