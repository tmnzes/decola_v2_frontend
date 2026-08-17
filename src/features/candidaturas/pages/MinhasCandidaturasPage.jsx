import { ClipboardList } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCandidaturasStore } from '../../../store/useCandidaturasStore'

export default function MinhasCandidaturasPage() {
  const candidaturas = useCandidaturasStore((state) => state.candidaturas)

  return (
    <div className="mx-auto max-w-3xl">
      {/* Barra de título */}
      <div className="mb-8 flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-200/50">
        <div className="rounded-xl bg-linear-to-br from-primary/10 to-primary/10 p-2.5 text-primary">
          <ClipboardList size={24} strokeWidth={2.5} />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-gray-800">Minhas Inscrições</h2>
          <p className="text-xs font-medium tracking-wider text-slate-500">
            Acompanhe o status das vagas que você se candidatou
          </p>
        </div>
      </div>

      {candidaturas.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-slate-600">
            Você ainda não se candidatou a nenhuma vaga.
          </p>
          <Link
            to="/"
            className="mt-4 inline-block rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-primary/90"
          >
            Ver vagas disponíveis
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {candidaturas.map((candidatura) => (
            <div
              key={candidatura.vagaId}
              className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-5 shadow-md"
            >
              <div>
                <h3 className="font-semibold text-slate-900">
                  {candidatura.tituloVaga}
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  {candidatura.nomeEmpresa}
                </p>
              </div>
              <div className="text-right">
                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                  Enviada
                </span>
                <p className="mt-2 text-xs text-slate-400">
                  Em {candidatura.dataCandidatura}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
