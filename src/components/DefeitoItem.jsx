import React from 'react';

function DefeitoItem({ defeito, onRegistrar }) {
  return (
    <div className="item-defeito">
      <span>{defeito.nome} - {defeito.quantidade}</span>
      <button onClick={() => onRegistrar(defeito.id)}>Registrar</button>
    </div>
  );
}

export default DefeitoItem;
