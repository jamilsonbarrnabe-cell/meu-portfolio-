import React from "react";
import jamilsonImg from "./jamilson.jpeg";

function Sobre() {
  return (
    <section id="sobre">
      <h2>Sobre Mim</h2>
      <img src={jamilsonImg} alt="Jamilson" />
      <p>
        Olá, meu nome é Jamilson e estou dando os primeiros passos na área de
        tecnologia e desenvolvimento web. Sempre tive curiosidade em entender
        como os sites e sistemas funcionam, e foi essa vontade de aprender que
        me levou a iniciar minha jornada na programação.
      </p>
    </section>
  );
}

export default Sobre;
