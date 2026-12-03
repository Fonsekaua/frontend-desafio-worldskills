export type Curso = {
  id: number;
  nome: string;
  descricao: string;
  cargaHoraria: number;
  modalidade: string;
  vagas: number;
  dataInicio: string;
  imagem: string;
};

export const cursosPadrao: Curso[] = [
  {
    id: 1,
    nome: "Desenvolvimento Web",
    descricao: "Aprenda a criar sites e aplicações para a web.",
    cargaHoraria: 80,
    modalidade: "Online",
    vagas: 30,
    dataInicio: "2026-11-10",
    imagem:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    nome: "Design Gráfico",
    descricao: "Conheça os fundamentos de design e comunicação visual.",
    cargaHoraria: 60,
    modalidade: "Presencial",
    vagas: 20,
    dataInicio: "2026-11-17",
    imagem:
      "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    nome: "Programação com Python",
    descricao:
      "Aprenda lógica de programação e desenvolva seus primeiros projetos.",
    cargaHoraria: 70,
    modalidade: "Online",
    vagas: 25,
    dataInicio: "2026-11-24",
    imagem:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    nome: "Análise de Dados",
    descricao: "Transforme dados em informações úteis para tomar decisões.",
    cargaHoraria: 90,
    modalidade: "Híbrido",
    vagas: 18,
    dataInicio: "2026-12-01",
    imagem:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    nome: "Marketing Digital",
    descricao:
      "Aprenda estratégias para divulgar marcas e produtos online.",
    cargaHoraria: 50,
    modalidade: "Online",
    vagas: 35,
    dataInicio: "2026-12-08",
    imagem:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
  },
];
