import React, { useState, useEffect } from 'react'; // 1. Importando o useEffect e useState
import { useNavigate } from 'react-router-dom';
import axios from 'axios'; // 2. Importando o Axios

function ListaEntregas() {
  const navigate = useNavigate();
  
  // 3. Criando um estado para armazenar as entregas que virão do Back-end
  const [entregas, setEntregas] = useState([]);

  // 4. O useEffect vai rodar assim que o componente aparecer na tela
  useEffect(() => {
    // Função assíncrona que busca os dados na API
    const buscarEntregas = async () => {
      try {
        const resposta = await axios.get('https://sistema-entregas-fszy.onrender.com/api/entregas');
        setEntregas(resposta.data); // Guarda os dados da API no nosso State
      } catch (error) {
        console.error('Erro ao buscar entregas do Back-end:', error);
        alert('Não foi possível carregar a lista de entregas.');
      }
    };

    buscarEntregas();
  }, []); // Vetor de dependências vazio [] significa que roda apenas uma vez ao carregar a página

  const handleVerNoMapa = (id) => {
    navigate(`/mapa/${id}`);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h2>Lista de Entregas</h2>
      
      {/* Se a lista estiver vazia, exibe uma mensagem amigável */}
      {entregas.length === 0 ? (
        <p>Nenhuma entrega cadastrada no momento.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
          <thead>
            <tr style={{ backgroundColor: '#f2f2f2', textAlign: 'left' }}>
              <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Cliente</th>
              <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Data</th>
              <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Origem</th>
              <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Destino</th>
              <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Ações</th>
            </tr>
          </thead>
          <tbody>
            {/* Mapeando o estado "entregas" que veio direto do Node.js */}
            {entregas.map((entrega) => (
              <tr key={entrega.id} style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '12px' }}>{entrega.nomeCliente}</td>
                <td style={{ padding: '12px' }}>{entrega.dataEntrega}</td>
                <td style={{ padding: '12px' }}>{entrega.pontoPartida}</td>
                <td style={{ padding: '12px' }}>{entrega.pontoDestino}</td>
                <td style={{ padding: '12px' }}>
                  <button 
                    onClick={() => handleVerNoMapa(entrega.id)}
                    style={{ padding: '6px 12px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                  >
                    Ver Mapa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ListaEntregas;
