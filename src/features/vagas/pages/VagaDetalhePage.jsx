import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { buscarVagaPorId } from '../services/vagasService'
import SucessoCandidaturaDialog from '../components/SucessoCandidaturaDialog'
import { useAuthStore } from '../../../store/useAuthStore'
import { useCandidaturasStore } from '../../../store/useCandidaturasStore'

export default function VagaDetalhePage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [vaga, setVaga] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [mostrarDialog, setMostrarDialog] = useState(false)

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
    setMostrarDialog(true)
  }

  const classeRotulo =
    'font-medium text-[#323D55]'
  const classeValor = 'text-slate-500'

  if (carregando) {
    return <p className="py-16 text-center text-slate-500">Carregando vaga...</p>
  }

  if (erro) {
    return (
      <div className="py-16 text-center">
        <p className="text-slate-500">{erro}</p>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="mt-4 text-primary hover:underline"
        >
          Voltar para as vagas
        </button>
      </div>
    )
  }

  return (
    <div className="w-full">
      {/* Banner de topo */}
      <div className="relative w-full overflow-hidden rounded-2xl">
        <img
          src="/banner.svg"
          alt="Banner Decola"
          className="h-88 w-full object-cover"
        />
      </div>

      {/* Card de informações sobre o banner */}
      <div className="relative -mt-64 mx-4 rounded-2xl bg-white p-6 shadow-xl shadow-slate-200/50 md:mx-12 md:p-7">
        {/* Título + FECHAR */}
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-2xl font-bold text-secondary md:text-3xl">
            {vaga.titulo}
          </h1>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="shrink-0 text-xs font-bold uppercase tracking-wider text-secondary transition-colors hover:text-primary"
          >
            Fechar
          </button>
        </div>

        <div className="mt-9 border-t border-[#999999]" />

        {/* Seção: Informações */}
        <p className="mt-12 rounded-lg bg-secondary px-4 py-2 text-xs font-bold uppercase tracking-wider text-white">
          Informações
        </p>

        <div className="mt-8 grid grid-cols-[200px_1fr] gap-x-16 gap-y-6 text-sm">
          <span className={classeRotulo}>Escala:</span>
          <span className={classeValor}>{vaga.escala}</span>

          <span className={classeRotulo}>Horário de Trabalho:</span>
          <span className={classeValor}>{vaga.horarioTrabalho}</span>

          <span className={classeRotulo}>Carga Horária Diária:</span>
          <span className={classeValor}>{vaga.cargaHorariaDiaria}</span>
        </div>

        {/* Seção: Perfil da Vaga */}
        <p className="mt-12 rounded-lg bg-secondary px-4 py-2 text-xs font-bold uppercase tracking-wider text-white">
          Perfil da Vaga
        </p>

        <div className="mt-8 space-y-8 text-sm">
          <div className="grid grid-cols-[200px_1fr] gap-x-16">
            <span className={classeRotulo}>Detalhes da Função:</span>
            <p className={classeValor}>{vaga.descricao}</p>
          </div>

          <div className="grid grid-cols-[200px_1fr] gap-x-16">
            <span className={classeRotulo}>Requisitos:</span>
            <ul className={classeValor}>
              {vaga.requisitos.map((requisito) => (
                <li key={requisito} className="flex items-start gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  {requisito}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-[200px_1fr] gap-x-16">
            <span className={classeRotulo}>Atividades:</span>
            <ul className={classeValor}>
              {vaga.atividades.map((atividade) => (
                <li key={atividade} className="flex items-start gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  {atividade}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-[200px_1fr] gap-x-16">
            <span className={classeRotulo}>Informações Adicionais:</span>
            <p className={classeValor}>{vaga.informacoesAdicionais}</p>
          </div>
        </div>

        {/* Botão de candidatura */}
        <div className="mt-10 flex justify-center">
          {jaCandidatou(vaga.id) ? (
            <p className="w-full max-w-md rounded-xl bg-green-50 px-4 py-3 text-center text-sm font-medium text-green-700">
              ✓ Você já se candidatou a esta vaga.
            </p>
          ) : (
            <button
              type="button"
              onClick={aoCandidatar}
              className="h-12 w-52 rounded-xl bg-primary font-bold text-white shadow-md shadow-primary/30 transition-all duration-200 hover:bg-primary/90 hover:shadow-primary/40"
            >
              {usuario ? 'Candidatar' : 'Entrar para se candidatar'}
            </button>
          )}
        </div>
      </div>

      {/* Dialog de sucesso após a candidatura */}
      <SucessoCandidaturaDialog
        aberto={mostrarDialog}
        tituloVaga={vaga.titulo}
        aoFechar={() => setMostrarDialog(false)}
      />
    </div>
  )
}
