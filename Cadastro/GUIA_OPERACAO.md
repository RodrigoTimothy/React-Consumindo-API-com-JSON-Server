# ⚙️ Guia de Operação - Manutenção e Uso

## 🎯 Aplicação Atual

**Status:** ✅ Rodando em http://localhost:5174  
**API:** ✅ Rodando em http://localhost:3001  
**Dados:** ✅ Salvos em db.json (4 alunos)

---

## 📋 Instruções de Parada e Reinício

### Para Parar a Aplicação

**Terminal do JSON Server:**
```bash
Clique no terminal e pressione: Ctrl + C
```

**Terminal do Vite:**
```bash
Clique no terminal e pressione: Ctrl + C
```

### Para Reiniciar

```bash
# Terminal 1 - Reinicia JSON Server
npm run server

# Terminal 2 - Reinicia React + Vite
npm run dev

# Navegador - Acesse novamente
http://localhost:5174
```

---

## 🔍 Monitorar a Aplicação

### DevTools (F12 no Navegador)

**Aba Console:**
```javascript
✓ Não deve mostrar erros
✓ Pode mostrar logs de requisição
✓ Procure por mensagens de erro
```

**Aba Network:**
```javascript
✓ GET /alunos ao carregar página
✓ POST /alunos ao cadastrar
✓ DELETE /alunos/:id ao deletar
✓ Status: 200/201 indica sucesso
```

**Aba Application:**
```javascript
✓ LocalStorage: vazio (não usado)
✓ SessionStorage: vazio
✓ Cookies: vazio
```

---

## 📊 Verifying Data

### Verificar se Dados Salvaram

**Opção 1: Direto no arquivo**
```bash
# Abra c:\...\Cadastro\db.json
# Procure pelo último aluno adicionado
```

**Opção 2: Via API**
```bash
# Abra no navegador
http://localhost:3001/alunos

# Verá um JSON com todos os alunos
```

**Opção 3: DevTools Network**
```bash
# F12 → Network → Recarregue página
# Veja requisição GET /alunos
# Response mostrará dados
```

---

## 🧪 Testes Rápidos

### Teste 1: Validação
```
1. Abra formulário
2. Deixe um campo vazio
3. Clique "Adicionar Aluno"

✓ Deve mostrar alerta
✓ Não deve enviar requisição
```

### Teste 2: Cadastro
```
1. Preencha todos os campos
2. Clique "Adicionar Aluno"

✓ Deve mostrar alerta de sucesso
✓ Formulário deve limpar
✓ Lista deve atualizar
✓ Novo aluno na tabela
```

### Teste 3: Delete
```
1. Clique "🗑️ Deletar" de um aluno
2. Confirme no dialog

✓ Aluno deve desaparecer
✓ Contador deve diminuir
✓ db.json deve atualizar
```

### Teste 4: Persistência
```
1. Atualize a página (F5)

✓ Alunos devem permanecer
✓ Dados não devem sumir
✓ Contador correto
```

---

## 🔧 Troubleshooting Rápido

### Problema: Página em branco

**Solução:**
```bash
1. Verifique console (F12)
2. Procure por erros
3. Verifique URL: http://localhost:5174
4. Reinicie Vite: npm run dev
```

### Problema: Tabela não carrega

**Solução:**
```bash
1. JSON Server está rodando?
   npm run server
2. Verifique Network tab (F12)
3. GET /alunos retorna 200?
4. Dados em db.json?
```

### Problema: Cadastro não funciona

**Solução:**
```bash
1. Todos os campos preenchidos?
2. Validação passou?
3. Network tab mostra POST?
4. JSON Server respondeu?
```

---

## 📁 Arquivos Importantes

### Arquivo de Dados
```
📄 db.json
├─ Local: c:\...\Cadastro\db.json
├─ Formato: JSON
├─ Contém: Array "alunos"
└─ NÃO DELETE ou MODIFIQUE manualmente
```

### Arquivo Configuração
```
📄 package.json
├─ Scripts de início
├─ Dependências
└─ NÃO MODIFIQUE sem necessidade
```

### Código Principal
```
📄 src/App.jsx
├─ Componente React principal
├─ Estados e funções
└─ ALTERE com cuidado
```

---

## 🔐 Backup de Dados

### Fazer Backup Manual

```bash
1. Copie db.json
2. Renomeie para db.json.backup
3. Guarde em local seguro

Restaurar backup:
1. Abra db.json.backup
2. Copie o conteúdo
3. Cole em db.json
```

### Restaurar Dados Iniciais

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
    },
    {
      "id": 2,
      "nome": "Maria Santos",
      "email": "maria@email.com",
      "matricula": "2024002",
      "telefone": "(11) 99876-5432",
      "curso": "Administração"
    },
    {
      "id": 3,
      "nome": "Pedro Oliveira",
      "email": "pedro@email.com",
      "matricula": "2024003",
      "telefone": "(11) 97654-3210",
      "curso": "Contabilidade"
    }
  ]
}
```

---

## 🚀 Operação Diária

### Sequência Normal de Uso

```
1. ABRIR 2 TERMINAIS
   Terminal 1: npm run server
   Terminal 2: npm run dev

