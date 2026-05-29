import React from "react"

import ReactDOM from "react-dom/client"

import "./index.css"

import App from "./App.jsx"

import { AuthProvider } from "./context/AuthContext"

import { WorkspaceProvider } from "./context/WorkspaceContext"

ReactDOM.createRoot(
  document.getElementById("root")
).render(

  <React.StrictMode>

    <AuthProvider>

      <WorkspaceProvider>

        <App />

      </WorkspaceProvider>

    </AuthProvider>

  </React.StrictMode>
)