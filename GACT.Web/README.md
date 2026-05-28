# GACT Web + API

Este repositório contém dois projetos principais:

- `GACT.Api`: ASP.NET Core 10 Web API com Entity Framework Core e SQL Server
- `GACT.Web`: Aplicação Angular 21 que consome a API para gerenciar cursos, salas, alunos e agendamentos

## Visão geral da solução

### Backend (`GACT.Api`)

- API RESTful construída com ASP.NET Core 10
- Usa `ApplicationDbContext` com EF Core e SQL Server
- Endpoints expostos em `api/{controller}`
- CORS configurado para permitir requisições de `http://localhost:4200`
- OpenAPI habilitado em ambiente de desenvolvimento
- Seed data para cursos e salas definidos em `ApplicationDbContext.OnModelCreating`

### Frontend (`GACT.Web`)

- Aplicação Angular standalone com roteamento e `HttpClient`
- Rotas definidas em `src/app/app.routes.ts`
- Serviços HTTP em `src/app/services` para `courses`, `rooms`, `students` e `schedulings`
- Configuração de API em `src/environments/environment.ts`

## Backend - API

### Endpoints principais

#### Cursos
- `GET /api/courses`
- `GET /api/courses/{id}`
- `POST /api/courses`
- `PUT /api/courses/{id}`
- `DELETE /api/courses/{id}`

#### Salas
- `GET /api/rooms`
- `GET /api/rooms/{id}`
- `POST /api/rooms`
- `PUT /api/rooms/{id}`
- `DELETE /api/rooms/{id}`

#### Alunos
- `GET /api/students`
- `GET /api/students/{id}`
- `POST /api/students`
- `PUT /api/students/{id}`
- `DELETE /api/students/{id}`

#### Agendamentos
- `GET /api/schedulings`
- `GET /api/schedulings/{id}`
- `POST /api/schedulings`
- `PUT /api/schedulings/{id}`
- `DELETE /api/schedulings/{id}`

### Modelos e DTOs

O backend usa os seguintes modelos principais:

- `Course` - cursos com `Id`, `Name`, `Description`, `Year`
- `Room` - salas com `Id`, `Number`, `Location`
- `Student` - alunos com `Id`, `Name`, `CPF`, `MaritalStatus`, `Nationality`, `BirthDate`, `CourseId`
- `Scheduling` - agendamentos com `Id`, `RoomId`, `Date`, `Period`

DTOs retornam também campos derivados como:

- `CourseDto`
- `RoomDto` com `LocationName`
- `StudentDto` com `CourseName`
- `SchedulingDto` com `RoomNumber`, `RoomLocation`, `PeriodName`

### Conexão com banco de dados

A string de conexão padrão está em `GACT.Api/appsettings.json`:

```json
"DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=GACT_DB;Trusted_Connection=True;MultipleActiveResultSets=true"
```

### Execução do backend

No diretório `GACT.Api` execute:

```bash
dotnet restore
dotnet run
```

Isso inicia a API em modo de desenvolvimento. Em ambiente de desenvolvimento, o OpenAPI estará disponível para testes.

## Frontend - Angular

### Rotas principais

As rotas usadas pela aplicação são:

- `/courses`
- `/rooms`
- `/students`
- `/scheduling`

Elas são definidas em `src/app/app.routes.ts`.

### Configuração de API

A URL base da API está em `src/environments/environment.ts`:

```ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:5296/api'
};
```

### Serviços HTTP

Os serviços Angular que consomem a API estão em `src/app/services`:

- `course.ts` → `CourseService`
- `room.ts` → `RoomService`
- `student.ts` → `StudentService`
- `scheduling.ts` → `SchedulingService`

Cada serviço implementa os métodos CRUD padrão usando `HttpClient`.

### Execução do frontend

No diretório `GACT.Web` execute:

```bash
npm install
npm start
```

A aplicação será servida em `http://localhost:4200`.

### Comandos úteis

- `npm start` - inicia o servidor de desenvolvimento Angular
- `npm run build` - gera o build de produção
- `npm run watch` - compila contínua em modo de desenvolvimento
- `npm test` - executa testes unitários com Vitest

## Estrutura de pastas importantes

### Backend

- `GACT.Api/Program.cs` - configuração de serviços, CORS e roteamento
- `GACT.Api/Data/ApplicationDbContext.cs` - contexto EF Core e seed data
- `GACT.Api/Controllers` - controladores CRUD para cada recurso
- `GACT.Api/Models` - entidades de domínio
- `GACT.Api/DTOs/AppDtos.cs` - transfer objects usados pela API
- `GACT.Api/Enums/AppEnums.cs` - enums de localização e período

### Frontend

- `GACT.Web/src/app/app.ts` - componente raiz do Angular
- `GACT.Web/src/app/app.config.ts` - configuração de roteamento e HttpClient
- `GACT.Web/src/app/app.routes.ts` - rotas declarativas
- `GACT.Web/src/app/models/app.models.ts` - interfaces de dados da aplicação
- `GACT.Web/src/app/services` - comunicação com a API
- `GACT.Web/src/app/components` - UI para cada recurso

## Notas adicionais

- A aplicação frontend espera que a API esteja disponível em `http://localhost:5296/api`.
- O backend permite apenas requisições CORS de `http://localhost:4200`.
- As entidades `RoomLocation` e `SchedulingPeriod` são serializadas como inteiros na API, com nomes legíveis retornados via DTO.

## Suporte e melhorias

Para extender o sistema, você pode adicionar:

- autenticação e autorização no backend
- validação front-end de formulários
- paginação e filtros em endpoints GET
- armazenamento de ambiente de produção e URL da API em `environment.prod.ts`
