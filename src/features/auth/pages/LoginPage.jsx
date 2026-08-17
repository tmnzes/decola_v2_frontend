import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { Eye, EyeOff, User, Lock } from 'lucide-react'
import { useAuthStore } from '../../../store/useAuthStore'

export default function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const entrar = useAuthStore((state) => state.entrar)

  const [mostrarSenha, setMostrarSenha] = useState(false)
  const [erro, setErro] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm()

  async function aoEnviar(dados) {
    setErro('')

    try {
      await entrar(dados.email, dados.senha)
      navigate(location.state?.de ?? '/')
    } catch (e) {
      setErro(e.message)
    }
  }

  const classeCampo =
    'w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-4 font-medium text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary'

  return (
    <div className="flex min-h-screen">
      {/* Lado esquerdo: imagem */}
      <div className="relative hidden w-3/5 md:block">
        <img
          src="/banner_login.png"
          alt="Banner Decola"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>

      {/* Lado direito: formulário */}
      <div className="flex w-full items-center justify-center p-6 sm:p-12 md:w-2/5">
        <div className="w-full max-w-md rounded-3xl  bg-white p-8 shadow-xl/20">
          <form onSubmit={handleSubmit(aoEnviar)} className="space-y-5 text-[13px]">
            {/* E-mail */}
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="block font-semibold text-slate-700"
              >
                E-mail
              </label>
              <div className="group relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center pl-4">
                  <User className="h-5 w-5 text-slate-400 transition-colors group-focus-within:text-primary" />
                </div>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Digite seu e-mail"
                  {...register('email', { required: 'Informe seu e-mail.' })}
                  className={classeCampo}
                />
              </div>
              {errors.email && (
                <p className="text-sm text-red-600">{errors.email.message}</p>
              )}
            </div>

            {/* Senha */}
            <div className="space-y-2">
              <label
                htmlFor="senha"
                className="block font-semibold text-slate-700"
              >
                Senha
              </label>
              <div className="group relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center pl-4">
                  <Lock className="h-5 w-5 text-slate-400 transition-colors group-focus-within:text-primary" />
                </div>
                <input
                  id="senha"
                  type={mostrarSenha ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Digite sua senha"
                  {...register('senha', { required: 'Informe sua senha.' })}
                  className={`${classeCampo} pr-12`}
                />
                <button
                  type="button"
                  onClick={() => setMostrarSenha((anterior) => !anterior)}
                  className="absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400 transition-colors hover:text-primary"
                >
                  {mostrarSenha ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
              {errors.senha && (
                <p className="text-sm text-red-600">{errors.senha.message}</p>
              )}
            </div>

            {/* Botão */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`mt-8 w-full rounded-xl py-3.5 font-bold text-white shadow-lg transition-all duration-200 ${
                isSubmitting
                  ? 'cursor-wait bg-slate-400 shadow-none'
                  : 'bg-linear-to-r from-primary to-orange-600 shadow-primary/30 hover:scale-[1.02] hover:from-primary/90 hover:to-orange-700 hover:shadow-primary/40 active:scale-[0.98]'
              }`}
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Autenticando...
                </span>
              ) : (
                'Acessar Sistema'
              )}
            </button>

            {/* Erro */}
            {erro && (
              <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                <svg
                  className="mt-0.5 h-5 w-5 shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
                <p>{erro}</p>
              </div>
            )}

            <p className="rounded-xl bg-slate-50 px-4 py-3 text-center text-xs text-slate-500">
              Modo demonstração — e-mail{' '}
              <span className="font-medium">candidato@decola.com</span> · senha{' '}
              <span className="font-medium">123456</span>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}
