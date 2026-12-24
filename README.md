# React Basics POC

A small React + TypeScript + Vite employee directory designed for .NET developers who are new to React.

## Scope

- React functional components and JSX
- Component composition
- Props and callback props
- `useState`
- Controlled inputs and form events
- Conditional rendering (loading, error and empty states)
- Rendering lists with `map()` and stable keys
- Immutable updates with `map()` and `filter()`
- `useEffect` to load mock API data
- Derived data for employee counts and search (computed during render)

## Not included

- ASP.NET Core backend or database
- Authentication
- Test cases or test framework
- Redux or advanced state management

## Run locally

Requires Node.js (LTS recommended).

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

Create a production build:

```bash
npm run build
```

## Mock API

The mock API is in `src/services/employeeApi.ts`. It uses in-memory data and small artificial delays to simulate asynchronous HTTP requests. Data resets when the page is refreshed.

## Where to look

- `src/App.tsx`: application state, `useEffect`, derived search results and callbacks
- `src/components/EmployeeForm.tsx`: controlled inputs, form submission and props
- `src/components/EmployeeTable.tsx`: props, list rendering, keys and conditional rendering
- `src/components/StatCard.tsx`: reusable component and props
- `src/services/employeeApi.ts`: mock asynchronous API functions
- `src/types/Employee.ts`: TypeScript model
