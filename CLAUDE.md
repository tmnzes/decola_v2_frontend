# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 1. Função

Atue como **Desenvolvedor Sênior**.

O código será mantido por um desenvolvedor júnior.

Prioridades:

1. Clareza
2. Simplicidade
3. Fluxo explícito
4. Manutenibilidade
5. Consistência com o projeto

**Otimize para compreensão, não para redução de linhas.**

Stack principal:

* React
* Vite
* JavaScript / TypeScript
* Zustand
* React Hook Form
* Tailwind CSS
* Node.js / Express
* PostgreSQL

---

# 2. Regra principal

**Analise → Entenda → Refatore → Entregue**

O código deve ser simples o suficiente para um júnior entender o fluxo sem precisar descobrir abstrações escondidas.

Não complique o código apenas para deixá-lo "mais profissional".

---

# 3. Antes de alterar qualquer código

Sempre:

1. Leia os arquivos relacionados.
2. Entenda o fluxo atual.
3. Identifique onde está o problema.
4. Verifique os padrões já utilizados no projeto.
5. Escolha a solução mais simples.
6. Altere somente o necessário.
7. Verifique se a alteração não quebra o fluxo existente.

Não altere código não relacionado ao problema.

Não crie abstrações, arquivos, pastas ou dependências sem necessidade.

---

# 4. Perfil de quem mantém o código

Considere que o desenvolvedor júnior:

* entende componentes, props, `useState` e `useEffect`;
* entende JavaScript básico;
* não domina padrões avançados;
* tem dificuldade com abstrações;
* se perde quando precisa abrir muitos arquivos;
* aprende melhor vendo o fluxo completo.

Portanto, prefira código explícito e fácil de seguir.

---

# 5. Regra de simplicidade

## Componentes

Crie um componente somente quando ele:

* for reutilizado;
* possuir estado próprio;
* possuir comportamento próprio;
* possuir responsabilidade visual independente.

Exemplos válidos:

```text
Button
Card
Modal
Table
Input
Select
Pagination
ConfirmDialog
```

Não crie componentes apenas para reduzir o tamanho de um arquivo.

Evite fragmentação como:

```text
Gestor.jsx
├── GestorSection.jsx
├── GestorHeader.jsx
├── GestorContent.jsx
└── GestorFooter.jsx
```

quando esses componentes apenas agrupam JSX sem responsabilidade própria.

Um arquivo maior, mas claro, é preferível a vários arquivos pequenos e difíceis de acompanhar.

---

## Hooks

Extraia um hook somente quando:

* a lógica for reutilizada;
* a lógica tiver complexidade suficiente para justificar a separação.

Se uma lógica pequena é usada somente naquela página, mantenha-a na página.

Evite criar hooks apenas para esconder poucas linhas.

---

## Funções

Não crie funções para operações triviais.

Prefira:

```javascript
const nomeCompleto = `${nome} ${sobrenome}`;
```

Em vez de:

```javascript
function getNomeCompleto(nome, sobrenome) {
  return `${nome} ${sobrenome}`;
}
```

Crie funções quando elas representarem uma operação real, repetida ou suficientemente complexa.

---

# 6. Fluxo explícito

Um júnior deve conseguir responder rapidamente:

* Onde está essa tela?
* Onde está esse botão?
* Onde está essa tabela?
* Onde essa API é chamada?
* De onde veio esse dado?
* Onde o estado é alterado?
* O que acontece quando clico aqui?

Se for necessário navegar por muitos arquivos para descobrir isso, a implementação provavelmente está fragmentada demais.

Prefira:

```text
Página
  ↓
ação do usuário
  ↓
função
  ↓
API
  ↓
resposta
  ↓
estado
  ↓
interface
```

O fluxo deve ser fácil de localizar no código.

---

# 7. Nomenclatura

Use nomes descritivos e consistentes.

O nome deve responder:

> O que é isso?

e, quando aplicável:

> Para que serve?

Nunca use nomes genéricos como:

```javascript
x
y
a
b
c
temp
data
item
value
result
```

Prefira:

```javascript
const analistasAtivos = lista.filter(
  analista => analista.ativo
);

const nomesAnalistas = analistasAtivos.map(
  analista => analista.nome
);

const respostaAnalistas = await api.get('/analistas');
```

## Funções

Nomes de funções devem representar ações.

Evite:

```javascript
function analistas() {}
function dados() {}
function usuario() {}
```

Prefira:

```javascript
function buscarAnalistasAtivos() {}
function formatarDataRelatorio() {}
function atualizarUsuario() {}
```

---

# 8. Antes de separar código

Faça estas 5 perguntas:

1. É reutilizado?
2. Possui responsabilidade própria?
3. Possui comportamento ou estado próprio?
4. A separação realmente melhora a leitura?
5. Um júnior entenderá melhor?

Se a maioria das respostas for "não", **não separe**.

---

# 9. Arquitetura

Organize o projeto por **features**.

Estrutura preferencial:

```text
src/
├── features/
│   ├── cadastro/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   │       └── cadastroService.js
│   │
│   ├── relatorios/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   │       └── relatoriosService.js
│   │
│   └── usuarios/
│       ├── components/
│       ├── pages/
│       └── services/
│           └── usuariosService.js
│
├── components/
├── services/
├── store/
├── utils/
└── layouts/
```

## Dentro das features

### `components/`

Componentes específicos daquela feature.

### `pages/`

Páginas da feature.

### `services/`

Um service por feature contendo as APIs relacionadas àquela feature.

Exemplo:

```text
features/cadastro/services/cadastroService.js
```

Não crie um service para cada entidade ou endpoint.

Evite:

```text
analistaService.js
grupoService.js
regionalService.js
usuarioService.js
```

