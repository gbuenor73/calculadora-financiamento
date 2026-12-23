import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getHead } from './routes';

/** Mantém o <head> em dia durante a navegação interna. */
export const Seo: React.FC = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        const { title, tags } = getHead(pathname);
        document.title = title;
        tags.forEach(({ selector, attr, value }) => {
            document.querySelector(selector)?.setAttribute(attr, value);
        });
    }, [pathname]);

    return null;
};
