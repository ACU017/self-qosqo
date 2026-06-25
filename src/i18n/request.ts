import { getRequestConfig } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { routing } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {

  const requested = await requestLocale;
  // console.log(`--- [request.ts] 1. requestLocale recibido: ${requested}`);

  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;
  // console.log(`--- [request.ts] 2. Locale final decidido: ${locale}`);
  const generalMessages = (await import(`../../messages/${locale}/${locale}.json`)).default;

  return {
    locale,
    messages: {
      ...generalMessages,
    },
  };

});