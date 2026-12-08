import React, { useEffect } from "react"
import NextApp, { type AppContext, type AppProps } from "next/app"
import Script from "next/script"
import AOS from "aos"
import "../node_modules/aos/dist/aos.css"
import "../styles/bootstrap.min.css"
import "../styles/animate.min.css"
import "animate.css"
import "../styles/all.min.css"
import "../styles/pe-icon-7-stroke.css"
import "swiper/css"
import "swiper/css/bundle"

// Global Style
import "../styles/style.css"
import "../styles/responsive.css"

import Head from "next/head"
import GoTop from "../components/Layouts/GoTop"
import { Open_Sans } from "next/font/google"
import LightBoxContextProvider from "../context/lightBoxContextProvider"
import LatestPostsContextProvider from "../context/latestPostsContextProvider"

const openSans = Open_Sans({ subsets: ["latin"] })

const GTM_ID = "GTM-P29VFML"

// Snippet oficial do GTM na versão compatível com CSP: repassa o nonce para o gtm.js
const gtmSnippet = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;var n=d.querySelector('[nonce]');n&&j.setAttribute('nonce',n.nonce||n.getAttribute('nonce'));f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`

type Props = AppProps & { nonce?: string }

function App({ Component, pageProps, nonce }: Props) {
  useEffect(() => {
    AOS.init()
  }, [])

  return (
    <>
      <Head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="author" content="KTEKDESIGN SARL" />
        <meta name="theme-color" content="#3367D6" />
        <meta
          name="description"
          content="Nous sommes spécialisés dans la création de sites web, de stratégies de marketing digital et de développement d'applications mobiles"
        />
        <link rel="manifest" href="/manifest.json"></link>
        <link rel="apple-touch-icon" href="/logo-white.png"></link>
        <link rel="preconnect" href="https://connect.facebook.net"></link>
        <link rel="preconnect" href="https://www.googletagmanager.com"></link>
        <title>KTEKDESIGN - Agence Web Digitale</title>
      </Head>
      <Script
        id="gtm"
        strategy="afterInteractive"
        nonce={nonce}
        dangerouslySetInnerHTML={{ __html: gtmSnippet }}
      />
      <main className={openSans.className}>
        <LatestPostsContextProvider>
          <LightBoxContextProvider>
            <Component {...pageProps} />
          </LightBoxContextProvider>
        </LatestPostsContextProvider>
      </main>
      <GoTop />
    </>
  )
}

/**
 * Roda a cada requisição no servidor:
 * - desliga a geração estática (o nonce muda a cada visita, então nada pode ser gerado no build);
 * - lê o nonce criado pelo middleware.ts e entrega ao <Script> do GTM.
 * Na navegação pelo cliente o nonce vem vazio, mas o GTM já foi carregado na primeira visita.
 */
App.getInitialProps = async (appContext: AppContext) => {
  const appProps = await NextApp.getInitialProps(appContext)
  const header = appContext.ctx.req?.headers["x-nonce"]
  return { ...appProps, nonce: typeof header === "string" ? header : undefined }
}

export default App
