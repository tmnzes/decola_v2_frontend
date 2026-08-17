import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './layouts/AppLayout'
import RotaProtegida from './layouts/RotaProtegida'
import VagasPage from './features/vagas/pages/VagasPage'
import VagaDetalhePage from './features/vagas/pages/VagaDetalhePage'
import LoginPage from './features/auth/pages/LoginPage'
import MinhasCandidaturasPage from './features/candidaturas/pages/MinhasCandidaturasPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<VagasPage />} />
          <Route path="/vagas/:id" element={<VagaDetalhePage />} />
          <Route
            path="/minhas-candidaturas"
            element={
              <RotaProtegida>
                <MinhasCandidaturasPage />
              </RotaProtegida>
            }
          />
        </Route>

        <Route path="/login" element={<LoginPage />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
