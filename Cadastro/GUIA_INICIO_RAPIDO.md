# 🚀 Guia de Início Rápido - Cadastro de Alunos

## ⚡ Iniciar a Aplicação em 2 Passos

### 1️⃣ Abra um Terminal e Execute:
```bash
cd "c:\Users\Accel\Desktop\React Consumindo API com JSON Server\Cadastro"
npm run server
```

**Resultado esperado:**
```
✓ JSON Server rodando em http://localhost:3001
```

### 2️⃣ Abra um NOVO Terminal e Execute:
```bash
cd "c:\Users\Accel\Desktop\React Consumindo API com JSON Server\Cadastro"
npm run dev
```

**Resultado esperado:**
```
✓ Vite rodando em http://localhost:5174/
```

### 3️⃣ Abra no Navegador:
📱 [http://localhost:5174](http://localhost:5174)

---

## 📝 Como Usar a Aplicação

### ✅ Adicionar um Novo Aluno

1. Preencha o **Formulário** com os dados:
   - **Nome do Aluno** (obrigatório)
   - **Email** (obrigatório)
   - **Matrícula** (obrigatório)
   - **Telefone** (obrigatório)
   - **Curso** (obrigatório)

2. Clique no botão **"✅ Adicionar Aluno"**

3. ✨ O aluno será adicionado à tabela automaticamente!

### 🗑️ Deletar um Aluno

1. Localize o aluno na tabela
2. Clique no botão **"🗑️ Deletar"** na linha correspondente
3. Confirme a exclusão
4. O aluno será removido da lista

### 📊 Visualizar a Lista

- A tabela mostra todos os alunos cadastrados
- Exibe: ID, Nome, Email, Matrícula, Telefone, Curso
- Contador de alunos na seção de listagem

---

## 🔗 URLs Importantes

| Serviço | URL |
|---------|-----|
| Aplicação React | http://localhost:5174 |
| API JSON Server | http://localhost:3001 |
| Dados da API | http://localhost:3001/alunos |

---

## 📂 Arquivo de Dados

O arquivo `db.json` armazena todos os alunos:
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

**Os dados são salvos automaticamente!** 💾

---

## ⚙️ Troubleshooting

### ❌ Erro: "Erro ao conectar com a API"
**Solução:** Certifique-se que o JSON Server está rodando (`npm run server`)

### ❌ Erro: "Porta já em uso"
**Solução:** 
- Feche outros aplicativos usando a porta
- Ou abra `package.json` e altere a porta

### ❌ Dados não persistem
**Solução:** Verifique se o `db.json` existe na raiz do projeto

---

## 🎯 Recursos da Aplicação

✅ **React 19** - Framework moderno  
✅ **Vite** - Build tool rápido  
✅ **JSON Server** - API fake  
✅ **Fetch API** - Requisições HTTP  
✅ **useState** - Gerenciamento de estado  
✅ **useEffect** - Efeitos colaterais  
✅ **Validação** - Formulário validado  
✅ **Responsivo** - Funciona em mobile  
✅ **Interface Clara** - Fácil de usar  

---

## 📋 Requisitos Atendidos ✓

✅ React + Vite  
✅ db.json configurado  
✅ JSON Server funcionando  
✅ Listagem com fetch  
✅ useState e useEffect  
✅ Formulário com 5+ campos  
✅ Cadastro de registros  
✅ Atualização automática de lista  
✅ Interface organizada  

---

## 🎨 Customização

### Alterar Porto do JSON Server
Em `package.json`, altere a linha:
```json
"server": "json-server --watch db.json --port 3001"
```

### Alterar Porto do Vite
Em `vite.config.js`, adicione:
```javascript
server: {
  port: 3000
}
```

---

## 📞 Dúvidas Frequentes

**P: Preciso instalar algo a mais?**  
R: Não! Já foi instalado com `npm install`

**P: Os dados são salvos permanentemente?**  
R: Sim! No arquivo `db.json`

**P: Posso adicionar mais campos ao formulário?**  
R: Sim! Edite `src/App.jsx` e adicione os campos

**P: Posso usar em produção?**  
R: Sim! Execute `npm run build` para gerar arquivos otimizados

---

## 🚀 Comandos Úteis

```bash
# Iniciar desenvolvimento
npm run dev

# Iniciar JSON Server
npm run server

# Build para produção
npm run build

# Verificar erros
npm run lint

# Visualizar build
npm run preview
```

---

**Desenvolvido com ❤️ | React + Vite + JSON Server**

Bom uso! 🎉
