import { vagasMock } from '../../../mocks/mockData'

// Simula o tempo de resposta de uma API.
function simularLatencia(resposta) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(resposta), 400)
  })
}

// QUANDO O BACKEND EXISTIR:
// troque os retornos abaixo por chamadas reais, por exemplo:
//   const resposta = await fetch(`${import.meta.env.VITE_API_URL}/vagas`)
//   return resposta.json()
// As telas não precisarão mudar.

export async function listarVagas() {
  return simularLatencia([...vagasMock])
}

export async function buscarVagaPorId(idVaga) {
  const vaga = vagasMock.find((vaga) => vaga.id === Number(idVaga))

  if (!vaga) {
    throw new Error('Vaga não encontrada')
  }

  return simularLatencia(vaga)
}
