import React from 'react';
import { unidadesMock } from '../data/mockData';
import './Pages.css';

const ModoTeoria: React.FC = () => {
  return (
    <div className="page-container">
      <h2>Modo Teoría</h2>
      <p className="page-subtitle">Material de estudio organizado por unidades.</p>

      <div className="lista-unidades">
        {unidadesMock.map(unidad => (
          <div key={unidad.id} className="unidad-card">
            <div className="unidad-header">
              <h3>Unidad {unidad.numero}: {unidad.titulo}</h3>
              <p>{unidad.descripcion}</p>
            </div>
            <ul className="temas-list">
              {unidad.temas.map(tema => (
                <li key={tema.id} className="tema-item">
                  <span className={`badge ${tema.tipo === 'apunte' ? 'badge-primary' : 'badge-secondary'}`}>
                    {tema.tipo === 'apunte' ? 'Apunte Principal' : 'Lectura Complementaria'}
                  </span>
                  {tema.url ? (
                    <a href={tema.url} download className="btn-leer" style={{ textDecoration: 'none', display: 'inline-block' }}>
                      Descargar Apunte
                    </a>
                  ) : (
                    <button className="btn-leer" onClick={() => alert("Pronto se habilitará la lectura.")}>Leer</button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ModoTeoria;
