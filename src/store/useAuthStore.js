import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { login } from '../features/auth/services/authService'

export const useAuthStore = create(
  persist(
    (set) => ({
      usuario: null,

      entrar: async (email, senha) => {
        const usuario = await login(email, senha)
        set({ usuario })
      },

      sair: () => set({ usuario: null }),
    }),
    {
      name: 'decola-auth',
    },
  ),
)
