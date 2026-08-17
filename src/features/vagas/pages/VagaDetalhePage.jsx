import { useEffect, useState } from 'react'
import { ArrowLeft, MapPin, Wallet, Clock } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { buscarVagaPorId } from '../services/vagasService'
import { useAuthStore } from '../../../store/useAuthStore'
import { useCandidaturasStore } from '../../../store/useCandidaturasStore'

export default function VagaDetalhePage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [vaga, setVaga] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  const usuario = useAuthStore((state) => state.usuario)
  const candidatar = useCandidaturasStore((state) => state.candidatar)
  const jaCandidatou = useCandidaturasStore((state) => state.jaCandidatou)

  useEffect(() => {
    buscarVagaPorId(id)
      .then(setVaga)
      .catch(() => setErro('Vaga não encontrada.'))
      .finally(() => setCarregando(false))
  }, [id])

  function aoCandidatar() {
    if (!usuario) {
      // Guarda a vaga de onde veio para voltar depois do login.
      navigate('/login', { state: { de: `/vagas/${id}` } })
      return
    }

    candidatar(vaga)
  }

  if (carregando) {
    return <p className="py-16 text-center text-slate-500">Carregando vaga...</p>
  }

  if (erro) {
    return (
      <div className="py-16 text-center">
        <p className="text-slate-500">{erro}</p>
        <Link to="/" className="mt-4 inline-block text-primary hover:underline">
          Voltar para as vagas
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Voltar para as vagas
      </Link>

      <div className="mt-4 rounded-2xl border border-slate-100 bg-white p-8 shadow-xl shadow-slate-200/50">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{vaga.titulo}</h1>
            <p className="mt-1 text-slate-600">{vaga.empresa}</p>
          </div>
          <span className="shrink-0 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            {vaga.status}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-6 text-sm text-slate-500">
          <span className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" />
            {vaga.local} · {vaga.modalidade}
          </span>
          <span className="flex items-center gap-2">
            <Wallet className="h-4 w-4 text-primary" />
            {vaga.salario}
          </span>
          <span className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" />
            {vaga.publicadoEm}
          </span>
        </div>

        <div className="mt-6 border-t border-slate-100 pt-6">
          <h2 className="font-semibold text-slate-900">Sobre a vaga</h2>
          <p className="mt-2 text-slate-700">{vaga.descricao}</p>
        </div>

        <div className="mt-6">
          <h2 className="font-semibold text-slate-900">Requisitos</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-700">
            {vaga.requisitos.map((requisito) => (
              <li key={requisito}>{requisito}</li>
            ))}
          </ul>
        </div>

        <div className="mt-8 border-t border-slate-100 pt-6">
          {jaCandidatou(vaga.id) ? (
            <p className="rounded-xl bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
              ✓ Você já se candidatou a esta vaga.
            </p>
          ) : (
            <button
              type="button"
              onClick={aoCandidatar}
              className="rounded-xl bg-primary px-6 py-3 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:bg-primary/90"
            >
              {usuario ? 'Candidatar-se' : 'Entrar para se candidatar'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
