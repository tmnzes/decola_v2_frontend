import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { Eye, EyeOff, User, Lock, LoaderCircle  } from 'lucide-react'
import { useAuthStore } from '../../../store/useAuthStore'

export default function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const entrar = useAuthStore((state) => state.entrar)

  const [mostrarSenha, setMostrarSenha] = useState(false)
  const [erro, setErro] = useState('')
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm()

  const espelhoAtivo = watch('regional') === 'MIS'

  const regionalOptions = [
    { valor: 'FSA', nome: 'FSA' },
    { valor: 'MIS', nome: 'Área DEV' },
  ]

  async function onSubmit(dados) {
    setErro('')

    try {
      await entrar(dados.usuario, dados.senha)
      navigate(location.state?.de ?? '/')
    } catch (e) {
      setErro(e.message)
    }
  }

  const classeCampo =
    'w-full py-2.5 pl-9 pr-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-500/10 focus:border-slate-500 focus:bg-white transition-all outline-none text-sm text-slate-700 placeholder:text-slate-400'

  return (
    <div className="relative h-screen overflow-hidden">
      <img
        src="/banner_login.png"
        alt="Banner Decola"
        className="absolute inset-0 h-full w-full object-fill"
      />

      <img
        src="/LogoDecolaAzul.png"
        alt="Logo Decola"
        className="absolute top-6 left-6 h-12 w-auto"
      />

      <div className="relative z-10 flex h-screen items-center justify-end p-6 sm:p-12">
        <div className="flex w-full flex-col justify-center px-6 sm:px-12 lg:w-1/2 lg:px-16">
          <div
            className={`mx-auto w-full max-w-sm transition-all duration-700 ease-out ${
              isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200/60 p-8">
              <div className="flex items-center gap-3 mb-8">
                <div className="flex flex-col w-full items-center gap-1">
                <img
                src="/LogoDecolaAzul.png"
                alt="Logo Decola"
                className="h-12 w-auto"
              />
                  <span className="text-xs text-slate-400">
                    Faça login para continuar
                  </span>
                </div>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {/* CAMPO REGIONAL */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Regional
                  </label>
                  <select
                    {...register('regional', { required: 'Selecione uma regional' })}
                    className="w-full py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-500/10 focus:border-slate-500 focus:bg-white transition-all outline-none text-sm text-slate-700"
                  >
                    <option value="">Selecione uma regional</option>
                    {regionalOptions.map((regional) => (
                      <option key={regional.valor} value={regional.valor}>
                        {regional.nome}
                      </option>
                    ))}
                  </select>
                  {errors.regional && (
                    <p className="text-red-500 text-xs mt-1">{errors.regional.message}</p>
                  )}
                </div>

                {/* CAMPO USUÁRIO */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Usuário
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Digite seu usuário"
                      {...register('usuario', { required: 'Usuário obrigatório' })}
                      className={classeCampo}
                    />
                  </div>
                  {errors.usuario && (
                    <p className="text-red-500 text-xs mt-1">{errors.usuario.message}</p>
                  )}
                </div>

                {/* CAMPO SENHA */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Senha
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type={mostrarSenha ? 'text' : 'password'}
                      placeholder="Digite sua senha"
                      {...register('senha', { required: 'Senha obrigatória' })}
                      className={`${classeCampo} pr-9`}
                    />
                    <button
                      type="button"
                      onClick={() => setMostrarSenha((anterior) => !anterior)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                    >
                      {mostrarSenha ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  {errors.senha && (
                    <p className="text-red-500 text-xs mt-1">{errors.senha.message}</p>
                  )}
                </div>

                
                {espelhoAtivo && (
                  <div className="pt-1 space-y-1.5">
                    <label className="text-xs font-semibold text-slate-500 tracking-wider">
                      Informe o login de espelho
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Informe o login de espelho"
                        {...register('espelho')}
                        className={classeCampo}
                      />
                    </div>
                  </div>
                )}

                {/* BOTÃO ACESSAR */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-2.5 rounded-lg font-medium text-white transition-all duration-200 mt-6 text-sm ${
                    isSubmitting
                      ? 'bg-slate-300 cursor-wait'
                      : 'bg-accent hover:bg-accent-hover/80 active:scale-[0.98] shadow-sm hover:shadow-md hover:shadow-orange-600/10'
                  }`}
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center ">
                      <LoaderCircle
                      className="animate-spin h-4"
                      />
                      Autenticando...
                    </span>
                  ) : (
                    'Acessar'
                  )}
                </button>

                {erro && (
                  <div className="p-3 text-xs text-red-600 bg-red-50 rounded-lg border border-red-100 flex items-start gap-2">
                    <p>{erro}</p>
                  </div>
                )}
              </form>
            </div>

            <p className="text-center text-xs text-slate-400 mt-6 tracking-wide">
              © DevMis. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
