# Artes dos anúncios do blog

Coloque aqui os arquivos de anúncio. **Formatos aceitos:** `.jpg`, `.png`, `.webp`
e `.gif` **animado** (o GIF roda normalmente — é exibido como imagem comum).

Enquanto uma arte não existir, o espaço **não fica vazio**: o site desenha
automaticamente um anúncio da própria Zênite (o "criativo-casa") na proporção
exata daquele formato. Ou seja, dá para publicar as artes aos poucos.

---

## Tamanhos exigidos

Entregue **na proporção exata** da tabela (o site recorta o excedente se a
proporção não bater). A arte é escalada para a largura disponível — no celular,
por exemplo, o 320×100 é exibido a ~358px de largura. Por isso, **exporte em 2×**
(um 320×100 entregue como 640×200) para não borrar em tela retina.

| Chave do formato  | Nome            | Tamanho (px) | Onde aparece                                          |
| ----------------- | --------------- | ------------ | ----------------------------------------------------- |
| `billboard`       | Billboard       | **970×250**  | Fim do artigo · faixa grande nas listagens (desktop)  |
| `faixaLarga`      | Faixa larga     | **970×90**   | Topo/rodapé das listagens (desktop)                   |
| `leaderboard`     | Leaderboard     | **728×90**   | Topo do artigo e entre parágrafos (desktop)           |
| `retanguloGrande` | Retângulo grande| **336×280**  | Entre parágrafos, 2ª inserção (desktop)               |
| `retangulo`       | Retângulo médio | **300×250**  | Topo do trilho lateral · célula da grade do arquivo   |
| `meiaPagina`      | Meia página     | **300×600**  | Trilho lateral do artigo, fixo ao rolar (desktop)     |
| `arranhaCeu`      | Arranha-céu     | **160×600**  | Reserva para laterais estreitas                       |
| `quadrado`        | Quadrado        | **250×250**  | Reserva                                               |
| `bannerMovel`     | Banner móvel    | **320×100**  | Topo do artigo e entre parágrafos (**mobile**)        |
| `cartazMovel`     | Cartaz móvel    | **320×400**  | Entre parágrafos e fim do artigo (**mobile**)         |

> **Mínimo recomendado para começar:** `leaderboard` (728×90) + `bannerMovel`
> (320×100) + `meiaPagina` (300×600) + `cartazMovel` (320×400). Com esses quatro,
> toda posição do blog já tem arte real no desktop e no mobile.

---

## Como nomear

```
<id-da-campanha>-<largura>x<altura>.<ext>

guardia-728x90.jpg
guardia-300x600.gif
guardia-320x100.jpg
avant-charge-970x250.webp
```

O `id-da-campanha` é o campo `id` em `src/data/ads/campaigns.js`.

## Como publicar

Abra `src/data/ads/campaigns.js`, ache a campanha e preencha `criativos` com a
**chave do formato** (coluna 1 da tabela):

```js
criativos: {
  leaderboard: '/assets/ads/guardia-728x90.jpg',
  bannerMovel: '/assets/ads/guardia-320x100.jpg',
  meiaPagina:  '/assets/ads/guardia-300x600.gif',
},
```

O caminho começa em `/assets/ads/` — esta pasta é servida na raiz do site.

---

## Peso dos arquivos

| Tipo               | Alvo      | Teto  |
| ------------------ | --------- | ----- |
| JPG/WebP estático  | até 80 KB | 150 KB|
| GIF animado        | até 300 KB| 500 KB|

GIF acima de 500 KB atrasa a leitura no celular. Se a animação for longa, prefira
um `.webp` animado (mesmo suporte nos navegadores atuais, arquivo bem menor).

## Legibilidade

- O anúncio é exibido com cantos arredondados (raio de 16 px): **não** coloque
  texto ou logotipo nos cantos.
- Deixe uma margem interna de ~16 px em todo o contorno.
- Em `leaderboard` e `bannerMovel` a altura é pequena (90–100 px): use uma linha
  de texto curta e um botão. Textos longos ficam ilegíveis.
