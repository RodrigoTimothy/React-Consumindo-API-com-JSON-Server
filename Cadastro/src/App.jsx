import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [alunos, setAlunos] = useState([])
  const [carregando, setCarregando] = useState(false)
  const [formulario, setFormulario] = useState({
    nome: '',
    email: '',
    matricula: '',
    telefone: '',
    curso: ''
  })

  const API_URL = 'http://localhost:3001/alunos'

  // Buscar alunos da API ao montar o componente
  useEffect(() => {
    buscarAlunos()
  }, [])

  // Função para buscar alunos
  const buscarAlunos = async () => {
    try {
      setCarregando(true)
      const resposta = await fetch(API_URL)
      const dados = await resposta.json()
      setAlunos(dados)
    } catch (erro) {
      console.error('Erro ao buscar alunos:', erro)
      alert('Erro ao carregar alunos da API')
    } finally {
      setCarregando(false)
    }
  }

  // Controlar mudanças no formulário
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormulario({
      ...formulario,
      [name]: value
    })
  }

  // Validar formulário
  const validarFormulario = () => {
    if (!formulario.nome.trim()) {
      alert('Por favor, preencha o nome do aluno')
      return false
    }
    if (!formulario.email.trim()) {
      alert('Por favor, preencha o email')
      return false
    }
    if (!formulario.matricula.trim()) {
      alert('Por favor, preencha a matrícula')
      return false
    }
    if (!formulario.telefone.trim()) {
      alert('Por favor, preencha o telefone')
      return false
    }
    if (!formulario.curso.trim()) {
      alert('Por favor, preencha o curso')
      return false
    }
    return true
  }

  // Adicionar novo aluno
  const handleAdicionarAluno = async (e) => {
    e.preventDefault()

    if (!validarFormulario()) {
      return
    }

    try {
      setCarregando(true)
      const resposta = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formulario)
      })

      if (resposta.ok) {
        alert('Aluno cadastrado com sucesso!')
        setFormulario({
          nome: '',
          email: '',
          matricula: '',
          telefone: '',
          curso: ''
        })
        await buscarAlunos()
      } else {
        alert('Erro ao cadastrar aluno')
      }
    } catch (erro) {
      console.error('Erro ao cadastrar aluno:', erro)
      alert('Erro ao conectar com a API')
    } finally {
      setCarregando(false)
    }
  }

  // Deletar aluno
  const handleDeletarAluno = async (id) => {
    if (window.confirm('Tem certeza que deseja deletar este aluno?')) {
      try {
        setCarregando(true)
        const resposta = await fetch(`${API_URL}/${id}`, {
          method: 'DELETE'
        })

        if (resposta.ok) {
          alert('Aluno deletado com sucesso!')
          await buscarAlunos()
        } else {
          alert('Erro ao deletar aluno')
        }
      } catch (erro) {
        console.error('Erro ao deletar aluno:', erro)
        alert('Erro ao conectar com a API')
      } finally {
        setCarregando(false)
      }
    }
  }

  return (
    <div className="container">
      <header className="header">
        <h1>📚 Cadastro de Alunos</h1>
      </header>

      <div className="conteudo">
        {/* Seção de Formulário */}
        <section className="secao-formulario">
          <h2>Adicionar Novo Aluno</h2>
          <form onSubmit={handleAdicionarAluno} className="formulario">
            <div className="grupo-campos">
              <div className="campo">
                <label htmlFor="nome">Nome do Aluno *</label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  value={formulario.nome}
                  onChange={handleInputChange}
                  placeholder="Ex: João Silva"
                  disabled={carregando}
                />
              </div>

              <div className="campo">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formulario.email}
                  onChange={handleInputChange}
                  placeholder="Ex: joao@email.com"
                  disabled={carregando}
                />
              </div>
            </div>

            <div className="grupo-campos">
              <div className="campo">
                <label htmlFor="matricula">Matrícula *</label>
                <input
                  type="text"
                  id="matricula"
                  name="matricula"
                  value={formulario.matricula}
                  onChange={handleInputChange}
                  placeholder="Ex: 2024001"
                  disabled={carregando}
                />
              </div>

              <div className="campo">
                <label htmlFor="telefone">Telefone *</label>
                <input
                  type="tel"
                  id="telefone"
                  name="telefone"
                  value={formulario.telefone}
                  onChange={handleInputChange}
                  placeholder="Ex: (11) 98765-4321"
                  disabled={carregando}
                />
              </div>
            </div>

            <div className="grupo-campos">
              <div className="campo">
                <label htmlFor="curso">Curso *</label>
                <input
                  type="text"
                  id="curso"
                  name="curso"
                  value={formulario.curso}
                  onChange={handleInputChange}
                  placeholder="Ex: Engenharia de Software"
                  disabled={carregando}
                />
              </div>
            </div>

            <button
              type="submit"
              className="botao-adicionar"
              disabled={carregando}
            >
              {carregando ? 'Enviando...' : '✅ Adicionar Aluno'}
            </button>
          </form>
        </section>

        {/* Seção de Listagem */}
        <section className="secao-listagem">
          <h2>Lista de Alunos ({alunos.length})</h2>

          {carregando && !alunos.length && (
            <div className="mensagem-carregamento">Carregando alunos...</div>
          )}

          {!carregando && alunos.length === 0 && (
            <div className="mensagem-vazia">
              Nenhum aluno cadastrado ainda. Adicione um novo!
            </div>
          )}

          {alunos.length > 0 && (
            <div className="tabela-container">
              <table className="tabela">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Nome</th>
                    <th>Email</th>
                    <th>Matrícula</th>
                    <th>Telefone</th>
                    <th>Curso</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {alunos.map((aluno) => (
                    <tr key={aluno.id}>
                      <td>{aluno.id}</td>
                      <td>{aluno.nome}</td>
                      <td>{aluno.email}</td>
                      <td>{aluno.matricula}</td>
                      <td>{aluno.telefone}</td>
                      <td>{aluno.curso}</td>
                      <td>
                        <button
                          className="botao-deletar"
                          onClick={() => handleDeletarAluno(aluno.id)}
                          disabled={carregando}
                          title="Deletar aluno"
                        >
                          🗑️ Deletar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>

      <footer className="rodape">
        <p>
          💡 Certifique-se de que o JSON Server está rodando em{' '}
          <strong>http://localhost:3001</strong>
        </p>
        <p>Abra outro terminal e execute: <code>npm run server</code></p>
      </footer>
    </div>
  )
}

export default App
