

// importando o css
import "./CardNavegador.css"
// import React from "react";
export default function CardNavegador({nome, avaliacao, imagem }){
    // corpo do componente (tudo que for retornado aqui será renderizado na tela)
    return(
        // Elemento raiz do card (agrupando o conteúdo do jogador)
        <article className="card-navegador">
            {/** Cabeçalho do card */}
            <div className="cj-cabecalho">
                {/** Imagem do jogador
                 * src: caminho/url da imagem
                 * alt: texto alternativo para acessibilidade
                 * className: apara aplicar estilo
                  */}
                  <img src={imagem} alt={nome} className="cj-imagem" />
                  {/** Bloco de informações textuais ao lado da imagem  */}
                  <div className="cj-info">
                    {/** Nome do jogador */}
                    <h3 className="cj-nome">{nome}</h3>
                  </div>
            </div>
            {/** Área de informações resumidas como time e avaliação */}
            <div className="cj-meta">
                <span><strong> Avaliação:</strong>{avaliacao}</span>
            </div>
        </article>
    )
}