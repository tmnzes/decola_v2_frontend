import { Calendar, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function VagaCard({ vaga }) {
  return (
    <Link
      to={`/vagas/${vaga.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-video overflow-hidden">
        <div className="absolute inset-0 z-10 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-40" />

        <img
          src={vaga.imagem}
          alt={vaga.titulo}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute bottom-3 left-3 z-20">
          <span className="rounded-full border border-white/20 bg-black/40 px-3 py-1 text-xs text-white backdrop-blur-sm">
            {vaga.status}
          </span>
        </div>
      </div>

      <div className="px-5 pb-2 pt-5">
        <h3 className="line-clamp-2 text-xl font-semibold leading-tight text-slate-900 transition-colors group-hover:text-primary">
          {vaga.titulo}
        </h3>
      </div>

      <div className="grow px-5 pb-4">
        <div className="flex items-center gap-3 rounded-lg border border-slate-100 bg-slate-50 p-3 text-sm text-slate-600">
          <Calendar className="h-4 w-4 text-primary" />
          <span className="font-medium">{vaga.publicadoEm}</span>
        </div>
      </div>

      <div className="mt-auto px-5 pb-5 pt-0">
        <span className="flex items-center justify-center rounded-xl bg-primary py-2 font-medium text-white shadow-sm transition-all duration-300 hover:bg-primary/90">
          Candidatar-se
          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  )
}
