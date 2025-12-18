# Authentication in React - 3 Steps Guide

This is a simple guide for implementing authentication in React applications, based on the WorldWise project.

---

## 📋 The 3 Steps to Create Authentication

### **Step 1: Create an Authentication Context**

Create a context that manages the authentication state and provides login/logout functions.

**What you need:**

- State to store the user data
- State to track if user is authenticated (`isAuthenticate`)
- `login()` function to authenticate users
- `logout()` function to log users out

**Example Structure:**

```javascript
// FakeAuthContext.jsx
import { createContext, useContext, useReducer } from "react";

const AuthContext = createContext();

const initialState = {
  user: null,
  isAuthenticate: false,
};

function reducer(state, action) {
  switch (action.type) {
    case "login":
      return {
        ...state,
        user: action.payload,
        isAuthenticate: true,
      };
    case "logout":
      return {
        ...state,
        user: null,
        isAuthenticate: false,
      };
    default:
      throw new Error("Unknown action");
  }
}

function AuthProvider({ children }) {
  const [{ user, isAuthenticate }, dispatch] = useReducer(
    reducer,
    initialState
  );

  function login(email, password) {
    // Validate credentials
    // If valid, dispatch login action
    dispatch({ type: "login", payload: userData });
  }

  function logout() {
    dispatch({ type: "logout" });
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticate, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}

export { AuthProvider, useAuth };
```

---

### **Step 2: Create a Login Page**

Build a login form where users can enter their credentials.

**What you need:**

- Form with email and password inputs
- Submit handler that calls the `login()` function from context
- Navigation to redirect after successful login

**Example Structure:**

```javascript
// Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, isAuthenticate } = useAuth();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (email && password) {
      login(email, password);
    }
  }

  // Redirect to app if already authenticated
  useEffect(() => {
    if (isAuthenticate) navigate("/app");
  }, [isAuthenticate, navigate]);

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="submit">Login</button>
    </form>
  );
}
```

---

### **Step 3: Create a Protected Route Component**

Build a wrapper component that protects routes from unauthenticated access.

**What you need:**

- Check if user is authenticated
- Redirect to homepage/login if NOT authenticated
- Render protected content if authenticated

**Example Structure:**

```javascript
// ProtectedRoute.jsx
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useEffect } from "react";

function ProtectedRoute({ children }) {
  const { isAuthenticate } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticate) {
      navigate("/"); // Redirect to homepage or login
    }
  }, [isAuthenticate, navigate]);

  // Only render children if authenticated
  return isAuthenticate ? children : null;
}

export default ProtectedRoute;
```

**Usage in App.jsx:**

```javascript
import ProtectedRoute from "./pages/ProtectedRoute";

<Route
  path="/app"
  element={
    <ProtectedRoute>
      <AppLayout />
    </ProtectedRoute>
  }
/>;
```

---

## 🔑 Key Concepts to Remember

### **1. Authentication State Management**

- Use Context API (or Redux) to manage auth state globally
- Store user data and authentication status
- Provide login/logout functions to entire app

### **2. Login Flow**

1. User enters credentials in login form
2. Credentials are validated (against API or fake data)
3. If valid, update context state with user data
4. Redirect user to protected area

### **3. Route Protection**

- Wrap protected routes with `ProtectedRoute` component
- Check authentication status before rendering
- Redirect unauthenticated users away from protected pages

---

## ⚠️ Important Notes

### **Why `return isAuthenticate ? children : null;` is Important**

- **DON'T** just `return children` - this shows protected content before redirect
- **DO** check authentication before rendering to prevent content flash
- Return `null` for unauthenticated users while redirect happens

### **useEffect for Navigation**

- Navigation happens in `useEffect` to avoid side effects during render
- Include dependencies: `[isAuthenticate, navigate]`

### **Real vs Fake Authentication**

- This example uses fake authentication (hardcoded user)
- In real apps, replace with API calls to backend
- Store tokens (JWT) in localStorage or cookies
- Validate tokens on protected routes

---

## 🚀 Real-World Implementation

For production apps, you would:

1. **Replace fake auth with real API calls:**

   ```javascript
   async function login(email, password) {
     const response = await fetch("/api/login", {
       method: "POST",
       body: JSON.stringify({ email, password }),
     });
     const data = await response.json();
     if (data.token) {
       localStorage.setItem("token", data.token);
       dispatch({ type: "login", payload: data.user });
     }
   }
   ```

2. **Add token persistence:**

   - Store JWT tokens in localStorage
   - Check for existing tokens on app load
   - Auto-login if valid token exists

3. **Add loading states:**

   - Show spinner while checking authentication
   - Prevent flash of wrong content

4. **Add error handling:**
   - Show error messages for failed login
   - Handle expired tokens
   - Implement token refresh logic

---

## 📝 Summary

**The 3 Steps:**

1. ✅ **Create Auth Context** - Manage authentication state globally
2. ✅ **Create Login Page** - Let users authenticate
3. ✅ **Create Protected Route** - Guard sensitive routes

This pattern works for most React applications and can be extended with more features as needed!
