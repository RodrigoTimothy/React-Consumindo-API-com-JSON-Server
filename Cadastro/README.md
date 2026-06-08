# 📚 Cadastro de Alunos - React + Vite + JSON Server

Aplicação completa para gerenciar cadastro de alunos consumindo dados de uma API fake criada com JSON Server.

## ✨ Características

✅ **React 19** com Vite  
✅ **JSON Server** para simular API  
✅ **Fetch API** para requisições HTTP  
✅ **Hooks React**: useState e useEffect  
✅ **Formulário** com 5 campos (Nome, Email, Matrícula, Telefone, Curso)  
✅ **Listagem** de alunos em tabela  
✅ **Cadastro** de novos alunos  
✅ **Delete** de alunos  
✅ **Interface** moderna e responsiva  

## 🚀 Instalação e Execução

### 1. Instalar Dependências

```bash
npm install
```

### 2. Executar em Dois Terminais

#### Terminal 1 - Iniciar a aplicação React:
```bash
npm run dev
```

A aplicação estará disponível em: **http://localhost:5173**

#### Terminal 2 - Iniciar o JSON Server:
```bash
npm run server
```

O JSON Server estará rodando em: **http://localhost:3001**

## 📋 Como Usar

1. **Abra a aplicação** em `http://localhost:5173`
2. **Preencha o formulário** com os dados do aluno
3. **Clique em "Adicionar Aluno"** para cadastrar
4. **Visualize** a lista de alunos na tabela
5. **Delete um aluno** clicando no botão "Deletar"

## 📁 Estrutura do Projeto

```
Cadastro/
├── src/
│   ├── App.jsx          # Componente principal com lógica
│   ├── App.css          # Estilos da aplicação
│   ├── index.css        # Estilos globais
│   ├── main.jsx         # Ponto de entrada
│   └── assets/          # Imagens e ícones
├── db.json              # Base de dados fake (JSON Server)
├── package.json         # Dependências e scripts
├── vite.config.js       # Configuração do Vite
└── README.md            # Este arquivo
```

## 🗄️ Base de Dados (db.json)

A aplicação usa um arquivo `db.json` que simula uma API REST:

```json
{
  "alunos": [
    {
      "id": 1,
      "nome": "João Silva",
      "email": "joao@email.com",
      "matricula": "2024001",
      "telefone": "(11) 98765-4321",
      "curso": "Engenharia de Software"
    }
  ]
}
```

## 🔗 Endpoints da API

Todos os endpoints rodam em `http://localhost:3001`:

- **GET** `/alunos` - Lista todos os alunos
- **GET** `/alunos/:id` - Retorna um aluno específico
- **POST** `/alunos` - Cria um novo aluno
- **PUT** `/alunos/:id` - Atualiza um aluno
- **DELETE** `/alunos/:id` - Deleta um aluno

## 🛠️ Scripts Disponíveis

```bash
npm run dev        # Inicia o servidor de desenvolvimento (Vite)
npm run server     # Inicia o JSON Server na porta 3001
npm run build      # Faz o build para produção
npm run preview    # Visualiza o build de produção
npm run lint       # Verifica erros com ESLint
```

## 📱 Responsividade

A aplicação é totalmente responsiva e funciona bem em:
- Desktop (1200px+)
- Tablet (768px - 1024px)
- Mobile (até 768px)

## 🎨 Paleta de Cores

- **Primária**: #4f46e5 (Indigo)
- **Sucesso**: #10b981 (Verde)
- **Perigo**: #ef4444 (Vermelho)
- **Fundo**: #f8fafc (Azul claro)

## 💻 Requisitos

- Node.js 16+
- npm 8+

## 🔍 Testando a Aplicação

1. **Adicionar alunos** pelo formulário
2. **Atualizar a página** - Os dados devem persistir
3. **Deletar alunos** - Confirme a exclusão
4. **Verificar db.json** - Os dados são salvos automaticamente

## ⚙️ Configuração da API

A URL da API está configurada em `App.jsx`:

```javascript
const API_URL = 'http://localhost:3001/alunos'
```

Se precisar mudar a porta, atualize este valor e o comando no `package.json`.

## 📝 Notas Importantes

⚠️ **JSON Server deve estar rodando** para que a aplicação funcione  
⚠️ **Não feche o terminal do JSON Server** durante o uso  
⚠️ **Os dados são salvos em db.json** - Reiniciar não perde dados

## 🚀 Deploy

Para fazer deploy da aplicação:

```bash
npm run build
```

Será criada uma pasta `dist/` com os arquivos prontos para produção.

## 📚 Requisitos Atendidos

✅ React + Vite  
✅ db.json configurado  
✅ JSON Server funcionando  
✅ Listagem com fetch  
✅ useState e useEffect  
✅ Formulário com 5+ campos  
✅ Cadastro de registros  
✅ Atualização de lista após cadastro  
✅ Interface organizada  

---

**Desenvolvido com ❤️ usando React + Vite + JSON Server**
