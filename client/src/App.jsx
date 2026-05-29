import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom"

import LandingPage from "./pages/LandingPage"

import AuthSuccess from "./pages/AuthSuccess"

import Dashboard from "./pages/Dashboard"

import DriveFiles from "./pages/DriveFiles"

import SemanticSearch from "./pages/SemanticSearch"

import AIChat from "./pages/AIChat"

import VectorDB from "./pages/VectorDB"

import ProtectedRoute from "./routes/ProtectedRoute"

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<LandingPage />}
        />

        <Route
          path="/auth/success"
          element={<AuthSuccess />}
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/drive-files"
          element={
            <ProtectedRoute>
              <DriveFiles />
            </ProtectedRoute>
          }
        />

        <Route
          path="/semantic-search"
          element={
            <ProtectedRoute>
              <SemanticSearch />
            </ProtectedRoute>
          }
        />

        <Route
          path="/ai-chat"
          element={
            <ProtectedRoute>
              <AIChat />
            </ProtectedRoute>
          }
        />

        <Route
          path="/vector-db"
          element={
            <ProtectedRoute>
              <VectorDB />
            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>
  )
}

export default App