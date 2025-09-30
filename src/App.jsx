import React from "react";
import CardNavegador from "./components/CardNavegador";
import Titulo from "./components/Titulo";

// Função proincipal do App 
export default function App(){
    // Array de objetos respresentando os navegadores
    // Cada objeto tem id e as props nome, posicao, time, avaliacao e imagem
    const navegadores = [
        {
            id: 1,
            nome: "Chrome",
            avaliacao: 7,
            imagem: "https://icons.iconarchive.com/icons/google/chrome/128/Google-Chrome-icon.png" 

        },
        {
            id: 2,
            nome: "Edge", 
            avaliacao: 8,
            imagem: "https://icons.iconarchive.com/icons/dtafalonso/win-10x/128/Edge-icon.png"
        },
          {
            id: 3,
            nome: "Opera", 
            avaliacao: 4,
            imagem: "https://icons.iconarchive.com/icons/papirus-team/papirus-apps/128/opera-icon.png"
        },

         {
            id:  4,
            nome: "Pedro Alvares Cabral", 
            avaliacao: "Paia",
            imagem: "https://th.bing.com/th/id/R.7b70d564aaf2abd74f8210a99c7b0052?rik=KrI8%2bdpKfoxy1w&riu=http%3a%2f%2fwww.grupoescolar.com%2fa%2fb%2fC6FD3.jpg&ehk=TRYJZYE%2fmDkJExA8kYxCTl7UialYvkK244nwcnZaFX8%3d&risl=&pid=ImgRaw&r=0"
        },

        {
            id: 5,
            nome: "FireFox", 
            avaliacao:   9,
            imagem: "https://icons.iconarchive.com/icons/franksouza183/fs/128/Apps-firefox-icon.png"
        },

         {
            id: 6,
            nome: "Barba Negra", 
            avaliacao: 'duas fruta kk',
            imagem: "https://tse3.mm.bing.net/th/id/OIP.5ujUvgGbTRYYj2IfNW2XrAHaHU?rs=1&pid=ImgDetMain&o=7&rm=3"
        }, 

          {
            id: 7,
            nome: "Titanic", 
            avaliacao: 'Triste',
            imagem: "https://d.newsweek.com/en/full/2248319/colour-post-card-titanic.jpg"
        },

         {
            id: 8,
            nome: "Nami", 
            avaliacao: 7,
            imagem: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/51158316-fd7e-48ca-b5fe-8542e9dfe357/dfcr0rp-c3db6f1d-b81e-48fd-b0f5-023bc8ac853b.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcLzUxMTU4MzE2LWZkN2UtNDhjYS1iNWZlLTg1NDJlOWRmZTM1N1wvZGZjcjBycC1jM2RiNmYxZC1iODFlLTQ4ZmQtYjBmNS0wMjNiYzhhYzg1M2IucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.vYoOARJ5c6lNJZ8PbWlBnx4nYZbAs-uL1MB8rLnz8S0"
        },

         {
            id: 9,
            nome: "Cristovão Colombo", 
            avaliacao: '!',
            imagem: "https://tse3.mm.bing.net/th/id/OIP.lG6z5QILy5LX2uO8ByKO-QHaH6?rs=1&pid=ImgDetMain&o=7&rm=3"
        }




    ]
    return(
        <main
        style={{
            display: "flex",
            gap: "20px", // espaço entre os cards
            justifyContent: "center", // centraliza os cards na horizontal
            marginTop: "50px", // espaço superior
            flexWrap: "wrap" // permite a quebra de linha se a tela for pequena

        }}
        >
            {/** Componente de Titulo             
             */}
             <div style={{width: "100%"}}>
                <Titulo texto= "Lista de Navegadores" />
             </div>
             {/** Percorre o array de navegadores com .map */}
             {/** Para cada navegador cria um carrdNavegador  */}
             {
                navegadores.map((j) => (
                    // key é necessário para o React identificar cada item da lista
                    // {...j} espalhar todas as props 
                    <CardNavegador key={j.id}{...j} />
                ))
             }
            

        </main>
    )
}