# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


# Vite React Todo CRUD (Bootstrap 3)

## Setup
1. npm create vite@latest my-todo-app -- --template react
2. cd my-todo-app
3. npm install
4. npm run dev

## Files
- index.html
  - Adds Bootstrap 3 CDN to use panels, grid, buttons.
- src/main.jsx
  - React entry point.
- src/App.jsx
  - Main container; loads todos; controls create/update/delete flows.
- src/api.js
  - Fetch wrappers for backend endpoints. Set BASE if your API runs on another origin.
- src/components/TodoForm.jsx
  - Form for creating/updating todos.
- src/components/TodoList.jsx
  - Renders list of todos.
- src/components/TodoItem.jsx
  - Single todo with actions (edit/delete/toggle).

## API mapping
- Create: POST /create { title, description }
- Read:   GET  /read
- Show:   GET  /show?id=ID
- Update: POST /update { id, title, description, is_completed }
- Delete: POST /delete { id }

## Notes
- If API runs on different origin, set BASE in src/api.js and ensure CORS is enabled.
- This example uses Bootstrap 3 classes; adopt to Bootstrap 4/5 if you want modern styles.




