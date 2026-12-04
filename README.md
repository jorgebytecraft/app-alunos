# 🎓 App Alunos

Sistema de gerenciamento de alunos desenvolvido com **React**, **TypeScript**, **Tailwind CSS** e **Vite**, utilizando uma arquitetura em camadas inspirada nos conceitos de **Clean Architecture**, **Component-Based Architecture** e **Fluxo Unidirecional de Dados (UDF)**.

---

# 📋 Sobre o Projeto

O **App Alunos** é uma aplicação web para cadastro, consulta, busca e gerenciamento de alunos.

O projeto foi desenvolvido com foco em:

- Componentização
- Reutilização de código
- Arquitetura escalável
- Integração com API REST
- Tipagem forte com TypeScript
- Separação de responsabilidades
- Fluxo unidirecional de dados (UDF)
- Componentes reutilizáveis
- Interface moderna com Tailwind CSS

---

# 🚀 Funcionalidades

- ✅ Cadastro de alunos
- ✅ Listagem de alunos
- ✅ Exclusão de alunos
- ✅ Busca de alunos
- ✅ Dashboard com métricas
- ✅ Exibição dos últimos alunos cadastrados
- ✅ Integração com API REST
- ✅ Componentes reutilizáveis
- ✅ Atualização dinâmica da interface

---

# 🛠️ Tecnologias Utilizadas

## Front-End

- React
- TypeScript
- Vite
- Tailwind CSS
- Axios
- React Router DOM

## Back-End

- Flask
- API REST

---

# 🏗️ Conceitos Aplicados

## React

- Componentes Funcionais
- Props
- Children
- Estado (useState)
- Ciclo de Vida (useEffect)
- Renderização Condicional
- Renderização de Listas
- Componentização
- Reutilização de Componentes
- React Router

## TypeScript

- Types
- Interfaces
- Tipagem de Props
- Tipagem de Estados
- Tipagem de API
- Contratos de Dados

## Arquitetura

- Component-Based Architecture
- UDF (Unidirectional Data Flow)
- Arquitetura em Camadas
- Separação de Responsabilidades
- SRP (Single Responsibility Principle)

## Tailwind CSS

- Utility First
- Responsividade
- UI Components
- Design System Básico
- Componentes Reutilizáveis

---

# 📁 Estrutura do Projeto

```text
src/
│
├── application/
│   └── students/
│       └── useStudents.ts
│
├── domain/
│   ├── entities/
│   │   └── Student.ts
│   │
│   └── types/
│       └── StudentApiResponse.ts
│
├── infrastructure/
│   ├── api/
│   │   └── api.ts
│   │
│   └── services/
│       └── studentService.ts
│
├── presentation/
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Container.tsx
│   │   │   ├── Header.tsx
│   │   │   ├── MainLayout.tsx
│   │   │   └── Sidebar.tsx
│   │   │
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       └── Input.tsx
│   │
│   └── pages/
│       ├── Home/
│       │   └── Home.tsx
│       │
│       └── Students/
│           ├── components/
│           │   ├── StudentsForm.tsx
│           │   └── StudentsTable.tsx
│           │
│           └── Students.tsx
│
├── routes/
│   └── AppRoutes.tsx
│
└── styles/
```

---

# 🏛️ Arquitetura da Aplicação

A aplicação está organizada em quatro camadas principais.

## Domain

Responsável pelos conceitos fundamentais do domínio.

Contém:

```text
Entities
Types
Contratos
```

Exemplo:

```text
Student
StudentApiResponse
```

Responsabilidades:

- Representar os dados do domínio
- Definir contratos da aplicação
- Tipar estruturas compartilhadas

---

## Application

Responsável por coordenar os comportamentos da aplicação.

Contém:

```text
Custom Hooks
Casos de Uso
Estados
Comportamentos
```

Exemplo:

```text
useStudents
```

Responsabilidades:

- Gerenciar estados
- Executar regras de aplicação
- Coordenar comunicação com serviços
- Disponibilizar dados para a interface

---

## Infrastructure

Responsável pela comunicação com sistemas externos.

Contém:

```text
API
HTTP
Services
DTOs
```

Exemplo:

```text
api.ts
studentService.ts
```

Responsabilidades:

- Realizar requisições HTTP
- Serializar dados
- Desserializar dados
- Integrar a aplicação com a API REST

---

## Presentation

Responsável pela interface do usuário.

Contém:

