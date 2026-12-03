"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Cabecalho from "../../components/Cabecalho";
import CampoFormulario from "../../components/CampoFormulario";
import { cursosPadrao, type Curso } from "../../data/cursos";

type CursoFormulario = Omit<Curso, "id" | "cargaHoraria" | "vagas"> & {
  cargaHoraria: string;
  vagas: string;
};

type ErrosFormulario = Partial<Record<keyof CursoFormulario, string>>;

const cursoVazio: CursoFormulario = {
  nome: "",
  descricao: "",
  cargaHoraria: "",
  modalidade: "",
  vagas: "",
  dataInicio: "",
  imagem: "",
};

function validarCurso(curso: CursoFormulario): ErrosFormulario {
  const erros: ErrosFormulario = {};

  if (!curso.nome.trim()) erros.nome = "Informe o nome do curso.";
  if (!curso.descricao.trim()) erros.descricao = "Informe a descrição.";
  if (!curso.modalidade.trim()) erros.modalidade = "Informe a modalidade.";
  if (!curso.imagem.trim()) {
    erros.imagem = "Informe o endereço da imagem.";
  } else {
    try {
      const imagemUrl = new URL(curso.imagem);
      if (imagemUrl.protocol !== "http:" && imagemUrl.protocol !== "https:") {
        erros.imagem = "Informe um endereço de imagem válido.";
      }
    } catch {
      erros.imagem = "Informe um endereço de imagem válido.";
    }
  }

  const cargaHoraria = Number(curso.cargaHoraria);
  if (!curso.cargaHoraria.trim()) {
    erros.cargaHoraria = "Informe a carga horária.";
  } else if (!Number.isInteger(cargaHoraria) || cargaHoraria <= 0) {
    erros.cargaHoraria = "Informe um número inteiro maior que zero.";
  }

  const vagas = Number(curso.vagas);
  if (!curso.vagas.trim()) {
    erros.vagas = "Informe a quantidade de vagas.";
  } else if (!Number.isInteger(vagas) || vagas <= 0) {
    erros.vagas = "Informe um número inteiro maior que zero.";
  }

  if (!curso.dataInicio) {
    erros.dataInicio = "Informe a data de início.";
  } else {
    const data = new Date(`${curso.dataInicio}T00:00:00Z`);
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(curso.dataInicio) ||
      Number.isNaN(data.getTime()) ||
      data.toISOString().slice(0, 10) !== curso.dataInicio
    ) {
      erros.dataInicio = "Informe uma data válida.";
    }
  }

  return erros;
}

