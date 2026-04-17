import React from "react";

const meusProjetos = [
  {
    titulo: "Projeto 01 - Calculadora Simples",
    descricao: "Uma calculadora feita com HTML, CSS e JavaScript.",
    link: "https://github.com/jamilsonbarrnabe-cell/jamilson-meu-reposit-rio-.git"
  },
  {
    titulo: "Projeto 02 - Meu Portfólio",
    descricao: "Meu portfólio de apresentação feito com HTML, CSS e JavaScript.",
    link: "https://github.com/jamilsonbarrnabe-cell/jamilson-meu-reposit-rio-.git.git"
  }
];

function Projetos() {
  return (
    <section id="projetos">
      <h2>Meus Projetos</h2>
      <div className="projetos-container">
        {meusProjetos.map((projeto, index) => (
          <article className="card-projeto" key={index}>
            <h3>{projeto.titulo}</h3>
            <p>{projeto.descricao}</p>
            <a href={projeto.link} target="_blank" rel="noreferrer">
              Ver no GitHub
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projetos;
