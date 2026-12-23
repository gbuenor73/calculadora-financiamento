import React, { useEffect, useRef, useState } from 'react';
import { ADSENSE_CLIENT, CONSENT_CHANGED, getConsent, loadAdSense } from '@/privacy/consent';

interface AdBannerProps {
    slot: string;
    className?: string;
}

declare global {
    interface Window {
        adsbygoogle: unknown[];
    }
}

export const AdBanner: React.FC<AdBannerProps> = ({ slot, className = '' }) => {
    const pushedRef = useRef(false);
    const [accepted, setAccepted] = useState(() => getConsent() === 'accepted');

    useEffect(() => {
        const handler = () => setAccepted(getConsent() === 'accepted');
        window.addEventListener(CONSENT_CHANGED, handler);
        return () => window.removeEventListener(CONSENT_CHANGED, handler);
    }, []);

    useEffect(() => {
        if (!accepted || pushedRef.current) return;
        pushedRef.current = true;
        loadAdSense();
        try {
            (window.adsbygoogle = window.adsbygoogle || []).push({});
        } catch (err) {
            console.warn('[AdBanner] Adsense push failed:', err);
        }
    }, [accepted]);

    if (!accepted) return null;

    return (
        <div className={`relative rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 min-h-[100px] ${className}`}>
            <span className="absolute top-2 left-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-600 z-10">
                Anúncios
            </span>
            <ins
                className="adsbygoogle"
                style={{ display: 'block' }}
                data-ad-client={ADSENSE_CLIENT}
                data-ad-slot={slot}
                data-ad-format="auto"
                data-full-width-responsive="true"
            />
        </div>
    );
};
