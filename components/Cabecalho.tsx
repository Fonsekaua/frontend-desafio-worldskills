import Link from "next/link";

type CabecalhoProps = {
  paginaAtual: "inicio" | "cursos";
};

export default function Cabecalho({ paginaAtual }: CabecalhoProps) {
  const destino = paginaAtual === "inicio" ? "/cursos" : "/";
  const textoBotao =
    paginaAtual === "inicio" ? "Ver meus cursos" : "Ver todos os cursos";

  return (
    <header className="w-full border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Link
          href="/"
          className="text-xl font-bold text-zinc-900 dark:text-zinc-100"
        >
          WorldSkills Cursos
        </Link>
        <Link
          href={destino}
          className="rounded-lg bg-blue-700 px-4 py-2 text-center text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          {textoBotao}
        </Link>
      </div>
    </header>
  );
}
