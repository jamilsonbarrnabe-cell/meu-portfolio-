import React, { useState } from "react";
import Header from "./Header";
import Sobre from "./sobre";
import Projetos from "./projetos";
import Contato from "./contato";
import Footer from "./footer";
import "./style12.css";

function App() {
  const [darkTheme, setDarkTheme] = useState(false);

  const alternarTema = () => {
    setDarkTheme(!darkTheme);
  };

  return (
    <div className={darkTheme ? "dark-theme" : ""}>
      <Header alternarTema={alternarTema} darkTheme={darkTheme} />
      <main>
        <Sobre />
        <Projetos />
        <Contato />
      </main>
      <Footer />
    </div>
  );
}

export default App;