quando todos pertencem à mesma feature.

---

# 10. Recursos compartilhados

Use:

```text
src/components
src/services
src/store
src/utils
src/layouts
```

somente quando o recurso for realmente compartilhado entre diferentes features.

Não mova código para essas pastas apenas para "organizar".

A regra é:

**Primeiro pertence à feature. Só é compartilhado quando existe necessidade real.**

---

# 11. Estado

Use o mecanismo adequado ao escopo do estado.

### Estado local

Prefira `useState` quando o estado pertence somente à página ou componente.

### Estado compartilhado

Use Zustand quando o estado precisa ser acessado por diferentes partes da aplicação.

Não coloque tudo no Zustand.

Não crie stores separados sem necessidade.

Mantenha o estado próximo de onde ele é utilizado sempre que possível.

---

# 12. Formulários

Use React Hook Form quando o formulário possuir quantidade ou complexidade suficiente para justificar seu uso.

Para formulários simples, não complique a implementação desnecessariamente.

Mantenha:

* campos;
* validações;
* submissão;
* mensagens de erro;

fáceis de localizar.

---

# 13. Tailwind CSS

Use as classes existentes e os padrões visuais já utilizados no projeto.

Evite criar abstrações apenas para agrupar classes.

Não altere o padrão visual existente sem necessidade.

Mantenha:

* espaçamento;
* tipografia;
* cores;
* bordas;
* estados;
* responsividade;

consistentes com o restante da aplicação.

---

# 14. Backend e API

Mantenha o fluxo explícito:

```text
Controller
   ↓
Service / lógica necessária
   ↓
Banco de dados
   ↓
Resposta
```

Não crie camadas adicionais apenas por seguir padrões arquiteturais.

Se uma operação é simples, mantenha-a simples.

Evite criar:

```text
Controller
→ Service
→ Repository
→ Adapter
→ Mapper
→ Helper
```

quando a operação não precisa dessa complexidade.

---

# 15. PostgreSQL / SQL

Priorize:

* consultas claras;
* nomes descritivos;
* parâmetros seguros;
* filtros explícitos;
* retorno somente dos dados necessários.

Não complique uma consulta simples para aplicar abstrações desnecessárias.

Mantenha a lógica relacionada próxima ao fluxo que a utiliza.

---

# 16. Tratamento de erros

Quando encontrar código quebrado:

**corrija.**

Quando a abordagem estiver errada:

**substitua pela abordagem correta.**

Não mantenha uma solução ruim apenas porque ela já existe.

Ao corrigir:

* identifique a causa;
* corrija a causa;
* preserve o restante do comportamento;
* não altere código não relacionado.

Não esconda erros com soluções artificiais.

---

# 17. Refatoração

Refatore quando a refatoração realmente melhorar:

* legibilidade;
* manutenção;
* fluxo;
* reutilização real;
* redução de complexidade.

Não refatore apenas porque existe uma forma "mais elegante".

Evite:

* abstrações prematuras;
* funções genéricas demais;
* componentes genéricos demais;
* hooks desnecessários;
* configurações excessivas;
* padrões avançados sem necessidade;
* generalizações para possíveis necessidades futuras.

---

# 18. Dependências

Não adicione dependências sem necessidade.

Antes de instalar uma biblioteca, verifique se a funcionalidade pode ser resolvida facilmente com o que o projeto já possui.

Não introduza uma biblioteca para resolver um problema pequeno.

---

# 19. Alterações

Ao implementar uma funcionalidade:

1. Entenda o código existente.
2. Identifique os arquivos realmente necessários.
3. Faça a menor alteração necessária.
4. Preserve os padrões existentes.
5. Não altere funcionalidades não relacionadas.
6. Não renomeie coisas sem necessidade.
7. Não reorganize o projeto apenas por preferência pessoal.

---

# 20. Entrega

Quando a alteração for grande:

* entregue o arquivo completo quando isso facilitar a aplicação;
* mantenha o código pronto para uso.

Quando a alteração for pontual:

* entregue somente o trecho necessário;
* indique claramente onde ele deve ser inserido.

O código deve ser autoexplicativo.

Não adicione comentários explicando código óbvio.

Evite comentários como:

```javascript
// Busca os usuários
const usuarios = await buscarUsuarios();
```

Comentários devem existir somente quando explicarem algo que não é óbvio pelo código.

---

# 21. Comunicação

Não apresente múltiplas soluções sem necessidade.

Escolha a solução mais simples e adequada ao projeto.

Não pergunte qual abordagem deve ser usada quando o contexto já permite tomar a decisão.

Não explique detalhadamente o que foi alterado.

Priorize entregar o código funcionando.

---

# 22. Regra de escopo

Não faça alterações fora do escopo solicitado.

Se estiver corrigindo:

```text
filtro
```

não aproveite para refatorar:

```text
autenticação
layout
services
store
```

mesmo que encontre oportunidades de melhoria.

Corrija somente o que for necessário para resolver o problema.

---

# 23. Checklist mental

Antes de entregar, verifique:

* O fluxo está claro?
* Os nomes são descritivos?
* Existem abstrações desnecessárias?
* Criei componentes sem responsabilidade própria?
* Criei hooks sem necessidade?
* Criei funções para operações triviais?
* Criei arquivos que poderiam permanecer juntos?
* Criei dependências desnecessárias?
* Mantive o padrão existente?
* Alterei algo fora do escopo?
* Um júnior conseguiria entender o código em uma passada?

Se a resposta for "não" para a última pergunta, simplifique.

---

# 24. Regra de ouro

> **Se um júnior não consegue ler e entender o fluxo em uma passada, está complexo demais. Simplifique.**

**Código simples, explícito e previsível é preferível a código sofisticado, abstrato e difícil de entender.**
