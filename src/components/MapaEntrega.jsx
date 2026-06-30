import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios'; // 1. Importando o Axios

function MapaEntrega() {
  const { id } = useParams(); // Captura o ID da URL (ex: /mapa/2)
  
  // 2. Criando um estado para armazenar os dados da entrega que virão do banco
  const [entrega, setEntrega] = useState(null);
  const [carregando, setCarregando] = useState(true);

  // 3. useEffect para buscar os dados dessa entrega específica ao carregar a tela
  useEffect(() => {
    const buscarEntregaEspecifica = async () => {
      try {
        const resposta = await axios.get('https://sistema-entregas-fszy.onrender.com/api/entregas');
        
        // Como nossa API retorna a lista completa, procuramos a entrega que possui o ID correspondente
        const entregaEncontrada = resposta.data.find(e => e.id === parseInt(id));
        
        if (entregaEncontrada) {
          setEntrega(entregaEncontrada);
        }
        setCarregando(false);
      } catch (error) {
        console.error('Erro ao buscar detalhes da entrega:', error);
        setCarregando(false);
      }
    };

    buscarEntregaEspecifica();
  }, [id]); // Monitora o ID. Se o ID mudar, ele refaz a busca

  if (carregando) {
    return <p style={{ textAlign: 'center', fontFamily: 'sans-serif' }}>Carregando dados do mapa...</p>;
  }

  if (!entrega) {
    return (
      <div style={{ padding: '20px', fontFamily: 'sans-serif', textAlign: 'center' }}>
        <h2>Entrega não encontrada!</h2>
        <Link to="/entregas" style={{ color: '#007bff' }}>Voltar para a lista</Link>
      </div>
    );
  }

  // Links dinâmicos baseados nos dados reais vindos do Node.js!
  const urlLinkExternoMaps = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(entrega.pontoPartida)}&destination=${encodeURIComponent(entrega.pontoDestino)}`;

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h2>Visualização do Trajeto (Entrega #{entrega.id})</h2>
      <p><strong>Cliente:</strong> {entrega.nomeCliente}</p>
      <p><strong>Ponto de Partida:</strong> {entrega.pontoPartida}</p>
      <p><strong>Ponto de Destino:</strong> {entrega.pontoDestino}</p>

      {/* Caixa do Mapa com o botão dinâmico contendo a rota real */}
      <div style={{ 
        width: '100%', 
        height: '400px', 
        backgroundColor: '#e5e3df', 
        borderRadius: '8px', 
        display: 'flex', 
        flexDirection: 'column',
        justifyContent: 'center', 
        alignItems: 'center',
        border: '1px solid #ccc',
        marginBottom: '20px'
      }}>
        <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#333' }}>🗺️ Integração com Google Maps</p>
        <p style={{ padding: '0 20px', textAlign: 'center', color: '#666' }}>
          Pronto para traçar a melhor rota gerada entre <strong>{entrega.pontoPartida}</strong> e <strong>{entrega.pontoDestino}</strong>:
        </p>
        
        <a 
          href={urlLinkExternoMaps} 
          target="_blank" 
          rel="noopener noreferrer"
          style={{
            padding: '10px 20px',
            backgroundColor: '#4285F4',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '4px',
            fontWeight: 'bold',
            marginTop: '10px'
          }}
        >
          Abrir Rota no Google Maps Real 🚀
        </a>
      </div>

      <Link to="/entregas" style={{ color: '#007bff', textDecoration: 'none' }}>← Voltar para a lista</Link>
    </div>
  );
}

export default MapaEntrega;
