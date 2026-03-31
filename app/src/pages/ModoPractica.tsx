import React, { useState } from 'react';
import { tpsMock } from '../data/mockData';
import './Pages.css';

const ModoPractica: React.FC = () => {
  const [tpActivo, setTpActivo] = useState<string>(tpsMock[0].id);
  const [preguntaIndex, setPreguntaIndex] = useState(0);
  const [respuestaElegida, setRespuestaElegida] = useState<number | null>(null);
  const [fase, setFase] = useState<'respondiendo' | 'feedback' | 'resultados'>('respondiendo');
  const [respuestasCorrectas, setRespuestasCorrectas] = useState(0);

  const tpSeleccionado = tpsMock.find(tp => tp.id === tpActivo);
  const consignaActual = tpSeleccionado?.consignas[preguntaIndex];

  const verificarRespuesta = () => {
    if (respuestaElegida === null || !consignaActual) return;
    
    if (respuestaElegida === consignaActual.respuestaCorrectaIndex) {
      setRespuestasCorrectas(prev => prev + 1);
    }
    setFase('feedback');
  };

  const siguientePregunta = () => {
    if (!tpSeleccionado) return;
    
    if (preguntaIndex < tpSeleccionado.consignas.length - 1) {
      setPreguntaIndex(prev => prev + 1);
      setRespuestaElegida(null);
      setFase('respondiendo');
    } else {
      setFase('resultados');
    }
  };

  const reiniciarTP = () => {
    setPreguntaIndex(0);
    setRespuestaElegida(null);
    setFase('respondiendo');
    setRespuestasCorrectas(0);
  };

  const cambiarTp = (id: string) => {
    setTpActivo(id);
    setPreguntaIndex(0);
    setRespuestaElegida(null);
    setFase('respondiendo');
    setRespuestasCorrectas(0);
  };

  if (!tpSeleccionado) return null;

  return (
    <div className="page-container">
      <h2>Modo Práctica (Paso a Paso)</h2>
      <p className="page-subtitle">Resolviendo los Trabajos Prácticos del MVP.</p>

      <div className="tp-tabs">
        {tpsMock.map(tp => (
          <button 
            key={tp.id} 
            className={`tab-btn ${tpActivo === tp.id ? 'active' : ''}`}
            onClick={() => cambiarTp(tp.id)}
          >
            TP {tp.numero}: {tp.titulo}
          </button>
        ))}
      </div>

      <div className="tp-content">
        <h3>Trabajo Práctico N° {tpSeleccionado.numero}</h3>

        {fase === 'resultados' ? (
          <div className="resultados-finales" style={{ textAlign: 'center', padding: '40px' }}>
            <h2 style={{ color: '#4ade80', fontSize: '2.5rem', marginBottom: '16px' }}>¡TP Completado!</h2>
            <p style={{ fontSize: '1.2rem', color: '#f8fafc' }}>
              Obtuviste {respuestasCorrectas} correctas de {tpSeleccionado.consignas.length} preguntas.
            </p>
            <button className="btn-primary" onClick={reiniciarTP} style={{ marginTop: '24px' }}>
              Volver a intentarlo
            </button>
          </div>
        ) : (
          consignaActual && (
            <div className="consigna-view">
              <div className="progreso" style={{ marginBottom: '24px', color: '#94a3b8' }}>
                Pregunta {preguntaIndex + 1} de {tpSeleccionado.consignas.length}
              </div>

              <div className="consigna-card">
                <p className="pregunta-texto" style={{ fontSize: '1.3rem' }}>{consignaActual.pregunta}</p>
                
                <div className="opciones-lista">
                  {consignaActual.opciones.map((opcion, i) => {
                    const esLaElegida = respuestaElegida === i;
                    const esLaCorrecta = i === consignaActual.respuestaCorrectaIndex;
                    
                    let estadoClase = '';
                    if (fase === 'feedback') {
                      if (esLaCorrecta) estadoClase = 'correcta';
                      else if (esLaElegida && !esLaCorrecta) estadoClase = 'incorrecta';
                    } else if (esLaElegida) {
                      estadoClase = 'seleccionada';
                    }

                    return (
                      <label 
                        key={i} 
                        className={`opcion-label ${estadoClase}`}
                        style={{
                          pointerEvents: fase === 'feedback' ? 'none' : 'auto',
                          borderColor: estadoClase === 'correcta' ? '#4ade80' : estadoClase === 'incorrecta' ? '#ef4444' : undefined,
                          backgroundColor: estadoClase === 'correcta' ? 'rgba(74, 222, 128, 0.1)' : estadoClase === 'incorrecta' ? 'rgba(239, 68, 68, 0.1)' : undefined
                        }}
                      >
                        <input 
                          type="radio" 
                          name="pregunta" 
                          value={i} 
                          checked={esLaElegida}
                          onChange={() => setRespuestaElegida(i)}
                          disabled={fase === 'feedback'}
                        />
                        {opcion}
                        {fase === 'feedback' && esLaCorrecta && <span style={{ marginLeft: 'auto', color: '#4ade80' }}>✓ Correcta</span>}
                        {fase === 'feedback' && esLaElegida && !esLaCorrecta && <span style={{ marginLeft: 'auto', color: '#ef4444' }}>✗ Incorrecta</span>}
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="tp-actions" style={{ marginTop: '32px' }}>
                {fase === 'respondiendo' ? (
                  <button 
                    className="btn-primary" 
                    onClick={verificarRespuesta}
                    disabled={respuestaElegida === null}
                    style={{ opacity: respuestaElegida === null ? 0.5 : 1, cursor: respuestaElegida === null ? 'not-allowed' : 'pointer' }}
                  >
                    Verificar Respuesta
                  </button>
                ) : (
                  <button className="btn-primary" onClick={siguientePregunta} style={{ backgroundColor: '#38bdf8', color: '#0f172a' }}>
                    {preguntaIndex < tpSeleccionado.consignas.length - 1 ? 'Siguiente Pregunta' : 'Ver Resultados Finales'}
                  </button>
                )}
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default ModoPractica;
