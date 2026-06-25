
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export const proxy = createMiddleware({
    ...routing,
    localeDetection: true,
    localePrefix: 'always'
});

export default proxy;

export const config = {
    matcher: ['/((?!api|_next|.*\\..*).*)']
};
// console.log('[middleware loaded]');
