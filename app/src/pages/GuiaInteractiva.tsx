import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { guiasMock } from '../data/mockData';
import './Pages.css';
import { ArrowLeft, ChevronRight, ChevronLeft } from 'lucide-react';

const GuiaInteractiva: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const guia = guiasMock.find(g => g.id === id);
  const [pasoActual, setPasoActual] = useState(0);

  if (!guia || !guia.pasosInteractivos) {
    return (
      <div className="page-container">
        <h2>Guía no encontrada</h2>
        <Link to="/software" className="btn-outline" style={{ display: 'inline-block', textDecoration: 'none' }}>
          Volver a Guías
        </Link>
      </div>
    );
  }

  const pasos = guia.pasosInteractivos;
  const paso = pasos[pasoActual];

  return (
    <div className="page-container guia-interactiva">
      <Link to="/software" className="back-link" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#94a3b8', textDecoration: 'none', marginBottom: '24px' }}>
        <ArrowLeft size={20} /> Volver a Guías
      </Link>
      
      <h2>{guia.titulo}</h2>
      <p className="page-subtitle">Modo Interactivo Paso a Paso ({guia.herramienta})</p>

      <div className="pasos-progreso" style={{ display: 'flex', gap: '8px', marginBottom: '32px' }}>
        {pasos.map((_, i) => (
          <div 
            key={i} 
            style={{
              flex: 1, 
              height: '6px', 
              borderRadius: '4px', 
              backgroundColor: i <= pasoActual ? (guia.herramienta === 'Excel' ? '#107c41' : '#d13239') : '#334155',
              transition: 'background-color 0.3s ease'
            }} 
          />
        ))}
      </div>

      <div className="paso-card" style={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '12px', padding: '40px', minHeight: '300px', display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ fontSize: '1.5rem', marginTop: 0, color: '#f8fafc' }}>{paso.titulo}</h3>
        <p style={{ fontSize: '1.2rem', color: '#cbd5e1', lineHeight: 1.6, flex: 1 }}>{paso.descripcion}</p>

        <div className="paso-actions" style={{ display: 'flex', justifyContent: 'space-between', marginTop: '32px', paddingTop: '24px', borderTop: '1px solid #334155' }}>
          <button 
            className="btn-outline" 
            onClick={() => setPasoActual(p => Math.max(0, p - 1))}
            disabled={pasoActual === 0}
            style={{ opacity: pasoActual === 0 ? 0.5 : 1, cursor: pasoActual === 0 ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '8px', width: 'auto' }}
          >
            <ChevronLeft size={20} /> Anterior
          </button>
          
          <button 
            className="btn-primary" 
            onClick={() => {
              if (pasoActual < pasos.length - 1) setPasoActual(p => p + 1);
            }}
            disabled={pasoActual === pasos.length - 1}
            style={{ 
              opacity: pasoActual === pasos.length - 1 ? 0.5 : 1, 
              cursor: pasoActual === pasos.length - 1 ? 'not-allowed' : 'pointer',
              display: 'flex', alignItems: 'center', gap: '8px', 
              backgroundColor: guia.herramienta === 'Excel' ? '#107c41' : '#d13239', color: 'white' 
            }}
          >
             Siguiente <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default GuiaInteractiva;
