import '@/styles/globals.css'
import type { AppProps } from 'next/app'
import Head from 'next/head';
import { useEffect } from 'react';
import axios from 'axios';
import '../styles/globals.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useRouter } from "next/router";
import Nav from '@/components/Nav1';
import Footer from '@/components/Footer';
import { useT } from '../i18n';
import { SiteContentProvider } from '../utils/siteContent';
import { EditToggle } from '../components/Editable';


export default function App(props: AppProps) {
  return (
    <SiteContentProvider>
      <AppInner {...props} />
    </SiteContentProvider>
  );
}

function AppInner({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const { t, locale, dir } = useT();
  // Dashboard and sign in / sign up pages have their own layout (no site navbar and footer).
  const hideLayout =
    router.pathname.startsWith("/dashboard") || router.pathname.startsWith("/register");
  const isDashboard = router.pathname.startsWith("/dashboard");

  // Tell the server which language the page is in, so its own messages (for example
  // "This field is required") come back in the same language.
  axios.defaults.headers.common['Accept-Language'] = locale;

  // When the visitor switches language without reloading, update the page direction too.
  // The staff dashboard stays English and left to right.
  useEffect(() => {
    document.documentElement.lang = isDashboard ? 'en' : locale;
    document.documentElement.dir = isDashboard ? 'ltr' : dir;
  }, [locale, dir, isDashboard]);

  return <>
    <Head>
      <title>{t('brand')}</title>
      <meta name="description" content={t('meta.description')} />
      <meta property="og:title" content={t('brand')} />
      <meta property="og:description" content={t('meta.description')} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={t('brand')} />
      <meta property="og:locale" content={locale === 'ar' ? 'ar_EG' : 'en_US'} />
      <meta property="og:image" content="/logo.jpg" />
      <link rel="icon" type="image/png" href="/logo.jpg" />
    </Head>
    <div dir={isDashboard ? 'ltr' : dir}>
      {!hideLayout && <Nav />}
      <Component {...pageProps} />
      {!hideLayout && <Footer />}
      {!hideLayout && <EditToggle />}
    </div>
  </>
}
