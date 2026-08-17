import { Calendar, Flag, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function VagaCard({ vaga }) {
  return (
    <Link
      to={`/vagas/${vaga.id}`}
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white"
    >
      <div className="relative h-36 overflow-hidden">
        <img
          src={vaga.imagem}
          alt={vaga.titulo}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="px-4 pb-2 pt-4">
        <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-secondary">
          {vaga.titulo}
        </h3>
      </div>

      <div className="grow space-y-1.5 px-4 pb-3 text-xs text-slate-600">
        <div className="flex items-center gap-2">
          <Calendar className="h-3.5 w-3.5 shrink-0 text-accent" />
          <span>
            Início: <span className="font-medium">{vaga.inicioInscricoes}</span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Flag className="h-3.5 w-3.5 shrink-0 text-accent" />
          <span>
            Término: <span className="font-medium">{vaga.fimInscricoes}</span>
          </span>
        </div>
      </div>

      <div className="mt-auto px-4 pb-4">
        <span className="flex items-center justify-center gap-1.5 rounded-lg bg-accent/10 py-1.5 text-xs font-semibold text-accent">
          Mais informações
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  )
}
