import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import AppLayout from '../layouts/AppLayout'
import VagasPage from '../features/vagas/pages/VagasPage'
import VagaDetalhePage from '../features/vagas/pages/VagaDetalhePage'
import LoginPage from '../features/login/pages/LoginPage'
import MinhasCandidaturasPage from '../features/candidaturas/pages/MinhasCandidaturasPage'
import { useAuthStore } from '../store/useAuthStore'

// Precisa ser um componente separado para poder usar useLocation,
// que só funciona dentro do <BrowserRouter>.
function RotasInternas() {
  const usuario = useAuthStore((state) => state.usuario)
  const location = useLocation()

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<VagasPage />} />
        <Route path="/vagas/:id" element={<VagaDetalhePage />} />
        <Route
          path="/minhas-candidaturas"
          element={
            usuario ? (
              <MinhasCandidaturasPage />
            ) : (
              <Navigate
                to="/login"
                replace
                state={{ de: location.pathname }}
              />
            )
          }
        />
      </Route>

      <Route path="/login" element={<LoginPage />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <RotasInternas />
    </BrowserRouter>
  )
}
