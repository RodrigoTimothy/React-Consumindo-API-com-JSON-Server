# 📚 Documentação Técnica - Cadastro de Alunos

## 🏗️ Arquitetura da Aplicação

```
Frontend (React + Vite)          Backend (JSON Server)
      ↓                                 ↓
App.jsx ←→ fetch API ←→ http://localhost:3001/alunos
      ↓                                 ↓
Estados (useState)              db.json (Banco de Dados)
```

---

## 📁 Estrutura de Arquivos

```
Cadastro/
├── 📄 package.json              # Dependências e scripts
├── 📄 db.json                   # Base de dados JSON
├── 📄 vite.config.js            # Configuração Vite
├── 📄 eslint.config.js          # Configuração ESLint
├── 📄 index.html                # HTML principal
├── 📄 README.md                 # Documentação principal
├── 📄 GUIA_INICIO_RAPIDO.md     # Guia de início rápido
├── public/                      # Arquivos estáticos
└── src/
    ├── main.jsx                 # Ponto de entrada
    ├── App.jsx                  # Componente principal
    ├── App.css                  # Estilos do App
    ├── index.css                # Estilos globais
    └── assets/                  # Imagens
```

---

## 🔌 Componentes e Hooks

### App.jsx - Componente Principal

**Estados (useState):**
```javascript
const [alunos, setAlunos] = useState([])        // Lista de alunos
const [carregando, setCarregando] = useState()  // Indicador de carregamento
const [formulario, setFormulario] = useState({  // Dados do formulário
  nome: '',
  email: '',
  matricula: '',
  telefone: '',
  curso: ''
})
```

**Efeitos (useEffect):**
```javascript
useEffect(() => {
  buscarAlunos()  // Carrega alunos ao montar
}, [])
```

---

## 🔄 Fluxo de Dados

### 1. Carregamento Inicial (useEffect)
```
Componente monta
    ↓
useEffect com dependency []
    ↓
buscarAlunos() é chamada
    ↓
fetch GET /alunos
    ↓
setAlunos(dados) atualiza estado
    ↓
Componente renderiza com dados
```

### 2. Cadastro de Aluno
```
Usuário preenche formulário
    ↓
Clica "Adicionar Aluno"
    ↓
handleAdicionarAluno() é chamada
    ↓
Validação dos campos
    ↓
fetch POST /alunos com dados
    ↓
Sucesso: alerta + limpa formulário
    ↓
buscarAlunos() recarrega lista
    ↓
setAlunos com dados atualizados
```

### 3. Deletar Aluno
```
Usuário clica "Deletar"
    ↓
Confirmação do usuário
    ↓
handleDeletarAluno(id) é chamada
    ↓
fetch DELETE /alunos/:id
    ↓
buscarAlunos() recarrega lista
    ↓
Tabela atualiza automaticamente
```

---

## 🔗 Endpoints da API

**Base URL:** `http://localhost:3001`

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/alunos` | Lista todos os alunos |
| GET | `/alunos/:id` | Retorna um aluno |
| POST | `/alunos` | Cria novo aluno |
| PUT | `/alunos/:id` | Atualiza um aluno |
| DELETE | `/alunos/:id` | Deleta um aluno |

---

## 📊 Estrutura de Dados (Aluno)

```json
{
  "id": 1,
  "nome": "João Silva",
  "email": "joao@email.com",
  "matricula": "2024001",
  "telefone": "(11) 98765-4321",
  "curso": "Engenharia de Software"
}
```

---

## 🎨 Estilos e Design

### Paleta de Cores
```css
--cor-primaria: #4f46e5          /* Indigo */
--cor-sucesso: #10b981           /* Verde */
--cor-perigo: #ef4444            /* Vermelho */
--cor-fundo: #f8fafc             /* Azul claro */
--cor-fundo-card: #ffffff        /* Branco */
--cor-texto: #1e293b             /* Cinza escuro */
```

### Layout
- **Grid Layout** para organizar seções
- **Flexbox** para alinhamento
- **Responsivo** para mobile, tablet e desktop
- **Transições suaves** para melhor UX

---

## 🧪 Validações Implementadas

```javascript
✓ Nome obrigatório
✓ Email obrigatório
✓ Matrícula obrigatória
✓ Telefone obrigatório
✓ Curso obrigatório
✓ Trimming de strings vazias
✓ Alerta em caso de erro
```

---

## 📱 Responsividade

```css
/* Desktop (1200px+) */
- Grid 2 colunas (formulário + listagem)
- Tabela completa

/* Tablet (768px - 1024px) */
- Ajustes de padding
- Fonte reduzida

