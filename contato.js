import React, { useState } from "react";

function Contato() {
  const [formData, setFormData] = useState({ nome: "", email: "", msg: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { nome, email, msg } = formData;
    if (!nome || !email || !msg) {
      alert("Por favor, preencha todos os campos antes de enviar.");
    } else {
      alert(`Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`);
      setFormData({ nome: "", email: "", msg: "" });
    }
  };

  return (
    <section id="contato">
      <h2>Contato</h2>
      <form onSubmit={handleSubmit} id="meu-formulario">
        <div className="campo">
          <label htmlFor="nome">Nome:</label>
          <input type="text" id="nome" value={formData.nome} onChange={handleChange} required />
        </div>
        <div className="campo">
          <label htmlFor="email">E-mail:</label>
          <input type="email" id="email" value={formData.email} onChange={handleChange} required />
        </div>
        <div className="campo">
          <label htmlFor="msg">Mensagem:</label>
          <textarea id="msg" value={formData.msg} onChange={handleChange}></textarea>
        </div>
        <button type="submit">Enviar Mensagem</button>
      </form>
    </section>
  );
}

export default Contato;
