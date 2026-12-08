import Document, {
  Head,
  Html,
  Main,
  NextScript,
  type DocumentContext,
  type DocumentInitialProps,
} from "next/document"

type Props = DocumentInitialProps & { nonce?: string }

export default class MyDocument extends Document<Props> {
  static async getInitialProps(ctx: DocumentContext): Promise<Props> {
    const initialProps = await Document.getInitialProps(ctx)
    // Gerado pelo middleware.ts a cada requisição
    const nonce = ctx.req?.headers["x-nonce"]
    return {
      ...initialProps,
      nonce: typeof nonce === "string" ? nonce : undefined,
    }
  }

  render() {
    const { nonce } = this.props
    return (
      <Html lang="pt-BR">
        {/* Mantenha aqui o que já existia no seu <Head> (fontes, meta tags etc.) */}
        <Head nonce={nonce} />
        <body>
          <Main />
          <NextScript nonce={nonce} />
        </body>
      </Html>
    )
  }
}
