# To-do App (ASP.NET Core + React)

A full-stack to-do list: a REST API in C# with ASP.NET Core and a React frontend built with Vite.
You can add tasks with a priority, edit their title, change the priority, mark them as done and delete them.

**Tech:** C#, .NET 9, ASP.NET Core Web API, React 19, Vite, JavaScript, CSS

## Features

- Add a task with a priority (Low, Medium, High)
- Edit a task's title in place (the input gets focus automatically)
- Change the priority of an existing task
- Mark a task as done or not done
- Delete a task

## API

| Method | Route | What it does |
|---|---|---|
| GET | `/api/todos` | List all tasks |
| POST | `/api/todos` | Create a task (`{ "title": "...", "priority": "High" }`) |
| PUT | `/api/todos/{id}/complete` | Toggle done / not done |
| PUT | `/api/todos/{id}/update` | Change the title |
| PUT | `/api/todos/{id}/priority` | Change the priority |
| DELETE | `/api/todos/{id}` | Delete a task |

Priorities are sent and returned as strings thanks to `JsonStringEnumConverter`. CORS allows the Vite
dev server on `http://localhost:5173`. `backend/ToDoApi.http` has example requests you can run from
VS Code or Visual Studio.

## How it's built

The backend is a single controller (`TodosController.cs`) around a `Todo` model with an id, a title, a done
flag and an optional priority enum. Tasks live in memory, so they reset when the API restarts. The
frontend (`frontend/src/App.jsx`) keeps the list in React state, calls the API with `fetch` and updates the
state after each call, so the page never reloads.

## How to run

You need the .NET 9 SDK and Node.js.

```bash
# Terminal 1: the API on http://localhost:5195
cd backend
dotnet run

# Terminal 2: the frontend on http://localhost:5173
cd frontend
npm install
npm run dev
```

## Possible improvements

- Store tasks in a database (for example SQLite with Entity Framework Core) instead of in memory
- Validate input on the server (empty titles)
- Read the API address from an environment variable instead of a constant in `App.jsx`
