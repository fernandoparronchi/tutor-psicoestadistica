import React from 'react';
import { unidadesMock } from '../data/mockData';
import { BookOpen, CheckCircle, BarChart } from 'lucide-react';
import './Pages.css';
import { Link } from 'react-router-dom';

const Dashboard: React.FC = () => {
  return (
    <div className="page-container">
      <h2>¡Bienvenido al Tutor!</h2>
      <p className="page-subtitle">Progreso de tu estudio en Psicoestadística I (MVP)</p>

      <div className="stats-grid">
        <div className="stat-card">
          <BookOpen className="stat-icon text-blue" />
          <div className="stat-info">
            <h3>Unidades Disponibles</h3>
            <p>{unidadesMock.length}</p>
          </div>
        </div>
        <div className="stat-card">
          <CheckCircle className="stat-icon text-green" />
          <div className="stat-info">
            <h3>TPs para resolver</h3>
            <p>2</p>
          </div>
        </div>
        <div className="stat-card">
          <BarChart className="stat-icon text-purple" />
          <div className="stat-info">
            <h3>Nivel Actual</h3>
            <p>Inicial</p>
          </div>
        </div>
      </div>

      <div className="quick-actions">
        <h3>¿Qué querés estudiar hoy?</h3>
        <div className="actions-grid">
          <Link to="/teoria" className="action-card">
            <h4>📖 Repasar Teoría</h4>
            <p>Leé los apuntes de la Unidad 1 y 2.</p>
          </Link>
          <Link to="/practica" className="action-card">
            <h4>📝 Resolver TP</h4>
            <p>Poné a prueba tu conocimiento con autoevaluaciones.</p>
          </Link>
          <Link to="/software" className="action-card">
            <h4>💻 Aprender Software</h4>
            <p>Mirá las guías paso a paso de Excel y SPSS.</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
