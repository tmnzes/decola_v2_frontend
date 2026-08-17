import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Candidaturas ficam aqui porque a página de detalhe da vaga
// e a página "Minhas candidaturas" precisam do mesmo estado.

export const useCandidaturasStore = create(
  persist(
    (set, get) => ({
      candidaturas: [],

      candidatar: (vaga) => {
        const jaCandidatou = get().jaCandidatou(vaga.id)

        if (jaCandidatou) {
          return
        }

        const novaCandidatura = {
          vagaId: vaga.id,
          tituloVaga: vaga.titulo,
          nomeEmpresa: vaga.empresa,
          dataCandidatura: new Date().toLocaleDateString('pt-BR'),
        }

        set({ candidaturas: [...get().candidaturas, novaCandidatura] })
      },

      jaCandidatou: (idVaga) =>
        get().candidaturas.some(
          (candidatura) => candidatura.vagaId === Number(idVaga),
        ),
    }),
    {
      name: 'decola-candidaturas',
    },
  ),
)
