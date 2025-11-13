import React, { useState } from 'react';
import ListaDefeitos from './components/ListaDefeitos';
import './App.css';


function App() {
  const [defeitos, setDefeitos] = useState([
    { id: 1, nome: 'Risco na superfície', quantidade: 0 },
    { id: 2, nome: 'Dimensão fora do padrão', quantidade: 0 },
    { id: 3, nome: 'Peça trincada', quantidade: 0 },
  ]);

  const registrarDefeito = (id) => {
    const atualizados = defeitos.map((defeito) =>
      defeito.id === id
        ? { ...defeito, quantidade: defeito.quantidade + 1 }
        : defeito
    );
    setDefeitos(atualizados);
  };

  const totalDefeitos = defeitos.reduce((soma, d) => soma + d.quantidade, 0);

  return (
    <div className="container">
      <h1>Controle de Defeitos - Linha de Produção</h1>

      <ListaDefeitos defeitos={defeitos} onRegistrar={registrarDefeito} />

      {totalDefeitos === 0 ? (
        <p className="mensagem">Nenhum defeito registrado até o momento.</p>
      ) : (
        <p className="mensagem">
          Total de defeitos registrados: {totalDefeitos}
        </p>
      )}
    </div>
  );
}

export default App;
