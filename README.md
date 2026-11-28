# DRIVER FINANCE

Página de vendas estática. O site inclui o HTML, o CSS, o JavaScript, as imagens reais do painel e um vídeo curto com legendas em português.

## Como visualizar

Abra `dist/index.html` no navegador. Para testar o vídeo com legendas e simular a publicação, sirva a pasta por HTTP. Com Python instalado, execute `python -m http.server 8000 --directory dist` a partir da pasta do projeto e abra `http://localhost:8000`.

## Como publicar na Vercel

1. Extraia este ZIP e envie os arquivos da pasta extraída para a raiz de um repositório Git. Mantenha o arquivo `vercel.json` e a pasta `dist/`.
2. Na Vercel, selecione **Add New → Project** e importe o repositório. O projeto é estático. Em **Framework Preset**, selecione **Other** se a opção for solicitada. A configuração no repositório indica `dist` como pasta de saída e dispensa o build.
3. Clique em **Deploy**. Abra a URL gerada em um celular e confira a demonstração, os botões e o preço. Se usar domínio próprio, conecte-o ao projeto a partir da conta que administra o DNS.
4. Cadastre a URL pública da página no produto da Kiwify e confira o fluxo até o checkout. A URL registrada é usada na configuração de rastreamento da Kiwify.

Também é possível executar `vercel --prod` na raiz com a CLI instalada e a conta autorizada.

- Checkout configurado: <https://pay.kiwify.com.br/6tal8AE>.
- O checkout exibia **R$ 29,90 à vista** em 28/11/2026. Se o preço mudar, atualize o bloco da oferta em `dist/index.html`.
- Os botões encaminham UTMs e os parâmetros de atribuição suportados pela Kiwify. A página está pronta para receber esses parâmetros. O Pixel e a API de conversões dependem da conta e da configuração no Meta e na Kiwify.
- As imagens e o vídeo da interface mostram a versão demonstrada no celular. O site de vendas é responsivo. Confirme os requisitos do sistema e o fluxo após o pagamento antes de anunciar a oferta.
- Antes de publicar, inclua as informações reais de identificação do vendedor, de atendimento e as políticas aplicáveis à sua operação.

Documentação oficial: [Vercel](https://vercel.com/docs/builds/configure-a-build) e [Kiwify](https://ajuda.kiwify.com.br/pt-br/article/como-passar-parametros-de-rastreamento-na-url-do-checkout-src-utm-tags-entre-outros-1spiptc/).
