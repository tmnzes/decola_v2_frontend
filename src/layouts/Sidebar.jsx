import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { LayoutGrid, ClipboardList, EllipsisVertical, User2Icon } from 'lucide-react'
import { useAuthStore } from '../store/useAuthStore'

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)

  const usuario = useAuthStore((state) => state.usuario)
  const sair = useAuthStore((state) => state.sair)

  const classeLink = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
      isActive ? 'bg-primary text-white shadow-sm' : 'text-gray-600 hover:bg-gray-100'
    }`

  return (
    <div className="flex h-full w-64 flex-col justify-between rounded-2xl bg-white p-4 shadow-md">
      {/* Topo */}
      <div>
        {/* Logo */}
        <div className="mb-10 flex justify-center border-b border-gray-200 pb-6">
          <img src="/LogoDecola.svg" alt="Logo Decola" className="h-12" />
        </div>

        {/* Menu */}
        <nav className="flex flex-col gap-2">
          <NavLink to="/" end className={classeLink}>
            <LayoutGrid size={18} />
            Decolas
          </NavLink>

          <NavLink to="/minhas-candidaturas" className={classeLink}>
            <ClipboardList size={18} />
            Minhas Inscrições
          </NavLink>
        </nav>
      </div>

      {/* Usuário */}
      <div className="relative">
        {/* Card Suspenso */}
        <div
          className={`absolute bottom-full left-0 mb-3 w-full transform rounded-2xl border border-gray-200 bg-white p-4 shadow-xl transition-all duration-300 ease-out ${
            isOpen
              ? 'translate-y-0 opacity-100'
              : 'pointer-events-none translate-y-4 opacity-0'
          }`}
        >
          {usuario ? (
            <div className="flex flex-col gap-3 text-sm text-gray-600">
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-400">Nome</p>
                <p className="font-medium text-gray-800">{usuario.nome}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-400">E-mail</p>
                <p className="font-medium text-gray-800">{usuario.email}</p>
              </div>
              <button
                type="button"
                onClick={sair}
                className="mt-1 rounded-xl bg-primary py-2 font-medium text-white transition hover:bg-primary/90"
              >
                Sair
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3 text-sm text-gray-600">
              <p className="font-medium text-gray-800">Você não está logado.</p>
              <NavLink
                to="/login"
                className="rounded-xl bg-primary py-2 text-center font-medium text-white transition hover:bg-primary/90"
              >
                Entrar
              </NavLink>
            </div>
          )}
        </div>

        {/* Footer Usuário */}
        <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 px-3 py-3 transition hover:bg-gray-100">
          <div className="flex items-center gap-2">
            <User2Icon size={16} className="text-gray-500" />
            <span className="text-sm font-semibold text-gray-700">
              {usuario ? usuario.nome : 'Visitante'}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-md p-1 transition hover:bg-gray-200"
          >
            <EllipsisVertical
              size={18}
              className={`transition-transform duration-300 ${
                isOpen ? 'rotate-90 text-primary' : 'text-gray-500'
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  )
}
