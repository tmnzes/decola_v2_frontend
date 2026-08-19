import { Link } from 'react-router-dom'
import { Calendar, ChevronRight } from 'lucide-react'

const mesesAbreviados = [
  'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun',
  'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez',
]

export default function VagaCard({ vaga }) {
  // '01/08/2026' -> dia = '01', mês = 'Ago'
  const [dia, mesNumero] = vaga.inicioInscricoes.split('/')
  const mes = mesesAbreviados[Number(mesNumero) - 1]

  return (
    <article className="flex w-full flex-col overflow-hidden rounded-md bg-white shadow-[0_2px_12px_rgba(0,0,0,0.08)]">
      {/* Imagem */}
      <div className="relative h-[180px] w-full">
        <img
          src="/banner_vaga2.png"
          alt={vaga.titulo}
          className="h-full w-full object-cover"
        />

        {/* Data de início das inscrições */}
        <div className="absolute bottom-0 right-0 flex h-[44px] w-[34px] flex-col items-center justify-center rounded-tl-md bg-accent text-white">
          <span className="text-[12px] font-semibold leading-4">
            {dia}
          </span>

          <span className="text-[10px] font-medium leading-3">
            {mes}
          </span>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="flex flex-1 flex-col px-5 pb-5">
        {/* Informações */}
        <div className="flex items-center gap-4 border-b border-gray-100 py-3 text-[11px] text-gray-500">
          {/* Status do Decola */}
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span>{vaga.status}</span>
          </div>

          {/* Fim das inscrições */}
          <div className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />

            <span>até {vaga.fimInscricoes}</span>
          </div>
        </div>

        {/* Título */}
        <h2 className="mt-4 line-clamp-2 text-[17px] font-semibold leading-[1.25] text-gray-900">
          {vaga.titulo}
        </h2>

        {/* Descrição */}
        <p className="mb-auto mt-3 line-clamp-3 text-[12px] leading-5 text-gray-400">
          {vaga.descricao}
        </p>

        {/* Link para detalhes */}
        <Link
          to={`/vagas/${vaga.id}`}
          className="mt-4 inline-flex items-center gap-1 text-[12px] font-bold text-accent transition-colors hover:text-secondary"
        >
          Mais informações
          <ChevronRight className="h-3.5 w-3.5" strokeWidth={2.5} />
        </Link>
      </div>
    </article>
  )
}
