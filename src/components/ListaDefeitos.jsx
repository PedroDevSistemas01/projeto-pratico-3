import React from 'react';
import DefeitoItem from './DefeitoItem';

function ListaDefeitos({ defeitos, onRegistrar }) {
  return (
    <div className="lista-defeitos">
      {defeitos.map((defeito) => (
        <DefeitoItem
          key={defeito.id}
          defeito={defeito}
          onRegistrar={onRegistrar}
        />
      ))}
    </div>
  );
}

export default ListaDefeitos;
