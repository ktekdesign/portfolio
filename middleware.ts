import { NextResponse, type NextRequest } from "next/server"

/**
 * CSP com nonce único por requisição.
 * O nonce vai no cabeçalho da resposta e em `x-nonce` na requisição,
 * de onde o pages/_document.tsx lê para aplicar nos <script> do Next.
 */
export function middleware(request: NextRequest) {
  const nonce = btoa(crypto.randomUUID())
  const isDev = process.env.NODE_ENV === "development"

  const csp = `
    base-uri 'self';
    default-src 'self' *.ktekdesign.com *.facebook.com *.google-analytics.com;
    script-src 'self' 'nonce-${nonce}' 'strict-dynamic' https: 'unsafe-inline'${
      isDev ? " 'unsafe-eval' http:" : ""
    };
    style-src 'self' 'unsafe-inline';
    font-src 'self' data:;
    img-src 'self' blob: data: https:;
    connect-src 'self' *.ktekdesign.com *.google-analytics.com analytics.google.com *.analytics.google.com *.googletagmanager.com stats.g.doubleclick.net *.facebook.com${
      isDev ? " ws:" : ""
    };
    object-src 'none';
    frame-ancestors 'self';
  `
    .replace(/\s{2,}/g, " ")
    .trim()

  const requestHeaders = new Headers(request.headers)
  requestHeaders.set("x-nonce", nonce)
  requestHeaders.set("Content-Security-Policy", csp)

  const response = NextResponse.next({ request: { headers: requestHeaders } })
  response.headers.set("Content-Security-Policy", csp)
  return response
}

export const config = {
  matcher: [
    {
      // Tudo, menos APIs, arquivos estáticos, imagens otimizadas, dados JSON e favicon
      source: "/((?!api|_next/static|_next/image|_next/data|favicon.ico).*)",
      // Prefetch do next/link não precisa de CSP (e geraria nonces descartados)
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
}