2. AGUARDAR INICIALIZAÇÃO
   JSON Server: "Watching..."
   Vite: "ready in xxx ms"

3. ABRIR NAVEGADOR
   URL: http://localhost:5174

4. USAR APLICAÇÃO
   ✓ Ver alunos
   ✓ Adicionar alunos
   ✓ Deletar alunos

5. ENCERRAR
   Terminal 1: Ctrl + C
   Terminal 2: Ctrl + C
```

---

## 📊 Monitoramento de Status

### Indicadores Esperados

```
JSON Server:
✓ "Loading db.json" - OK
✓ "Done" - OK
✓ "Watching..." - PRONTO
✗ "Error" - NÃO OK

Vite:
✓ "ready in xxx ms" - OK
✓ Local: http://localhost:5174 - OK
✗ Porta já em uso - NÃO OK
```

---

## 🎓 Próximas Etapas (Opcional)

### Expandir Funcionalidades

```
1. Editar Aluno
   └─ Implementar PUT /alunos/:id

2. Buscar/Filtrar
   └─ Adicionar input de busca

3. Ordenação
   └─ Clicar na coluna para ordenar

4. Paginação
   └─ Limitar alunos por página

5. Exportar Dados
   └─ Download CSV/PDF
```

### Melhorias de UX

```
1. Confirmar delete com dialog
   └─ Usar window.confirm()

2. Mensagens de carregamento
   └─ Mostrar skeleton loading

3. Toast notifications
   └─ Mensagens elegantes

4. Dark mode
   └─ Tema escuro
```

### Escalabilidade

```
1. TypeScript
   └─ Tipagem forte

2. Componentes separados
   └─ Refatorar App.jsx

3. Context API
   └─ Gerenciamento global

4. React Router
   └─ Múltiplas páginas
```

---

## 💾 Salvar Trabalho

### Fazer Commit (se usando Git)

```bash
git add .
git commit -m "Projeto Cadastro de Alunos concluído"
git push origin main
```

### Sem Git - Fazer Backup

```bash
1. Copie a pasta inteira Cadastro
2. Renomeie para Cadastro-backup
3. Coloque em local seguro
```

---

## 🎯 Checklist de Operação

- [ ] JSON Server rodando (port 3001)
- [ ] Vite rodando (port 5174)
- [ ] Navegador abrindo http://localhost:5174
- [ ] Tabela carregando com 3+ alunos
- [ ] Formulário responde a digitação
- [ ] Botão "Adicionar" funciona
- [ ] Novo aluno aparece na lista
- [ ] Dados salvam em db.json
- [ ] Delete funciona
- [ ] Contador atualiza
- [ ] DevTools sem erros

---

## 🔗 Endpoints Disponíveis

```
GET    http://localhost:3001/alunos
       └─ Lista todos os alunos

GET    http://localhost:3001/alunos/:id
       └─ Retorna um aluno específico

POST   http://localhost:3001/alunos
       └─ Cria novo aluno

PUT    http://localhost:3001/alunos/:id
       └─ Atualiza um aluno

DELETE http://localhost:3001/alunos/:id
       └─ Deleta um aluno

GET    http://localhost:3001
       └─ Home (info geral)
```

---

## 📞 Contato/Suporte

### Se Não Funcionar

1. **Verifique console (F12)**
   - Procure por erros em vermelho

2. **Verifique terminais**
   - JSON Server rodando?
   - Vite rodando?

3. **Verifique ports**
   - Port 3001 livre?
   - Port 5174 livre?

4. **Verifique db.json**
   - Arquivo existe?
   - JSON válido?
   - Permissão de leitura/escrita?

---

## ✅ Status Atual

```
Aplicação: ✅ Funcionando
API: ✅ Funcionando
Dados: ✅ Persistindo
Interface: ✅ Responsiva
Documentação: ✅ Completa

PRONTO PARA USAR! 🚀
```

---

## 📋 Resumo Rápido

```
PARA INICIAR:
npm run server  (Terminal 1)
npm run dev     (Terminal 2)
Abra: http://localhost:5174

PARA USAR:
1. Ver alunos
2. Preencher formulário
3. Clicar "Adicionar Aluno"
4. Lista atualiza automaticamente

PARA DELETAR:
1. Clique "Deletar" na linha
2. Confirme
3. Aluno é removido

PARA PARAR:
Ctrl + C em ambos os terminais
```

---

**Aplicação Pronta! 🎉**  
**Desenvolvido com ❤️**  
**React + Vite + JSON Server**

📚 Para dúvidas, consulte os arquivos de documentação na pasta do projeto.
