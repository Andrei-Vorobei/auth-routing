# Workspace Instructions: Auth Routing Starter

## Project Overview

A **React 19 + Redux authentication and routing** application built with Vite. This is a learning/starter project that implements user authentication with protected routes, user profile management, and secure token handling.

**Key capabilities**: User registration/login, protected routes, session persistence, and Redux state management for auth flows.

---

## Tech Stack & Architecture

### Core Dependencies
- **React 19.1** - UI framework (functional components only)
- **Redux Toolkit** - State management with `createSlice`, `createAsyncThunk`, `createApi`
- **React Router v7** - Client-side routing with protected routes
- **Vite** - Build tool with React plugin, HMR enabled
- **js-cookie** - Secure cookie management for auth tokens
- **React Redux** - React bindings for Redux store

### Build & Dev Tools
- **ESLint** (v9) + **Prettier** - Code formatting & linting
- **Stylelint** - CSS linting
- **npm scripts**: `dev` (Vite), `build`, `lint`, `eslint`, `prettier`, `stylelint`

### Path Aliases (Vite Config)
```
@components  → src/components
@pages       → src/pages
@services    → src/services
@utils       → src/utils
@hooks       → src/hooks
@ui          → src/ui
@hoc         → src/hoc (planned)
@contexts    → src/contexts (planned)
```

---

## Architecture & Conventions

### 1. **State Management (Redux)**
- **Store**: `src/services/store.js` - Combined slices + RTK Query middleware
- **Slices**: Redux Toolkit slices in `src/services/user/`
  - `slice.js` - reducers & state shape
  - `actions.js` - async thunks using `createAsyncThunk`
- **API Integration**: RTK Query (`@reduxjs/toolkit/query/react`) for API calls

### 2. **Protected Routes**
- `src/components/protected-route/protected-route.jsx` - ProtectedRoute wrapper
- Routes checked in `App` component during mount via `checkUserAuth` thunk
- **Auth check trigger**: `isTokenExists()` + token validity from cookies

### 3. **Authentication Flow**
1. **Token Storage**:
   - `accessToken` → **cookies** (js-cookie) - included in request headers
   - `refreshToken` → `localStorage` - for token refresh logic
   - Check: `isTokenExists()` in `src/utils/tokens.js`

2. **Entry Point** (`src/main.jsx`):
   - Redux Provider wraps Router and App
   - StrictMode enabled for development

3. **App Initialization** (`src/components/app/app.jsx`):
   - `useEffect` on mount checks auth status via `checkUserAuth` thunk
   - Routes defined with `<ProtectedRoute>` wrapper for auth gates

### 4. **File Organization**
```
src/
├── components/          # React components
│   ├── app/            # Root App component with routing
│   ├── protected-route/# ProtectedRoute wrapper
│   └── ...
├── pages/              # Page components (Home, Login, Profile, Register)
├── services/
│   ├── store.js        # Redux store config
│   └── user/           # User domain (slice.js, actions.js)
├── utils/
│   ├── api.js          # API call functions (register, login, logout, getUser)
│   ├── request.js      # HTTP request wrapper with defaultOptions
│   ├── tokens.js       # Token management (isTokenExists)
│   ├── validators.js   # Form validation utilities
│   └── constants.js    # App constants
├── hooks/              # Custom React hooks (e.g., useFormWithValidation)
└── ui/                 # Reusable UI components (Input, Button, etc.)
```

---

## Critical Code Conventions & Rules

### **1. Async Functions in Utils (REQUIRED)**
**All functions in `src/utils/` MUST be:**
- ✅ `async` functions (not Promise-based)
- ✅ Awaiting all async operations
- ❌ **NO** `.then().catch()` chains
- ❌ **NO** naked Promises

**Example**:
```javascript
// ✅ CORRECT
export async function register(formData) {
  return await request('auth/register', { body: JSON.stringify(formData) });
}

// ❌ WRONG
export function register(formData) {
  return request('auth/register', { body: JSON.stringify(formData) });
}
```

### **2. Token Management**
- **`accessToken`**: Always stored in **cookies** for secure HTTP-only handling
  - Set after login: `Cookies.set('accessToken', response.accessToken)`
  - Sent in requests: `headers: { authorization: Cookies.get('accessToken') }`
- **`refreshToken`**: Stored in `localStorage` for token refresh
- **Check existence**: Use `isTokenExists()` from `tokens.js` before API calls

### **3. DefaultOptions Usage (IMPORTANT)**
- `defaultOptions` defined ONLY in `tokens.js` → `request()` function
- Must include consistent `Content-Type: 'application/json'` header
- **Issue**: `getUser` request currently misconfigured; fix Content-Type handling

