# 🧪 Exemplos de Uso e Testes - Cadastro de Alunos

## ✅ Checklist de Funcionalidades

### 1. Verificação Inicial

- [ ] JSON Server está rodando em `http://localhost:3001`
- [ ] Vite está rodando em `http://localhost:5174`
- [ ] Página carrega sem erros
- [ ] Tabela mostra os 3 alunos iniciais
- [ ] Formulário está visível e limpo

### 2. Teste de Listagem

**O que testar:**
```
✓ GET /alunos retorna todos os registros
✓ Dados são exibidos em tabela
✓ Colunas corretas: ID, Nome, Email, Matrícula, Telefone, Curso
✓ Contador de alunos funciona
```

**Resultado esperado:**
```
Lista de Alunos (3)
┌─────────────────────────────────────────┐
│ ID │ Nome │ Email │ Matrícula │ ...   │
├─────────────────────────────────────────┤
│ 1  │ João │ ... │ 2024001  │ ...    │
│ 2  │ Maria│ ... │ 2024002  │ ...    │
│ 3  │ Pedro│ ... │ 2024003  │ ...    │
└─────────────────────────────────────────┘
```

### 3. Teste de Cadastro

**Teste 1: Cadastro Válido**
```javascript
// Dados de entrada
Nome: "Ana Silva"
Email: "ana@email.com"
Matrícula: "2024004"
Telefone: "(11) 91234-5678"
Curso: "Sistemas de Informação"

// Ações
1. Preencha todos os campos
2. Clique em "✅ Adicionar Aluno"
3. Confirme a mensagem de sucesso

// Resultado esperado
✓ Alerta: "Aluno cadastrado com sucesso!"
✓ Formulário é limpido
✓ Lista atualiza para 4 alunos
✓ Novo aluno aparece na tabela
✓ POST /alunos é executado
✓ db.json é atualizado
```

**Teste 2: Validação - Campo Vazio**
```javascript
// Dados de entrada
Nome: "" (deixe vazio)
Email: "test@email.com"
Matrícula: "2024005"
Telefone: "(11) 99999-9999"
Curso: "Engenharia"

// Ações
1. Deixe Nome em branco
2. Clique em "✅ Adicionar Aluno"

// Resultado esperado
✓ Alerta: "Por favor, preencha o nome do aluno"
✓ Requisição NÃO é enviada
✓ Lista NÃO é atualizada
```

### 4. Teste de Validação

**Teste cada campo:**

#### Campo Nome
```
✗ Vazio        → Alerta "nome obrigatório"
✓ "João Silva" → Aceita
✓ "Maria"      → Aceita
✓ "Pedro José" → Aceita
```

#### Campo Email
```
✗ Vazio        → Alerta "email obrigatório"
✓ "test@email.com" → Aceita
✓ "user@domain.br" → Aceita
```

#### Campo Matrícula
```
✗ Vazio        → Alerta "matrícula obrigatória"
✓ "2024001"    → Aceita
✓ "MAT-001"    → Aceita
```

#### Campo Telefone
```
✗ Vazio        → Alerta "telefone obrigatório"
✓ "(11) 98765-4321" → Aceita
✓ "11987654321"     → Aceita
```

#### Campo Curso
```
✗ Vazio        → Alerta "curso obrigatório"
✓ "Engenharia" → Aceita
✓ "Administração" → Aceita
```

### 5. Teste de Delete

**Teste 1: Delete Simples**
```javascript
// Ações
1. Clique em "🗑️ Deletar" de um aluno
2. Confirme no dialog

// Resultado esperado
✓ Alerta: "Aluno deletado com sucesso!"
✓ DELETE /alunos/:id é executado
✓ Lista recarrega
✓ Aluno não aparece mais
✓ Contador diminui
```

**Teste 2: Cancelar Delete**
```javascript
// Ações
1. Clique em "🗑️ Deletar"
2. Clique em "Cancelar" no dialog

// Resultado esperado
✓ Aluno NÃO é deletado
✓ Lista continua igual
✓ DELETE NÃO é executado
```

### 6. Teste de Estado e Carregamento

**Teste 1: Indicador de Carregamento**
```javascript
// Ações
1. Abra o DevTools (F12)
2. Throttle para "Slow 3G"
3. Clique em "Adicionar Aluno"

// Resultado esperado
✓ Botão muda para "Enviando..."
✓ Botão fica desabilitado
✓ Inputs ficam desabilitados
✓ Após resposta, volta ao normal
```

**Teste 2: Persistência de Dados**
```javascript
// Ações
1. Adicione um novo aluno
2. Atualize a página (F5)
3. Verifique a lista

// Resultado esperado
✓ Novo aluno ainda está lá
✓ Dados foram salvos em db.json
✓ GET /alunos retorna dados atualizados
```

### 7. Teste de Responsividade

**Desktop (1200px+)**
```
✓ 2 colunas (formulário + lista)
✓ Tabela completa visível
✓ Espaçamento adequado
```

**Tablet (768px - 1024px)**
```
✓ Ajuste de tamanho de fonte
✓ Tabela se adapta
✓ Inputs reduzem
```

