// Arquivo único com TODOS os dados falsos da aplicação,
// usados enquanto o backend não existe.
// Quando a API estiver pronta, este arquivo pode ser apagado.

export const vagasMock = [
  {
    id: 1,
    titulo: 'Desenvolvedor Front-end Júnior',
    imagem: '/recrutador.svg',
    status: 'Aberto',
    empresa: 'Decola Tech',
    local: 'São Paulo, SP',
    modalidade: 'Híbrido',
    salario: 'R$ 4.500,00',
    publicadoEm: 'há 2 dias',
    descricao:
      'Atuar no desenvolvimento de telas e componentes do nosso produto, utilizando React e Tailwind CSS, com apoio de um time experiente.',
    requisitos: [
      'Conhecimento em HTML, CSS e JavaScript',
      'Noções de React (estado, componentes e props)',
      'Vontade de aprender e trabalhar em equipe',
    ],
  },
  {
    id: 2,
    titulo: 'Analista de Marketing Digital',
    imagem: '/supervisor.svg',
    status: 'Aberto',
    empresa: 'Agencia Azul',
    local: 'Remoto',
    modalidade: 'Remoto',
    salario: 'R$ 3.800,00',
    publicadoEm: 'há 1 dia',
    descricao:
      'Planejar e executar campanhas de mídia paga e orgânica para clientes de diferentes segmentos.',
    requisitos: [
      'Experiência com Google Ads e Meta Ads',
      'Noções de SEO',
      'Organização e comunicação clara',
    ],
  },
  {
    id: 3,
    titulo: 'Assistente de RH',
    imagem: '/tec_seguranca.svg',
    status: 'Encerrado',
    empresa: 'Grupo Horizonte',
    local: 'Belo Horizonte, MG',
    modalidade: 'Presencial',
    salario: 'R$ 3.200,00',
    publicadoEm: 'há 4 dias',
    descricao:
      'Apoiar o time de RH em processos de recrutamento, seleção e integração de novos colaboradores.',
    requisitos: [
      'Formação em andamento em Psicologia, Administração ou áreas afins',
      'Boa comunicação interpessoal',
      'Conhecimento em Excel intermediário',
    ],
  },
  {
    id: 4,
    titulo: 'Designer UX/UI',
    imagem: '/decolar.jpg',
    status: 'Aberto',
    empresa: 'Estúdio Pixel',
    local: 'Curitiba, PR',
    modalidade: 'Híbrido',
    salario: 'R$ 5.200,00',
    publicadoEm: 'há 3 dias',
    descricao:
      'Criar interfaces para aplicativos web e mobile, do wireframe ao design final, colaborando com o time de produto.',
    requisitos: [
      'Portfólio com projetos de UX/UI',
      'Domínio de Figma',
      'Conhecimento em design systems',
    ],
  },
  {
    id: 5,
    titulo: 'Suporte Técnico Nível 1',
    imagem: '/recrutador.svg',
    status: 'Aberto',
    empresa: 'InfoService',
    local: 'Remoto',
    modalidade: 'Remoto',
    salario: 'R$ 2.800,00',
    publicadoEm: 'há 5 dias',
    descricao:
      'Atender chamados de clientes, resolver problemas comuns de software e hardware e registrar ocorrências no sistema.',
    requisitos: [
      'Conhecimento básico de sistemas operacionais',
      'Boa comunicação por chat e telefone',
      'Disponibilidade para turnos',
    ],
  },
  {
    id: 6,
    titulo: 'Estágio em Desenvolvimento',
    imagem: '/decolar.jpg',
    status: 'Aberto',
    empresa: 'Decola Tech',
    local: 'São Paulo, SP',
    modalidade: 'Híbrido',
    salario: 'Bolsa R$ 1.800,00',
    publicadoEm: 'há 6 dias',
    descricao:
      'Programa de estágio com mentoria, trilha de aprendizado e participação em projetos reais do time de engenharia.',
    requisitos: [
      'Estar cursando Ciência da Computação, Sistemas ou áreas afins',
      'Conhecimento de lógica de programação',
      'Interesse em React e JavaScript',
    ],
  },
  {
    id: 7,
    titulo: 'Vendedor Interno (Inside Sales)',
    imagem: '/supervisor.svg',
    status: 'Encerrado',
    empresa: 'Comercial Norte',
    local: 'Recife, PE',
    modalidade: 'Presencial',
    salario: 'R$ 2.500,00 + comissão',
    publicadoEm: 'há 2 dias',
    descricao:
      'Realizar vendas consultivas por telefone e WhatsApp, mantendo o cadastro de clientes atualizado no CRM.',
    requisitos: [
      'Experiência prévia em vendas',
      'Facilidade de comunicação',
      'Meta de crescimento e aprendizado',
    ],
  },
  {
    id: 8,
    titulo: 'Analista de Dados Júnior',
    imagem: '/tec_seguranca.svg',
    status: 'Aberto',
    empresa: 'DataFlow',
    local: 'Remoto',
    modalidade: 'Remoto',
    salario: 'R$ 4.900,00',
    publicadoEm: 'há 1 dia',
    descricao:
      'Criar consultas SQL, dashboards e análises para apoiar decisões das áreas de negócio.',
    requisitos: [
      'Conhecimento em SQL',
      'Noções de Python ou ferramentas de BI',
      'Pensamento analítico',
    ],
  },
]

// Credenciais de teste do login (mostradas na tela de login).
export const usuarioMock = {
  id: 1,
  nome: 'Ana Candidata',
  email: 'candidato@decola.com',
  senha: '123456',
}
