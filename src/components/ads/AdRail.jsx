// Trilho lateral de anúncios da página de post.
//
// Só existe a partir de 1280px (xl), onde sobra largura ao lado da coluna de
// texto sem apertar a leitura. Abaixo disso o leitor vê apenas os anúncios
// entre parágrafos — que no mobile rendem mais do que uma lateral espremida.
//
// ORDEM IMPORTA: o bloco curto (300×250) fica em cima e rola normalmente; o
// meia-página (300×600) fica embaixo e é ele que gruda ao rolar. Com os dois
// dentro de um único wrapper fixo, a pilha (≈916px) não cabia na janela e o
// segundo anúncio ficava permanentemente abaixo da dobra.
//
// O `sticky` só entra em janelas altas o bastante para exibir o criativo
// inteiro (600px + rótulo + folga do topo); em telas mais baixas o trilho rola
// junto com o texto, o que é preferível a travar um anúncio cortado.

import AdSlot from './AdSlot'

export default function AdRail({ post, campanhas = {} }) {
  return (
    <div className="hidden xl:block">
      {/* `h-full` é o que faz o sticky funcionar: sem ele o contêiner tem a
          altura exata dos dois anúncios e não sobra curso para o bloco deslizar,
          deixando a coluna vazia no resto do artigo. */}
      <div className="flex h-full flex-col gap-6">
        <AdSlot slot="post-lateral-topo" post={post} campanha={campanhas['post-lateral-topo']} />
        <div className="[@media(min-height:780px)]:sticky [@media(min-height:780px)]:top-28">
          <AdSlot slot="post-lateral-fixo" post={post} campanha={campanhas['post-lateral-fixo']} />
        </div>
      </div>
    </div>
  )
}
