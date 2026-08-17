import { Navigate } from 'react-router-dom'
import { useAuthStore } from '../store/useAuthStore'

// Página só pode ser acessada por quem está logado.
// Quem não está logado é enviado para o login.
export default function RotaProtegida({ children }) {
  const usuario = useAuthStore((state) => state.usuario)

  if (!usuario) {
    return <Navigate to="/login" replace />
  }

  return children
}