```text
Pages
Layouts
Components
UI Components
```

Responsabilidades:

- Renderizar a interface
- Capturar eventos
- Exibir estado da aplicação
- Organizar componentes visuais

---

# 🔄 Fluxo da Aplicação

A aplicação segue o padrão de Fluxo Unidirecional de Dados (UDF).

```text
Usuário
↓
Evento
↓
Componente
↓
Hook
↓
Service
↓
API
↓
Resposta HTTP
↓
Estado
↓
Renderização
↓
Virtual DOM
↓
Reconciliação
↓
Real DOM
↓
Interface
```

---

# 🧩 Hierarquia de Componentes

```text
AppRoutes
│
├── Home
│   │
│   └── MainLayout
│       ├── Header
│       ├── Sidebar
│       └── Card
│
└── Students
    │
    └── MainLayout
        │
        ├── Card
        │   └── StudentsForm
        │       ├── Input
        │       ├── Input
        │       ├── Input
        │       ├── Input
        │       ├── Input
        │       └── Button
        │
        └── Card
            └── StudentsTable
                └── Button
```

---

# 🔗 Integração com API

Configuração do cliente HTTP:

```ts
import axios from "axios";

export const api = axios.create({
  baseURL: "http://127.0.0.1:5000/escola",
});
```

## Fluxo de Comunicação

```text
Application
↓
useStudents
↓
studentService
↓
api.ts
↓
API REST
↓
Response
↓
StudentApiResponse
↓
Student
↓
Estado
↓
Interface
```

---

# 🔄 Serialização e Desserialização

A aplicação utiliza DTOs para desacoplar os dados externos das entidades do domínio.

### Desserialização

```text
API
↓
StudentApiResponse
↓
Student
```

### Serialização

```text
Student
↓
Payload HTTP
↓
API
```

---

# 🎨 Arquitetura Visual

A interface utiliza uma arquitetura visual baseada em componentes reutilizáveis.

```text
Design System
↓
UI Components
↓
Pages
↓
Interface
```

## UI Components

Componentes visuais reutilizáveis:

```text
Button
Card
Input
```

Responsabilidades:

- Padronização visual
- Reutilização
- Consistência da interface

---

## Tailwind CSS

O projeto utiliza a abordagem Utility First.

Exemplos:

```text
bg-blue-600
rounded-lg
shadow
px-4
py-2
hover:bg-blue-700
```

Benefícios:

- Rapidez no desenvolvimento
- Padronização visual
- Componentes reutilizáveis
- Responsividade

---

# ▶️ Como Executar

## Clonar o repositório

```bash
git clone <url-do-repositorio>
```

## Instalar dependências

```bash
npm install
```

## Executar Front-End

```bash
npm run dev
```

## Executar API Flask

Certifique-se de que a API esteja rodando em:

```text
http://127.0.0.1:5000/escola
```

---

# 📸 Telas

## Dashboard

Exibe:

- Total de alunos
- Total de cursos
- Últimos alunos cadastrados
- Busca de alunos

## Gestão de Alunos

Permite:

- Cadastro
- Consulta
- Exclusão

---

# 📚 Conceitos Demonstrados

```text
React
├── Components
├── Props
├── State
├── useEffect
├── Renderização Condicional
├── Renderização de Listas
└── React Router

TypeScript
├── Type
├── Interface
├── Entidade
└── DTO

Arquitetura
├── UDF
├── Arquitetura em Camadas
├── Component-Based Architecture
└── SRP

Tailwind CSS
├── Utility First
├── UI Components
├── Responsividade
└── Design System
```

---

# 👨‍💻 Autor

**Jorge**

Projeto desenvolvido para estudos e prática de:

- React
- TypeScript
- Tailwind CSS
- Arquitetura Front-End
- Componentização
- UDF (Unidirectional Data Flow)
- Arquitetura em Camadas
- Integração com APIs REST
- Boas Práticas de Desenvolvimento

---

# 🎯 Objetivo de Aprendizado

Este projeto foi desenvolvido para aplicar na prática conceitos de:

```text
HTML + CSS
↓
JavaScript
↓
TypeScript
↓
React
↓
Tailwind CSS
↓
Arquitetura em Camadas
↓
UDF
↓
Integração com APIs
↓
Componentização
↓
Boas Práticas de Front-End
```

Demonstrando uma aplicação React moderna organizada, escalável e baseada em boas práticas de arquitetura Front-End.