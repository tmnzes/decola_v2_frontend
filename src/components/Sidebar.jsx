import { NavLink, useNavigate } from 'react-router-dom'
import { LayoutGrid, ClipboardList, LogOut } from 'lucide-react'
import { useAuthStore } from '../store/useAuthStore'

export default function Sidebar() {
  const navigate = useNavigate()
  const usuario = useAuthStore((state) => state.usuario)
  const sair = useAuthStore((state) => state.sair)

  function aoSair() {
    sair()
    navigate('/login')
  }

  // Item ativo com fundo azul suave + pílula à esquerda, em vez de bloco cheio.
  const classeItemAtivo =
    'bg-accent/10 text-accent before:absolute before:left-0 before:top-1/2 before:h-5 before:w-1 before:-translate-y-1/2 before:rounded-full before:bg-accent before:content-[""]'
  const classeItemInativo = 'text-slate-600 hover:bg-accent/5'

  const classeLink = ({ isActive }) =>
    `relative flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition duration-200 ${
      isActive ? classeItemAtivo : classeItemInativo
    }`

  return (
    <div className="flex h-full w-64 flex-col justify-between rounded-2xl border border-slate-100 bg-white p-4 shadow-xl shadow-slate-200/50">
      {/* Topo */}
      <div>
        {/* Logo */}
        <div className="mb-8 flex justify-center border-b border-slate-100 pb-6">
          <img src="/LogoDecolaAzul.png" alt="Logo Decola" className="h-12" />
        </div>

        {/* Menu */}
        <nav className="flex flex-col gap-1.5">
          <NavLink to="/" end className={classeLink}>
            <LayoutGrid size={18} strokeWidth={2.5} />
            Decolas
          </NavLink>

          <NavLink to="/minhas-candidaturas" className={classeLink}>
            <ClipboardList size={18} strokeWidth={2.5} />
            Minhas Inscrições
          </NavLink>
        </nav>
      </div>

      {/* Usuário */}
      <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-4">
        <span className="truncate text-xs font-medium text-slate-500">
          {usuario ? `Olá, ${usuario.nome}` : 'Olá, Visitante'}
        </span>

        {usuario ? (
          <button
            type="button"
            onClick={aoSair}
            title="Sair"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-500"
          >
            <LogOut size={14} />
          </button>
        ) : (
          <NavLink
            to="/login"
            className="text-xs font-medium text-accent transition hover:underline"
          >
            Entrar
          </NavLink>
        )}
      </div>
    </div>
  )
}
