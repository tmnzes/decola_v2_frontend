import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { usuarioMock } from '../mocks/mockData'

// QUANDO O BACKEND EXISTIR:
// troque o retorno por uma chamada real, por exemplo:
//   const resposta = await fetch(`${import.meta.env.VITE_API_URL}/login`, {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({ usuario, senha }),
//   })
//   return resposta.json()
// As telas não precisarão mudar.

async function login(usuario, senha) {
  const credenciaisValidas =
    usuario === usuarioMock.usuario && senha === usuarioMock.senha

  if (!credenciaisValidas) {
    throw new Error('Usuário ou senha inválidos.')
  }

  return {
    id: usuarioMock.id,
    nome: usuarioMock.nome,
    usuario,
  }
}

export const useAuthStore = create(
  persist(
    (set) => ({
      usuario: null,

      entrar: async (usuario, senha) => {
        const usuarioLogado = await login(usuario, senha)
        set({ usuario: usuarioLogado })
      },

      sair: () => set({ usuario: null }),
    }),
    {
      name: 'decola-auth',
    },
  ),
)
