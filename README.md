# Forneria da Vila

Cardápio de pizzaria com promoções, galeria e atendimento por WhatsApp.

## Como explorar

Consulte a seleção da página inicial e abra `/cardapio-completo`. Confira as ofertas e o atalho de atendimento em uma tela pequena.

## Desenvolvimento local

O projeto usa React, TypeScript e Vite. Use Node.js 22.13+ e npm. Na raiz do repositório, execute

```sh
npm ci --legacy-peer-deps
```

Inicie com `npm run dev` e abra o endereço indicado pelo terminal.

## Onde alterar

- [Estrutura da aplicação](src/App.tsx)
- [`src/pages/FullMenu.tsx`](src/pages/FullMenu.tsx)
- [Dependências e comandos](package.json)

Atualize os preços também em Menu e Promotions. Confirme o número em WhatsAppButton e Footer antes de receber pedidos.

## Validação e publicação

Use `npm test` para rodar a suíte local. Use `npm run lint` para verificar o código. Gere a versão de produção com `npm run build`. Publique o conteúdo de `dist/`. Configure o servidor para devolver `index.html` ao abrir uma rota do aplicativo diretamente.
