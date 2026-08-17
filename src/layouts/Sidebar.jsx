import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  LayoutGrid,
  ClipboardList,
  ChevronDown,
  LogOut,
  User2Icon,
} from 'lucide-react'
import { useAuthStore } from '../store/useAuthStore'

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)

  const usuario = useAuthStore((state) => state.usuario)
  const sair = useAuthStore((state) => state.sair)

  // Item ativo com fundo laranja suave + pílula à esquerda, em vez de bloco cheio.
  const classeLink = ({ isActive }) =>
    `relative flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
      isActive
        ? 'bg-primary/10 text-primary before:absolute before:left-0 before:top-1/2 before:h-5 before:w-1 before:-translate-y-1/2 before:rounded-full before:bg-primary before:content-[""]'
        : 'text-gray-600 hover:bg-primary/5'
    }`

  const inicialNome = usuario ? usuario.nome.trim().charAt(0).toUpperCase() : null

  return (
    <div className="flex h-full w-64 flex-col justify-between rounded-2xl border border-slate-100 bg-white p-4 shadow-xl shadow-slate-200/50">
      {/* Topo */}
      <div>
        {/* Logo */}
        <div className="mb-8 flex justify-center border-b border-slate-100 pb-6">
          <img src="/LogoDecola.svg" alt="Logo Decola" className="h-12" />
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
      <div className="relative">
        {/* Card suspenso com os dados da conta */}
        <div
          className={`absolute bottom-full left-0 mb-3 w-full transform rounded-2xl border border-slate-100 bg-white p-4 shadow-2xl shadow-slate-300/50 transition-all duration-300 ease-out ${
            isOpen
              ? 'translate-y-0 opacity-100'
              : 'pointer-events-none translate-y-4 opacity-0'
          }`}
        >
          {usuario ? (
            <div className="flex flex-col gap-3 text-sm">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Nome
                </p>
                <p className="mt-0.5 font-medium text-secondary">{usuario.nome}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  E-mail
                </p>
                <p className="mt-0.5 break-words font-medium text-secondary">
                  {usuario.email}
                </p>
              </div>
              <button
                type="button"
                onClick={sair}
                className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-red-50 py-2 font-medium text-red-600 transition hover:bg-red-100"
              >
                <LogOut size={16} />
                Sair
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3 text-sm">
              <p className="font-medium text-secondary">Você não está logado.</p>
              <NavLink
                to="/login"
                className="rounded-xl bg-primary py-2 text-center font-medium text-white transition hover:bg-primary/90"
              >
                Entrar
              </NavLink>
            </div>
          )}
        </div>

        {/* Cartão do usuário */}
        <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5 transition hover:bg-slate-100">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-primary to-accent text-xs font-bold text-white">
              {inicialNome ?? <User2Icon size={16} />}
            </div>
            <span className="truncate text-sm font-semibold text-gray-700">
              {usuario ? usuario.nome : 'Visitante'}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-md p-1 transition hover:bg-slate-200"
            aria-label="Opções da conta"
          >
            <ChevronDown
              size={18}
              className={`transition-transform duration-300 ${
                isOpen ? 'rotate-180 text-primary' : 'text-gray-500'
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  )
}
