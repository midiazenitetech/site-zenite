// Filtro (scrim) padrão para cards com foto de fundo: uma camada lisa que
// escurece a imagem inteira + um fade que reforça a base para legibilidade do
// texto. Fonte ÚNICA da "força" do escurecimento — alterar aqui reflete em
// TODAS as páginas que usam o card de solução (home, páginas de segmento…).
export default function PhotoScrim() {
  return (
    <>
      {/* filtro que escurece a imagem inteira */}
      <div className="absolute inset-0 bg-brand-900/20" aria-hidden="true" />
      {/* fade que escurece mais na base (legibilidade do texto) */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-900 via-brand-900/65 to-transparent" aria-hidden="true" />
    </>
  )
}
