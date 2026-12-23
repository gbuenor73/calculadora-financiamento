import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CONSENT_OPEN, ConsentStatus, getConsent, isAdSenseLoaded, setConsent } from '@/privacy/consent';

// Aceitar e recusar têm o mesmo destaque: a escolha precisa ser livre.
const buttonClass = 'flex-1 md:flex-none px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-slate-900 dark:bg-slate-700 hover:bg-slate-700 dark:hover:bg-slate-600 transition-all active:scale-95';

export const CookieConsent: React.FC = () => {
    const [visible, setVisible] = useState(() => getConsent() === null);
    const [current, setCurrent] = useState(getConsent);

    useEffect(() => {
        const open = () => {
            setCurrent(getConsent());
            setVisible(true);
        };
        window.addEventListener(CONSENT_OPEN, open);
        return () => window.removeEventListener(CONSENT_OPEN, open);
    }, []);

    const choose = (status: ConsentStatus) => {
        setConsent(status);
        setVisible(false);
        // Um script já carregado só é descartado recarregando a página.
        if (status === 'rejected' && isAdSenseLoaded()) window.location.reload();
    };

    if (!visible) return null;

    return (
        <div role="region" aria-label="Preferências de cookies" className="fixed bottom-0 inset-x-0 z-50 p-4 animate-slide-up">
            <div className="max-w-4xl mx-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl shadow-slate-900/10 dark:shadow-black/30 p-5 md:p-6">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                    <div className="flex-1">
                        <h2 className="font-bold text-sm text-slate-800 dark:text-slate-200 mb-2">Cookies de publicidade</h2>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                            Podemos usar cookies do Google AdSense para exibir e personalizar anúncios? Eles só são ativados se você aceitar.
                            Se recusar, a calculadora funciona normalmente. Você pode mudar de ideia em "Preferências de cookies", no rodapé.{' '}
                            <Link to="/privacidade" className="text-blue-600 dark:text-blue-400 hover:underline font-medium">Política de Privacidade</Link>
                        </p>
                        {current && (
                            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-2">
                                Sua escolha atual: {current === 'accepted' ? 'aceitos' : 'recusados'}.
                            </p>
                        )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0 w-full md:w-auto">
                        <button onClick={() => choose('rejected')} className={buttonClass}>Recusar</button>
                        <button onClick={() => choose('accepted')} className={buttonClass}>Aceitar</button>
                    </div>
                </div>
            </div>
        </div>
    );
};
