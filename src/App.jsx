import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import CadastroEntrega from './components/CadastroEntrega';
import ListaEntregas from './components/ListaEntrega';
import MapaEntrega from './components/MapaEntrega'; // 1. Importar o Mapa

function App() {
  return (
    <BrowserRouter>
      <div style={{ fontFamily: 'sans-serif' }}>
        
        <nav style={{ padding: '15px', backgroundColor: '#333', display: 'flex', gap: '20px', justifyContent: 'center' }}>
          <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Cadastrar Entrega</Link>
          <Link to="/entregas" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Lista de Entregas</Link>
        </nav>

        <div style={{ marginTop: '20px' }}>
          <Routes>
            <Route path="/" element={<CadastroEntrega />} />
            <Route path="/entregas" element={<ListaEntregas />} />
            {/* 2. Nova Rota Dinâmica que aceita o ID da entrega */}
            <Route path="/mapa/:id" element={<MapaEntrega />} />
          </Routes>
        </div>

      </div>
    </BrowserRouter>
  );
}

export default App;