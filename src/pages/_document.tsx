import Document, { Html, Head, Main, NextScript } from 'next/document'

// A class is used here so we can read which language the page is in,
// and set the text direction (Arabic reads right to left).
class MyDocument extends Document {
  render() {
    const locale = this.props.__NEXT_DATA__.locale || 'en'
    return (
      <Html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
        <Head>
          <link rel="icon" href="/chart.jpg" />
          <meta property="og:image" content="/chart.jpg" />

          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          {/* Inter + Playfair Display for English, Cairo for Arabic */}
          <link
            href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap"
            rel="stylesheet"
          />
          <link
            href="https://cdnjs.cloudflare.com/ajax/libs/flowbite/1.8.0/flowbite.min.css"
            rel="stylesheet"
          />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}

export default MyDocument
