import React from 'react';
import { Link } from 'react-router-dom';

export const NotFound: React.FC = () => {
    return (
        <article className="max-w-3xl mx-auto px-4 py-20 text-center">
            <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-3">Página não encontrada</h1>
            <p className="text-slate-600 dark:text-slate-400 mb-8">O endereço pode ter mudado ou não existe.</p>
            <Link to="/" className="inline-flex items-center gap-2 bg-slate-950 dark:bg-blue-600 text-white px-6 py-3 rounded-xl font-bold text-sm">
                Ir para a calculadora
            </Link>
        </article>
    );
};
