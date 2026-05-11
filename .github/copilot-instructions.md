# CRM Project Guidelines
applyTo: "**"
## Technology

- Use **React** with **functional components** and **hooks** exclusively. No class components.
- State: `useState`, `useReducer`, `useContext`. Side effects: `useEffect`, `useCallback`, `useMemo`.
- Keep components small and single-responsibility; extract custom hooks for reusable logic.

## Styling

- Use **Tailwind CSS** for all UI styling. No inline `style` props, no CSS Modules, no styled-components.
- Compose utility classes directly on JSX elements.
- For repeated patterns, extract a small component rather than using `@apply`.

## Language Conventions

- **Code** (variable names, function names, comments, file names): English only.
- **UI text** (labels, buttons, placeholders, error messages, headings visible to the user): Hungarian only.
- Example:
  ```jsx
  // Fetch customer list from API
  const [customerList, setCustomerList] = useState([]);

  return <button className="px-4 py-2 bg-blue-600 text-white">Ügyfelek betöltése</button>;
  ```

## Security

- **Never** log passwords, tokens, API keys, or any credentials to the console (`console.log`, `console.debug`, etc.).
- Sanitize user input before rendering or sending to APIs.
- Store tokens in memory or `httpOnly` cookies — never in `localStorage` or `sessionStorage`.