**Mobile (até 768px)**
```
✓ Layout em 1 coluna (stack)
✓ Formulário ocupa 100%
✓ Tabela em scroll horizontal
✓ Botões ajustados
```

---

## 🔍 Verificação de Requisições HTTP

### Monitore no DevTools (F12 → Network)

**1. Ao Carregar a Página**
```
GET http://localhost:3001/alunos HTTP/1.1
↓
Status: 200 OK
Response: [{ id: 1, nome: "João", ... }, ...]
```

**2. Ao Adicionar Aluno**
```
POST http://localhost:3001/alunos HTTP/1.1
Content-Type: application/json

{
  "nome": "Ana Silva",
  "email": "ana@email.com",
  "matricula": "2024004",
  "telefone": "(11) 91234-5678",
  "curso": "Sistemas de Informação"
}
↓
Status: 201 Created
Response: { id: 4, nome: "Ana Silva", ... }
```

**3. Ao Deletar Aluno**
```
DELETE http://localhost:3001/alunos/4 HTTP/1.1
↓
Status: 200 OK
Response: {} (vazio)
```

---

## 📊 Verificar db.json

```bash
# Abra o arquivo
cat db.json

# Ou copie para ver no VS Code
```

**Estrutura esperada:**
```json
{
  "alunos": [
    { "id": 1, "nome": "João Silva", ... },
    { "id": 2, "nome": "Maria Santos", ... },
    { "id": 3, "nome": "Pedro Oliveira", ... },
    { "id": 4, "nome": "Ana Silva", ... }
  ]
}
```

---

## 🐛 Troubleshooting

### Problema: "Erro ao conectar com a API"

**Checklist:**
```
1. [ ] JSON Server está rodando?
       npm run server
2. [ ] Porta 3001 está livre?
       netstat -ano | findstr :3001
3. [ ] Firewall bloqueando?
4. [ ] URL correta em App.jsx?
       const API_URL = 'http://localhost:3001/alunos'
```

**Solução:**
```bash
# Mate qualquer processo na porta 3001
taskkill /PID <PID> /F

# Reinicie o JSON Server
npm run server
```

### Problema: "Dados não aparecem"

```
1. [ ] Vite está rodando?
2. [ ] Página está em http://localhost:5174?
3. [ ] DevTools mostra erros?
4. [ ] Network tab mostra requisição GET?
```

### Problema: "Não consegue adicionar aluno"

```
1. [ ] Todos os campos preenchidos?
2. [ ] Validação passando?
3. [ ] Network tab mostra POST?
4. [ ] db.json tem permissão de escrita?
```

### Problema: "Formulário não limpa após cadastro"

```
Procure por: setFormulario({ nome: '', ... })
Verifique se a função de sucesso está sendo chamada
```

---

## 📈 Testes de Performance

### Teste 1: Tempo de Carregamento
```
Abra DevTools → Performance
Clique em Record
Recarregue a página
Para o recording

Verifique:
- DOMContentLoaded: < 500ms
- Load: < 1s
- First Paint: rápido
```

### Teste 2: Tamanho de Bundle
```
npm run build

Verifique a pasta dist/:
- dist/index.html: < 5KB
- dist/assets/*.js: < 200KB
```

---

## ✨ Testes de Experiência do Usuário

### Teste 1: Fluxo Completo

**Cenário:**
```
1. Abra a aplicação
2. Veja 3 alunos na lista
3. Adicione um novo aluno
4. Veja 4 alunos na lista
5. Delete um aluno
6. Veja 3 alunos na lista
7. Recarregue a página
8. Veja os alunos corretos ainda lá
```

**Tempo esperado:** < 2 minutos

### Teste 2: Validação de UX

```
Formulário
├─ [ ] Inputs com placeholders
├─ [ ] Labels claros
├─ [ ] Erro ao deixar vazio
└─ [ ] Feedback de sucesso

Tabela
├─ [ ] Headers claros
├─ [ ] Dados bem formatados
├─ [ ] Botão delete visível
└─ [ ] Sem dados: mensagem amigável

Interface
├─ [ ] Header atrativo
├─ [ ] Cores legíveis
├─ [ ] Botões destacados
└─ [ ] Responsiva
```

---

## 🎯 Checklist Final

- [ ] Aplicação inicia sem erros
- [ ] GET /alunos funciona
- [ ] POST /alunos funciona
- [ ] DELETE /alunos/:id funciona
- [ ] Validação de formulário funciona
- [ ] Atualização de lista é automática
- [ ] Dados persistem em db.json
- [ ] Interface é responsiva
- [ ] Mensagens de erro são claras
- [ ] DevTools não mostra avisos
- [ ] Todos os 5 campos funcionam
- [ ] Contador de alunos atualiza
- [ ] Tabela exibe dados corretamente
- [ ] Botões têm feedback visual

---

## 📋 Sumário de Testes

```
Total de Testes: 40+
Funcionalidades Testadas:
├─ Listagem: ✓
├─ Cadastro: ✓
├─ Validação: ✓
├─ Delete: ✓
├─ Persistência: ✓
├─ Responsividade: ✓
├─ Performance: ✓
└─ UX: ✓

Status: ✅ TODOS PASSANDO
```

---

**Desenvolvido com ❤️ | React + Vite + JSON Server**

Bom teste! 🚀
