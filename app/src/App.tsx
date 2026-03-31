import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import ModoTeoria from './pages/ModoTeoria';
import ModoPractica from './pages/ModoPractica';
import GuiasSoftware from './pages/GuiasSoftware';
import GuiaInteractiva from './pages/GuiaInteractiva';
import './index.css';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="teoria" element={<ModoTeoria />} />
          <Route path="practica" element={<ModoPractica />} />
          <Route path="software" element={<GuiasSoftware />} />
          <Route path="software/:id" element={<GuiaInteractiva />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
