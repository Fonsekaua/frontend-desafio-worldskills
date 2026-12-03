
"use client";

import { useEffect, useRef, useState } from "react";
import InscricaoModal from "./InscricaoModal";
import { CursoType } from "@/types/CursoType";

type CardProps = {
  curso: CursoType;
};


export default function Card({ curso }: CardProps) {
  const [modalAberto, setModalAberto] = useState(false);
  const [inscricaoAberta, setInscricaoAberta] = useState(false);

  const inscricaoAbertaRef = useRef(false);
  const botaoFecharRef = useRef<HTMLButtonElement>(null);
  const botaoAbrirRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    inscricaoAbertaRef.current = inscricaoAberta;
  }, [inscricaoAberta]);

  useEffect(() => {
    if (!modalAberto) return;

    const botaoAbrir = botaoAbrirRef.current;
    botaoFecharRef.current?.focus();

    function fecharComEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (inscricaoAbertaRef.current) {
          setInscricaoAberta(false);
        } else {
          setModalAberto(false);
        }
      }
    }

    document.addEventListener("keydown", fecharComEscape);

    return () => {
      document.removeEventListener("keydown", fecharComEscape);
      botaoAbrir?.focus();
    };
  }, [modalAberto]);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200/80 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
      <div className="overflow-hidden">
        <img
          src={curso.imagem ?? "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWwdbhQHeXuH0207kYw2cw0Dxy8usWqmBySHbWSIYxXrdEgkwptXxapTo&s=10"} 
          alt={`Ilustração do curso ${curso.titulo}`}
          className="h-48 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
          {curso.titulo}
        </h2>

        <p className="mt-2 line-clamp-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
          {curso.descricao}
        </p>

        <div className="mt-3 flex flex-wrap gap-2 text-sm">
          <span className="rounded-full bg-blue-100 px-3 py-1 font-medium text-blue-700 dark:bg-blue-950 dark:text-blue-300">
             {curso.nivel}
          </span>

          <span className="rounded-full bg-zinc-100 px-3 py-1 font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
            {curso.carga_horaria} horas
          </span>
        </div>

        <button
          ref={botaoAbrirRef}
          type="button"
          onClick={() => setModalAberto(true)}
          className="mt-auto self-start pt-5 font-semibold text-blue-700 transition-colors duration-200 hover:text-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
        >
          Ver mais
        </button>
      </div>

      {modalAberto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={`curso-titulo-${curso.id}`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setModalAberto(false);
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4 motion-safe:animate-modal-backdrop-in"
        >
          <div className="relative my-auto w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl motion-safe:animate-modal-panel-in dark:bg-zinc-900">
            <img
              src={curso.imagem ?? "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWwdbhQHeXuH0207kYw2cw0Dxy8usWqmBySHbWSIYxXrdEgkwptXxapTo&s=10"}
              alt={`Ilustração do curso ${curso.titulo}`}
              className="h-56 w-full object-cover"
            />

            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <h2
                  id={`curso-titulo-${curso.id}`}
                  className="text-2xl font-bold text-zinc-900 dark:text-zinc-100"
                >
                  {curso.titulo}
                </h2>

                <button
                  ref={botaoFecharRef}
                  type="button"
                  aria-label="Fechar detalhes do curso"
                  onClick={() => {
                    setInscricaoAberta(false);
                    setModalAberto(false);
                  }}
                  className="rounded-md px-2 py-1 text-2xl leading-none text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 dark:hover:bg-zinc-800 dark:hover:text-white"
                >
                  &times;
                </button>
              </div>

              <p className="mt-3 leading-7 text-zinc-600 dark:text-zinc-300">
                {curso.descricao}
              </p>

              <dl className="mt-6 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="font-medium text-zinc-500 dark:text-zinc-400">
                    ID
                  </dt>
                  <dd className="mt-1 text-zinc-900 dark:text-zinc-100">
                    {curso.id}
                  </dd>
                </div>

                <div>
                  <dt className="font-medium text-zinc-500 dark:text-zinc-400">
                    Carga horária
                  </dt>
                  <dd className="mt-1 text-zinc-900 dark:text-zinc-100">
                    {curso.carga_horaria} horas
                  </dd>
                </div>

                <div>
                  <dt className="font-medium text-zinc-500 dark:text-zinc-400">
                    Nível
                  </dt>
                  <dd className="mt-1 text-zinc-900 dark:text-zinc-100">
                    {curso.nivel}
                  </dd>
                </div>

                <div>
                  <dt className="font-medium text-zinc-500 dark:text-zinc-400">
                    Categoria ID
                  </dt>
                  <dd className="mt-1 text-zinc-900 dark:text-zinc-100">
                    {curso.categoria_id}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => setInscricaoAberta(true)}
                className="mt-7 w-full rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-blue-800 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                Inscrever-se
              </button>
            </div>
          </div>

          {inscricaoAberta && (
            <InscricaoModal
              nomeCurso={curso.titulo}
              onClose={() => setInscricaoAberta(false)}
              onSuccess={() => {
                setInscricaoAberta(false);
                setModalAberto(false);
              }}
            />
          )}
        </div>
      )}
    </article>
  );
}