### **4. ESLint Rules**
- **Import ordering**: `perfectionist/sort-imports` (alphabetical)
- **No unused imports**: `unused-imports/no-unused-imports`
- **No unused exports**: `import/no-unused-modules`
- **Strict import resolution**: `import/no-unresolved` enforced
- **React best practices**: react-hooks exhaustive-deps, react-refresh
- **Run linting**: `npm run lint` (runs stylelint + eslint + prettier)

### **5. Component Patterns**
- **Functional components only** - no class components
- **Custom hooks** - extracted to `src/hooks/` (e.g., `use-form-with-validation.js`)
- **Props destructuring** - prefer in function signature
- **useCallback/useMemo** - apply per React best practices for performance

---

## Known TODOs & Issues

From `README.md` - high priority fixes:

1. **Fix form design** - CSS gaps in registration/login forms
2. **Async utils** - Refactor all utils to async/await (no Promise chains)
3. **DefaultOptions config** - Ensure `getUser` sets `Content-Type` header correctly
4. **AccessToken via cookies** - Audit all token handling
5. **isTokenExists function** - Already exists in `tokens.js`; ensure used in `checkUserAuth` action
6. **checkUserAuth async** - Must be async without Promise chains

**Status**: Currently in **form validation & API integration phase**. App boots but auth flow incomplete.

---

## Development Workflow

### Quick Commands
```bash
npm run dev        # Start Vite dev server (auto-opens in browser)
npm run build      # Production build to dist/
npm run lint       # Run all linters (stylelint + eslint + prettier)
npm run eslint     # ESLint fix only
npm run prettier   # Prettier format only
npm run stylelint  # Stylelint fix only
npm run preview    # Preview production build
```

### Running the Dev Server
The workspace has a task `npm: npm: dev` that starts Vite. Use `run_task` tool with:
- `workspaceFolder`: `c:\Users\March\Desktop\Javascript\auth-routing-starter`  
- `id`: `npm: npm: dev`

---

## Common Patterns & Anti-Patterns

### ✅ CORRECT PATTERNS

**Redux Async Action with RTK Query**:
```javascript
export const checkUserAuth = createAsyncThunk(
  'user/checkUserAuth',
  async (_, { dispatch }) => {
    try {
      if (isTokenExists()) {
        const response = await dispatch(
          authApi.endpoints.getUser.initiate(undefined, { forceRefetch: true })
        );
        // ... handle response
      }
    } finally {
      dispatch(setIsAuthChecked(true));
    }
  }
);
```

**Protected Route**:
```javascript
export const App = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    if (isTokenExists()) {
      dispatch(checkUserAuth());
    }
  }, [dispatch]);
  // Routes with <ProtectedRoute component={<Profile />} />
};
```

### ❌ ANTI-PATTERNS (AVOID)

- **Promise chains** in utils: Use `async/await` instead
- **Mixing token storage**: Keep accessToken in cookies, refreshToken in localStorage
- **Direct fetch calls**: Always use API layer (`src/utils/api.js`)
- **Hardcoded strings**: Use `constants.js` for API URLs, error messages
- **Prop drilling**: Consider Redux or context for deeply nested props

---

## Debugging & Troubleshooting

### Port Issues
- Vite default: `http://localhost:5173`
- Check `vite.config.js` `server.open` - set to `true` for auto-open

### CSS Gaps in Forms
- Review `src/components/` form implementations
- Check `src/index.css` for global styles
- Run `npm run stylelint` to fix CSS ordering/issues

### Auth Not Persisting
- Verify `js-cookie` is installed: `npm list js-cookie`
- Check browser DevTools > Application > Cookies for `accessToken`
- Ensure `isTokenExists()` returns true after login
- Debug `checkUserAuth` dispatch in browser console

### Build Errors
- Run `npm run build` locally to catch missing imports
- Check ESLint errors: `npm run eslint`
- Verify path aliases match `vite.config.js`

---

## Related Documentation

- **Vite Docs**: https://vite.dev/config/
- **React 19**: https://react.dev
- **Redux Toolkit**: https://redux-toolkit.js.org/
- **React Router v7**: https://reactrouter.com/
- **ESLint Flat Config**: https://eslint.org/docs/latest/

---

## Questions or Improvements?

- Clarify form design requirements before fixing CSS gaps
- Prioritize async/await refactor once API calls are finalized
- Consider adding API response interceptor for automatic token refresh
- Future: Add error boundaries and loading states to ProtectedRoute

