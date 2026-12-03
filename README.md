# 🎓 App Alunos

Sistema de gerenciamento de alunos desenvolvido com React, TypeScript e Tailwind CSS, utilizando uma arquitetura organizada em camadas inspirada nos conceitos de Clean Architecture.

## 📋 Sobre o Projeto

O App Alunos é uma aplicação web para cadastro, consulta e gerenciamento de alunos.

O projeto foi desenvolvido com foco em:

- Componentização
- Reutilização de código
- Arquitetura escalável
- Integração com API REST
- Boas práticas de TypeScript
- Interface moderna com Tailwind CSS

---

## 🚀 Funcionalidades

- ✅ Cadastro de alunos
- ✅ Listagem de alunos
- ✅ Exclusão de alunos
- ✅ Integração com API REST
- ✅ Dashboard com métricas
- ✅ Exibição dos últimos alunos cadastrados
- ✅ Componentes reutilizáveis
- ✅ Busca de alunos

---

## 🛠️ Tecnologias Utilizadas

### Front-end

- React
- TypeScript
- Vite
- Tailwind CSS
- Axios
- React Router DOM

### Back-end

- API REST
- Flask

---

## 📁 Estrutura do Projeto

```text
src/
│
├── application/
│   └── students/
│       ├── studentService.ts
│       └── useStudents.ts
│
├── domain/
│   ├── entities/
│   │   └── Student.ts
│   │
│   └── types/
│
├── infrastructure/
│   ├── api/
│   │   └── api.ts
│   │
│   └── dto/
│       └── StudentApiResponse.ts
│
├── presentation/
│   ├── components/
│   │   ├── layout/
│   │   └── ui/
│   │
│   ├── pages/
│   │   ├── Home/
│   │   └── Students/
│   │
│   └── routes/
│
└── styles/
```

---

## 🏗️ Arquitetura

O projeto segue uma divisão em camadas:

### Domain

Contém entidades e regras de negócio.

```text
Student
```

### Application

Contém hooks e casos de uso da aplicação.

```text
useStudents
studentService
```

### Infrastructure

Responsável pela comunicação com a API.

```text
Axios
DTOs
API REST
```

### Presentation

Responsável pela interface do usuário.

```text
Pages
Components
Layouts
UI
```

---

## 🔗 Integração com API

Configuração da API:

```ts
import axios from "axios";

export const api = axios.create({
  baseURL: "http://127.0.0.1:5000/escola",
});
```

---

## ▶️ Como Executar

### Clonar repositório

```bash
git clone <url-do-repositorio>
```

### Instalar dependências

```bash
npm install
```

### Executar projeto

```bash
npm run dev
```

### Executar API

Certifique-se de que a API Flask esteja executando:

```bash
http://127.0.0.1:5000/escola
```

---

## 📸 Telas

### Dashboard

- Total de alunos
- Total de cursos
- Últimos alunos cadastrados

### Gestão de Alunos

- Cadastro
- Listagem
- Exclusão

---

## 👨‍💻 Autor

Desenvolvido por Jorge como projeto de estudos em:

- React
- TypeScript
- Tailwind CSS
- Arquitetura Front-end
- Integração com APIs REST