export default function CursosPage() {
  const [cursos, setCursos] = useState<Curso[]>(() => [...cursosPadrao]);
  const [modalAberto, setModalAberto] = useState(false);
  const [curso, setCurso] = useState<CursoFormulario>(cursoVazio);
  const [erros, setErros] = useState<ErrosFormulario>({});
  const [cursoEditandoId, setCursoEditandoId] = useState<number | null>(null);
  const botaoFecharRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!modalAberto) return;

    botaoFecharRef.current?.focus();
    function fecharComEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setModalAberto(false);
        setErros({});
        setCursoEditandoId(null);
      }
    }

    document.addEventListener("keydown", fecharComEscape);
    return () => document.removeEventListener("keydown", fecharComEscape);
  }, [modalAberto]);

  function abrirCriacao() {
    setCurso({ ...cursoVazio });
    setErros({});
    setCursoEditandoId(null);
    setModalAberto(true);
  }

  function abrirEdicao(cursoExistente: Curso) {
    setCurso({
      nome: cursoExistente.nome,
      descricao: cursoExistente.descricao,
      cargaHoraria: String(cursoExistente.cargaHoraria),
      modalidade: cursoExistente.modalidade,
      vagas: String(cursoExistente.vagas),
      dataInicio: cursoExistente.dataInicio,
      imagem: cursoExistente.imagem,
    });
    setErros({});
    setCursoEditandoId(cursoExistente.id);
    setModalAberto(true);
  }

  function fecharModal() {
    setModalAberto(false);
    setErros({});
    setCursoEditandoId(null);
  }

  function atualizarCampo(campo: keyof CursoFormulario, valor: string) {
    setCurso((cursoAtual) => ({ ...cursoAtual, [campo]: valor }));
    setErros((errosAtuais) => ({ ...errosAtuais, [campo]: undefined }));
  }

  function salvarCurso(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const errosEncontrados = validarCurso(curso);
    setErros(errosEncontrados);
    if (Object.keys(errosEncontrados).length > 0) return;

    const cursoSalvo = {
      nome: curso.nome.trim(),
      descricao: curso.descricao.trim(),
      cargaHoraria: Number(curso.cargaHoraria),
      modalidade: curso.modalidade.trim(),
      vagas: Number(curso.vagas),
      dataInicio: curso.dataInicio,
      imagem: curso.imagem.trim(),
    };

    if (cursoEditandoId !== null) {
      setCursos((cursosAtuais) =>
        cursosAtuais.map((cursoAtual) =>
          cursoAtual.id === cursoEditandoId
            ? { ...cursoSalvo, id: cursoEditandoId }
            : cursoAtual,
        ),
      );
    } else {
      setCursos((cursosAtuais) => [
        ...cursosAtuais,
        {
          ...cursoSalvo,
          id: Math.max(0, ...cursosAtuais.map((cursoAtual) => cursoAtual.id)) + 1,
        },
      ]);
    }

    fecharModal();
  }

  function removerCurso(id: number) {
    setCursos((cursosAtuais) =>
      cursosAtuais.filter((cursoAtual) => cursoAtual.id !== id),
    );
  }

  return (
    <div className="flex min-h-full flex-1 flex-col bg-zinc-50 font-sans dark:bg-black">
      <Cabecalho paginaAtual="cursos" />
      <main className="flex-1 px-6 py-10">
        <div className="mx-auto w-full max-w-6xl">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
              Meus cursos
            </h1>
            <button
              type="button"
              onClick={abrirCriacao}
              className="rounded-lg bg-blue-700 px-5 py-2.5 font-semibold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-blue-800 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              Criar curso
            </button>
          </div>

          {cursos.length === 0 ? (
            <p className="rounded-lg border border-dashed border-zinc-300 p-8 text-center text-zinc-600 dark:border-zinc-700 dark:text-zinc-300">
              Você ainda não tem cursos. Crie um curso para começar.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {cursos.map((cursoAtual, index) => (
                <article
                  key={cursoAtual.id}
                  style={{ animationDelay: `${index * 60}ms` }}
                  className="group overflow-hidden rounded-2xl border border-zinc-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl motion-safe:animate-course-card-in dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-blue-900"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={cursoAtual.imagem}
                      alt={`Ilustração do curso ${cursoAtual.nome}`}
                      className="h-48 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/35 to-transparent" />
                  </div>
                  <div className="p-5">
                    <h2 className="truncate text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                      {cursoAtual.nome}
                    </h2>
                    <div className="mt-5 flex gap-3">
                      <button
                        type="button"
                        onClick={() => abrirEdicao(cursoAtual)}
                        aria-label={`Editar ${cursoAtual.nome}`}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-700 px-3 py-2.5 text-sm font-semibold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-blue-800 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                      >
                        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                          <path d="M11.5 4.5 15.5 8.5M3.5 16.5l3.6-.8L16.2 6.6a1.8 1.8 0 0 0-2.5-2.5L4.6 13.2l-1.1 3.3Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        Editar
                      </button>
                      <button
                        type="button"
                        onClick={() => removerCurso(cursoAtual.id)}
                        aria-label={`Remover ${cursoAtual.nome}`}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm font-semibold text-red-700 transition duration-200 hover:-translate-y-0.5 hover:border-red-300 hover:bg-red-100 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 dark:border-red-950 dark:bg-red-950/40 dark:text-red-300 dark:hover:bg-red-950/70"
                      >
                        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                          <path d="M4.5 6h11M8 6V4.5h4V6m-6.5 0 .7 10h7.6l.7-10M8.5 9v4m3-4v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        Remover
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>

      {modalAberto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="formulario-curso-titulo"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) fecharModal();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4 motion-safe:animate-modal-backdrop-in"
        >
          <section className="my-auto w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl motion-safe:animate-modal-panel-in dark:bg-zinc-900">
            <div className="mb-5 flex items-center justify-between gap-4">
              <h2
                id="formulario-curso-titulo"
                className="text-2xl font-bold text-zinc-900 dark:text-zinc-100"
              >
                {cursoEditandoId === null ? "Criar curso" : "Editar curso"}
              </h2>
              <button
                ref={botaoFecharRef}
                type="button"
                aria-label="Fechar formulário"
                onClick={fecharModal}
                className="rounded-md px-2 py-1 text-2xl leading-none text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 dark:hover:bg-zinc-800 dark:hover:text-white"
              >
                &times;
              </button>
            </div>

            <form onSubmit={salvarCurso} noValidate>
              <div className="grid max-h-[65vh] grid-cols-1 gap-4 overflow-y-auto px-1 sm:grid-cols-2">
                <CampoFormulario
                  id="nome"
                  label="Nome do curso"
                  value={curso.nome}
                  onChange={(valor) => atualizarCampo("nome", valor)}
                  error={erros.nome}
                />
                <CampoFormulario
                  id="descricao"
                  label="Descrição"
                  value={curso.descricao}
                  onChange={(valor) => atualizarCampo("descricao", valor)}
                  error={erros.descricao}
                  multiline
                />
                <CampoFormulario
                  id="cargaHoraria"
                  label="Carga horária (horas)"
                  type="number"
                  min={1}
                  value={curso.cargaHoraria}
                  onChange={(valor) => atualizarCampo("cargaHoraria", valor)}
                  error={erros.cargaHoraria}
                />
                <CampoFormulario
                  id="modalidade"
                  label="Modalidade"
                  value={curso.modalidade}
                  onChange={(valor) => atualizarCampo("modalidade", valor)}
                  error={erros.modalidade}
                  options={[
                    { value: "Online", label: "Online" },
                    { value: "Presencial", label: "Presencial" },
                    { value: "Híbrido", label: "Híbrido" },
                  ]}
                />
                <CampoFormulario
                  id="vagas"
                  label="Vagas"
                  type="number"
                  min={1}
                  value={curso.vagas}
                  onChange={(valor) => atualizarCampo("vagas", valor)}
                  error={erros.vagas}
                />
                <CampoFormulario
                  id="dataInicio"
                  label="Data de início"
                  type="date"
                  value={curso.dataInicio}
                  onChange={(valor) => atualizarCampo("dataInicio", valor)}
                  error={erros.dataInicio}
                />
                <div className="sm:col-span-2">
                  <CampoFormulario
                    id="imagem"
                    label="URL da imagem"
                    type="url"
                    value={curso.imagem}
                    onChange={(valor) => atualizarCampo("imagem", valor)}
                    error={erros.imagem}
                    placeholder="https://exemplo.com/imagem.jpg"
                  />
                </div>
              </div>
              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={fecharModal}
                  className="rounded-lg border border-zinc-300 px-4 py-2 font-medium text-zinc-700 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  {cursoEditandoId === null ? "Criar curso" : "Salvar alterações"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
