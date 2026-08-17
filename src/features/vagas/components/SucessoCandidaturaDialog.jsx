import { CheckCircle2 } from 'lucide-react'

export default function SucessoCandidaturaDialog({ aberto, tituloVaga, aoFechar }) {
  if (!aberto) {
    return null
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={aoFechar}
    >
      <div
        role="dialog"
        aria-modal="true"
        className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-2xl"
        onClick={(evento) => evento.stopPropagation()}
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
          <CheckCircle2 className="h-9 w-9 text-primary" strokeWidth={2} />
        </div>

        <h3 className="mt-5 text-xl font-bold text-slate-900">Parabéns!</h3>
        <p className="mt-2 text-sm text-slate-600">
          Você se candidatou à vaga{' '}
          <span className="font-semibold text-slate-900">{tituloVaga}</span>.
          Boa sorte!
        </p>

        <button
          type="button"
          onClick={aoFechar}
          className="mt-7 w-full rounded-xl bg-primary py-3 font-bold text-white shadow-lg shadow-primary/30 transition-all duration-200 hover:bg-primary/90"
        >
          Entendido
        </button>
      </div>
    </div>
  )
}