/* Mobile (até 768px) */
- Grid 1 coluna (stack vertical)
- Tabela adaptada
- Botões ajustados
```

---

## 🔐 Tratamento de Erros

```javascript
try {
  // Requisição à API
  const resposta = await fetch(...)
  const dados = await resposta.json()
} catch (erro) {
  console.error(erro)
  alert('Erro ao conectar com a API')
}
```

---

## ⚡ Performance

- **Lazy Loading**: Dados carregados apenas ao montar
- **Estado Otimizado**: Re-render apenas quando necessário
- **Validação Local**: Evita requisições desnecessárias
- **Feedback Visual**: Botão desabilitado durante requisição

---

## 🚀 Scripts Disponíveis

```bash
npm run dev              # Inicia servidor Vite (porta 5173/5174)
npm run server           # Inicia JSON Server (porta 3001)
npm run build            # Build para produção
npm run preview          # Visualiza build
npm run lint             # Verifica erros ESLint
```

---

## 📦 Dependências

```json
{
  "react": "^19.2.6",
  "react-dom": "^19.2.6",
  "json-server": "^0.17.4"
}
```

---

## 🔧 Configurações

### Vite (vite.config.js)
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

### JSON Server (package.json)
```json
"server": "json-server --watch db.json --port 3001"
```

---

## 🧠 Fluxo de Componente React

```
[App Component]
    ↓
[State Management]
├─ alunos (lista)
├─ carregando (loading)
└─ formulario (inputs)
    ↓
[Effects]
└─ useEffect: busca dados ao montar
    ↓
[Handlers]
├─ handleInputChange: atualiza form
├─ handleAdicionarAluno: POST request
├─ handleDeletarAluno: DELETE request
└─ buscarAlunos: GET request
    ↓
[Render]
├─ Header (branding)
├─ Seção Formulário
├─ Seção Listagem
└─ Rodapé (instruções)
```

---

## 📊 State Diagram

```
┌─────────────────┐
│   Aplicação     │
│    Iniciada     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   useEffect     │◄──── buscarAlunos()
│  carrega dados  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Renderiza      │
│   Lista de      │
│   Alunos        │
└────────┬────────┘
    │    │    │
    ▼    ▼    ▼
 [Delete] [Delete] [Delete]
    │    │    │
    └────┼────┘
         ▼
    [Formulário]
         │
         ▼
   [Novo Aluno]
         │
         ▼
   [Re-render]
```

---

## 🎯 Requisitos Atendidos

✅ **React + Vite**
- Projeto criado com Vite
- React 19.2.6 integrado
- Hot Module Replacement ativo

✅ **db.json**
- Arquivo de dados JSON configurado
- 3 alunos iniciais
- Estrutura bem definida

✅ **JSON Server**
- Rodando localmente na porta 3001
- Fornece API REST completa
- Dados persistem em db.json

✅ **Listagem com Fetch**
- GET request ao iniciar
- Fetch API utilizado
- Dados renderizados em tabela

✅ **useState e useEffect**
- useState para gerenciar estados
- useEffect para buscar dados
- Dependency arrays configurados

✅ **Formulário com 5+ Campos**
- Nome do Aluno
- Email
- Matrícula
- Telefone
- Curso

✅ **Cadastro de Registros**
- POST request implementado
- Validação de campos
- Sucesso confirmado

✅ **Atualização Automática**
- Lista recarrega após cadastro
- Lista recarrega após exclusão
- Estado sempre sincronizado

✅ **Interface Organizada**
- Layout com 2 seções
- Cores profissionais
- Responsiva
- Fácil de entender

---

## 📝 Notas de Desenvolvimento

1. **CORS**: Não há CORS configurado pois ambos os servidores rodam localmente
2. **Validação**: Apenas frontend; adicione backend se necessário
3. **Autenticação**: Não implementada; adicione conforme necessário
4. **Storage**: Apenas em db.json; sem persistência em nuvem
5. **Testes**: Framework não configurado; adicione React Testing Library se precisar

---

## 🔮 Melhorias Futuras

- [ ] Editar alunos (UPDATE)
- [ ] Buscar/Filtrar alunos
- [ ] Ordenar colunas da tabela
- [ ] Paginação
- [ ] Testes unitários
- [ ] TypeScript
- [ ] Autenticação
- [ ] Backend em Node.js/Express
- [ ] Banco de dados real (MongoDB/PostgreSQL)
- [ ] Deploy na nuvem

---

**Desenvolvido com ❤️ usando React + Vite + JSON Server**
