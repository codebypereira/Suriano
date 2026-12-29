# Vitor Suriano · Método SCULPT

Site de Vitor Suriano, barbeiro e educador no Porto, criador do Método SCULPT, um curso de aperfeiçoamento em tesoura.

**Prevê antes de executar.**

Endereço: https://surianooo.pt

## Página

Coluna única, pensada para celular, no estilo do card enviado pelo Suriano:

- Avatar, nome, frase e botão de compartilhar.
- Faixa animada: Tesoura, Barbearia e Método SCULPT.
- **Sobre:** quem é o Suriano e a proposta do método.
- **Curso:** arte do Método SCULPT, galeria de fotos e botão "Quero saber mais", que abre o WhatsApp com uma mensagem pronta.
- **Agendamentos:** abre o Noona.
- **Barbearia:** Barbearia D’Cria, com link para o mapa.
- **Redes:** Instagram [@surianooo](https://www.instagram.com/surianooo/).

## Arquivos

| Arquivo ou pasta | Conteúdo |
| --- | --- |
| `index.html` | Textos, fotos e links |
| `css/style.css` | Visual, animações e hovers |
| `js/app.js` | Faixa animada, galeria, foto ampliada, compartilhar e partículas |
| `images/` | Fotos, arte do método e logos |

HTML, CSS e JavaScript sem dependências e sem etapa de build. As fontes Inter e Plus Jakarta Sans vêm do Google Fonts.

## Como alterar

- **Textos e links:** edite o `index.html`. O link do WhatsApp está no botão com `id="curso"`.
- **Fotos da galeria:** coloque o arquivo em `images/` e troque o `src` e o `alt` no `index.html`. Para acrescentar ou tirar fotos, ajuste também os pontos (`dot`) abaixo da galeria.
- **CSS ou JavaScript:** aumente o número em `style.css?v=` ou `app.js?v=` no `index.html`, para o navegador não usar a versão antiga.

A primeira foto da galeria é do Suriano. As outras três são ilustrativas, do Unsplash, e a página avisa isso; ao trocar por fotos reais, ajuste o aviso.

## Abrir localmente

Abra o `index.html` no navegador, com as pastas `css`, `js` e `images` junto dele.

## Publicação

O site fica no Cloudflare Pages e o domínio `surianooo.pt` foi comprado no dominios.pt.

O que entra na branch `main` é publicado automaticamente. Para conferir antes, envie as alterações em outra branch: o Cloudflare gera um link de prévia, que aparece no pull request.
