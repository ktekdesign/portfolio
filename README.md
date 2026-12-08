# KTEKDESIGN — Site institucional

Site da **KTEKDESIGN, Agence Web Digitale**: criação de sites, marketing digital e desenvolvimento de aplicativos móveis.

Construído com Next.js 15 (Pages Router) e TypeScript, hospedado na Vercel: https://ktekdesign.vercel.app

## Stack

| Área        | Tecnologia                                                                        |
| ----------- | --------------------------------------------------------------------------------- |
| Framework   | Next.js 15 (Pages Router), React 18, TypeScript 5                                 |
| Estilos     | Bootstrap, Sass/CSS globais em `styles/`, fonte Open Sans via `next/font`         |
| Animações   | [AOS](https://github.com/michalsnik/aos) e animate.css                            |
| Interface   | Swiper (carrosséis), fslightbox (galeria), react-tabs, react-accessible-accordion |
| Formulários | react-hook-form, SweetAlert2 (mensagens), SendGrid (envio de email)               |
| Analytics   | Google Tag Manager (GA4) carregado com `next/script`                              |
| Segurança   | Content Security Policy com nonce por requisição (`middleware.ts`)                |
| Qualidade   | ESLint, Prettier, Jest, husky (pre-commit)                                        |
| Hospedagem  | Vercel                                                                            |

## Começando

Requer Node.js 18.18 ou mais novo (mínimo do Next.js 15).

```bash
npm install          # também ativa os hooks do husky (script "prepare")
npm run dev
```

Abra http://localhost:3000.

O envio de emails usa o SendGrid. Para testar formulários localmente, crie um `.env.local` com as variáveis lidas pelas rotas em `pages/api/` (a chave da API do SendGrid, por exemplo). Não versione esse arquivo.

### Scripts

| Comando         | O que faz                                                   |
| --------------- | ----------------------------------------------------------- |
| `npm run dev`   | Servidor de desenvolvimento com hot reload                  |
| `npm run build` | Build de produção                                           |
| `npm start`     | Sobe o build de produção localmente (use para testar a CSP) |
| `npm run lint`  | ESLint em todo o projeto (`next lint`)                      |
| `npm test`      | Testes com Jest                                             |

## Estrutura

```
pages/            # rotas (Pages Router), incluindo _app.tsx, _document.tsx e api/
components/       # componentes de interface (ex.: Layouts/GoTop)
context/          # contextos React (LightBox, LatestPosts)
data/             # conteúdo estático usado pelas páginas
utils/            # funções utilitárias
styles/           # CSS/Sass globais
fonts/            # fontes locais
public/           # arquivos estáticos (manifest, ícones, imagens)
middleware.ts     # Content Security Policy com nonce
next.config.js    # configuração do Next (trailing slash, Sass)
```

## Content Security Policy (CSP)

O site usa uma CSP estrita, com `'strict-dynamic'`: o navegador só executa scripts que tenham o **nonce** da requisição atual, ou que tenham sido carregados por um desses scripts.

Como funciona:

1. O `middleware.ts` gera um nonce aleatório **a cada requisição**, coloca-o no cabeçalho `Content-Security-Policy` e o repassa ao Next no cabeçalho `x-nonce`.
2. O `pages/_document.tsx` lê o `x-nonce` e aplica o nonce nos scripts do Next (`<Head nonce>` e `<NextScript nonce>`).
3. O `pages/_app.tsx` lê o mesmo nonce em `getInitialProps` e o repassa ao `<Script>` do Google Tag Manager.

### Regras para não quebrar a CSP

- **Não defina CSP no `next.config.js` nem no `vercel.json`.** Dois cabeçalhos CSP somam as restrições, e os scripts voltam a ser bloqueados.
- **Não use `getStaticProps`.** O nonce muda a cada visita, então as páginas precisam ser renderizadas por requisição. Use `getServerSideProps`. O `getInitialProps` do `_app` já desliga a geração estática das demais páginas.
- **Scripts inline precisam de nonce.** Use `<Script nonce={nonce} ...>` do `next/script`. Scripts externos carregados por um script com nonce (como o `gtm.js`) são liberados automaticamente pelo `'strict-dynamic'`.
- **Novo serviço externo?** Se o console mostrar `Refused to connect to ...`, adicione o domínio em `connect-src` no `middleware.ts`. Para imagens, o `img-src` já aceita qualquer `https:`.

### Como testar

```bash
npm run build && npm start
curl -sI http://localhost:3000/ | grep -ic content-security-policy   # deve ser 1
curl -sI http://localhost:3000/ | grep -o "nonce-[^']*"              # nonce do cabeçalho
curl -s  http://localhost:3000/ | grep -o 'nonce="[^"]*"' | head -1   # deve ser o mesmo valor
```

O nonce deve mudar a cada requisição, e o Console do navegador não deve mostrar erros `Refused to ...`.

## Analytics

O Google Tag Manager (`GTM-P29VFML`) é carregado em `pages/_app.tsx` com o snippet oficial na versão compatível com CSP, que repassa o nonce para o `gtm.js`. O GA4 e as demais tags são configurados no próprio GTM.

Os domínios de envio de dados (Google Analytics, GTM, Facebook) estão liberados em `connect-src` no `middleware.ts`.

## Animações

As animações de entrada usam o AOS, inicializado em `pages/_app.tsx` com `AOS.init()`. Para animar um elemento:

```tsx
<div data-aos="fade-up" data-aos-delay="100">
  ...
</div>
```

Os elementos com `data-aos` começam invisíveis e só aparecem quando o JavaScript roda. **Se as animações pararem de funcionar em produção, o primeiro suspeito é a CSP bloqueando scripts:** confira o Console do navegador.

## Qualidade de código

- O **husky** roda as verificações no pre-commit. Para rodar manualmente: `npm run lint` e `npm test`.
- **Prettier** formata o código (`.prettierrc`), integrado ao ESLint via `eslint-config-prettier`.
- O `next-env.d.ts` é gerado pelo Next a cada build e fica fora do lint (listado no `.eslintignore`). Não edite esse arquivo.
- Evite `git commit --no-verify`.

## Deploy

O deploy é automático na **Vercel** a cada push na branch `main`. Pull requests ganham um preview deploy. Configure as variáveis de ambiente do SendGrid em Project Settings → Environment Variables na Vercel.

O `middleware.ts` roda na Vercel sem nenhuma configuração extra. Como as páginas são renderizadas por requisição (por causa do nonce), elas não ficam em cache na CDN.

## Dependências e segurança

- **Dependabot security updates** abre PRs para as atualizações de segurança simples.
- O [dependabot-ai-agent](https://github.com/ktekdesign/dependabot-ai-agent) cuida dos alertas que o Dependabot não consegue resolver e abre PRs para revisão.

Antes de aprovar um PR de dependências, rode `npm run build && npm start` e confira se as animações e o analytics continuam funcionando.

---

© KTEKDESIGN SARL
