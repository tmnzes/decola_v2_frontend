import { usuarioMock } from '../../../mocks/mockData'

// QUANDO O BACKEND EXISTIR:
// troque o retorno por uma chamada real, por exemplo:
//   const resposta = await fetch(`${import.meta.env.VITE_API_URL}/login`, {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({ email, senha }),
//   })
//   return resposta.json()
// As telas não precisarão mudar.

export async function login(email, senha) {
  const credenciaisValidas =
    email === usuarioMock.email && senha === usuarioMock.senha

  if (!credenciaisValidas) {
    throw new Error('E-mail ou senha inválidos.')
  }

  return {
    id: usuarioMock.id,
    nome: usuarioMock.nome,
    email,
  }
}
