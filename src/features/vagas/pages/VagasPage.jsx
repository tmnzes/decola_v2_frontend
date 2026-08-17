import { useEffect, useState } from 'react'
import { Rocket } from 'lucide-react'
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
      {/* Banner */}
      <div className="relative w-full overflow-hidden rounded-2xl">
        <div className="relative container mx-auto flex h-30 max-w-7xl flex-col justify-center">
          <img
            className="h-full w-full object-cover"
            src="/banner.svg"
            alt="Banner"
          />
          <p className="absolute top-4 z-10 mx-auto max-w-xl pl-25 font-light text-white">
            "Aqui, cada passo no processo é um impulso rumo ao seu próximo voo.
            Porque crescer é parte do nosso destino."
          </p>
        </div>

        <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <main className="container relative z-10 mx-auto -mt-10 max-w-7xl px-6">
        {/* Barra de título */}
        <div className="mb-10 flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-200/50 transition-shadow duration-300 hover:shadow-2xl hover:shadow-slate-300/50">
          <div className="rounded-xl bg-linear-to-br from-accent/10 to-accent/10 p-2.5 text-accent">
            <Rocket size={24} strokeWidth={2.5} />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-secondary">
              Processos de Decola Abertos
            </h2>
            <p className="text-xs font-medium tracking-wider text-slate-500">
              Escolha qual vaga deseja candidatar-se e decole
            </p>
          </div>

          <input
            type="text"
            value={busca}
            onChange={(evento) => setBusca(evento.target.value)}
            placeholder="Buscar por cargo ou empresa..."
            className="ml-auto w-72 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm outline-none transition-all placeholder:text-slate-400 focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/30"
          />
        </div>

        {carregando && (
          <p className="py-16 text-center text-slate-500">Carregando vagas...</p>
        )}

        {!carregando && vagasFiltradas.length === 0 && (
          <p className="py-16 text-center text-slate-500">
            Nenhuma vaga encontrada para "{busca}".
          </p>
        )}

        {/* Grid de vagas */}
        <div className="grid grid-cols-1 gap-5 pb-10 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {vagasFiltradas.map((vaga) => (
            <VagaCard key={vaga.id} vaga={vaga} />
          ))}
        </div>
      </main>
    </div>
  )
}
