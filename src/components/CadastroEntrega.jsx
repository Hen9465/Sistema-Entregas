import React, { useState } from 'react';
import axios from 'axios'; // Importando o Axios para consumir a API

function CadastroEntrega() {
  // Estados para gerenciar as informações do formulário de forma controlada
  const [nomeCliente, setNomeCliente] = useState('');
  const [dataEntrega, setDataEntrega] = useState('');
  const [pontoPartida, setPontoPartida] = useState('');
  const [pontoDestino, setPontoDestino] = useState('');

  // Função executada ao submeter o formulário
  const handleSubmit = async (event) => {
    event.preventDefault(); // Impede o recarregamento da página

    // Cria o objeto JSON com os valores atuais dos estados
    const novaEntrega = {
      nomeCliente,
      dataEntrega,
      pontoPartida,
      pontoDestino,
    };

    try {
      // Envia os dados para a API em Node.js usando o método POST
      const resposta = await axios.post('https://sistema-entregas-fszy.onrender.com/api/entregas', novaEntrega);
      
      console.log('Resposta do Servidor:', resposta.data);
      alert('Entrega cadastrada com sucesso! 🎉');
      
      // Limpa os campos do formulário para novos cadastros
      setNomeCliente('');
      setDataEntrega('');
      setPontoPartida('');
      setPontoDestino('');
    } catch (error) {
      console.error('Erro ao conectar com a API:', error);
      alert('Ops! Ocorreu um erro ao tentar cadastrar.');
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h2>Cadastro de Entrega</h2>
      <form onSubmit={handleSubmit}>
        
        {/* Campo: Nome do Cliente */}
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Nome do Cliente:</label>
          <input 
            type="text" 
            value={nomeCliente} 
            onChange={(e) => setNomeCliente(e.target.value)} 
            placeholder="Digite o nome do cliente"
            required
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>

        {/* Campo: Data de Entrega */}
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Data de Entrega:</label>
          <input 
            type="date" 
            value={dataEntrega} 
            onChange={(e) => setDataEntrega(e.target.value)} 
            required
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>

        {/* Campo: Ponto de Partida */}
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Ponto de Partida (Endereço ou Coordenadas):</label>
          <input 
            type="text" 
            value={pontoPartida} 
            onChange={(e) => setPontoPartida(e.target.value)} 
            placeholder="Ex: Rua das Flores, 123 ou -23.55, -46.63"
            required
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>

        {/* Campo: Ponto de Destino */}
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Ponto de Destino (Endereço ou Coordenadas):</label>
          <input 
            type="text" 
            value={pontoDestino} 
            onChange={(e) => setPontoDestino(e.target.value)} 
            placeholder="Ex: Av. Paulista, 1000 ou -23.56, -46.64"
            required
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>

        {/* Botão de Envio */}
        <button type="submit" style={{ padding: '10px', width: '100%', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
          Cadastrar Entrega
        </button>
      </form>
    </div>
  );
}

export default CadastroEntrega;
