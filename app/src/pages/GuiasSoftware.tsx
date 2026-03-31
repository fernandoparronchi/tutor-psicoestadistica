import React from 'react';
import { Link } from 'react-router-dom';
import { guiasMock } from '../data/mockData';
import './Pages.css';

const GuiasSoftware: React.FC = () => {
  return (
    <div className="page-container">
      <h2>Guías de Software</h2>
      <p className="page-subtitle">Tutoriales paso a paso para aplicar la teoría en la práctica.</p>

      <div className="guias-grid">
        {guiasMock.map(guia => (
          <div key={guia.id} className="guia-card">
            <div className="guia-header">
              <span className={`herramienta-badge ${guia.herramienta.toLowerCase()}`}>
                {guia.herramienta}
              </span>
              <h3>{guia.titulo}</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {guia.pasosInteractivos && (
                <Link to={`/software/${guia.id}`} className="btn-primary" style={{ textAlign: 'center', textDecoration: 'none', display: 'block' }}>
                  Iniciar Guía Paso a Paso
                </Link>
              )}
              {guia.url ? (
                <a 
                  href={guia.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn-outline" 
                  style={{ textAlign: 'center', textDecoration: 'none', display: 'block' }}
                >
                  Abrir PDF Original
                </a>
              ) : (
                !guia.pasosInteractivos && (
                  <button className="btn-outline" onClick={() => alert("Próximamente estaremos integrando esta guía inicial.")}>
                    Próximamente
                  </button>
                )
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GuiasSoftware;
