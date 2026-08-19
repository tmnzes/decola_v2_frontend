import { useEffect, useState } from 'react'
import { listarVagas } from '../services/vagasService'
import VagaCard from '../components/VagaCard'

export default function VagasPage() {
  const [vagas, setVagas] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [busca, setBusca] = useState('')

  useEffect(() => {
    listarVagas()
      .then(setVagas)
      .finally(() => setCarregando(false))
  }, [])

  // A tela de Decolas mostra somente as vagas abertas para inscrição.
  const vagasAbertas = vagas.filter((vaga) => vaga.status === 'Aberto')

  const vagasFiltradas = vagasAbertas.filter((vaga) => {
    const termo = busca.trim().toLowerCase()

    if (!termo) {
      return true
    }

    return (
      vaga.titulo.toLowerCase().includes(termo) ||
      vaga.empresa.toLowerCase().includes(termo)
    )
  })

  return (
    <div className="flex min-h-screen flex-col">
      <main className="container mx-auto max-w-7xl px-6">
        {/* Seção: Processos de Decola */}
        <section className="mb-10 flex items-center justify-between gap-8 overflow-hidden rounded-2xl border border-slate-100 bg-white p-8 shadow-xl shadow-slate-200/50">
          {/* Título + busca */}
          <div className="max-w-xl">
            <h2 className="text-lg font-semibold text-secondary">
              Processos de Decola Abertos
            </h2>
            <p className="mt-1 text-xs font-medium tracking-wider text-slate-500">
              Escolha qual vaga deseja candidatar-se e decole
            </p>

            <input
              type="text"
              value={busca}
              onChange={(evento) => setBusca(evento.target.value)}
              placeholder="Buscar por cargo ou empresa..."
              className="mt-6 w-full max-w-md rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition-all placeholder:text-slate-400 focus:border-accent focus:bg-white focus:ring-2 focus:ring-accent/30"
            />
          </div>

          {/* Bloco decorativo */}
          <div className="relative hidden h-[174px] w-[215px] shrink-0 lg:block">
            {/* Bloco bege */}
            <div className="absolute bottom-0 right-0 h-full w-[132px] rounded-t-[14px] bg-[#FFECCB]" />

            {/* Círculo laranja */}
            <div className="absolute left-[64px] top-[68px] h-[36px] w-[36px] rounded-full bg-[#F9720E]" />

            {/* Pontos */}
            <div className="absolute right-[-9px] top-[8px] grid grid-cols-12 gap-[5px]">
              {Array.from({ length: 108 }).map((_, index) => (
                <span
                  key={index}
                  className="h-[3px] w-[3px] rounded-full bg-[#F9720E]"
                />
              ))}
            </div>
          </div>
        </section>

        {carregando && (
          <p className="py-16 text-center text-slate-500">Carregando vagas...</p>
        )}

        {!carregando && vagasFiltradas.length === 0 && (
          <p className="py-16 text-center text-slate-500">
            Nenhuma vaga encontrada para "{busca}".
          </p>
        )}

        {/* Grid de vagas */}
        <div className="grid grid-cols-1 gap-5 pb-10 md:grid-cols-2 lg:grid-cols-3">
          {vagasFiltradas.map((vaga) => (
            <VagaCard key={vaga.id} vaga={vaga} />
          ))}
        </div>
      </main>
    </div>
  )
}
