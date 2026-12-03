
"use client";

import { useEffect, useState } from "react";
import Cabecalho from "../components/Cabecalho";
import { CursoType } from "@/types/CursoType";
import { verTodos } from "@/services/cursoService";
import Card from "@/components/Card";

export default function Home() {
    const [lista, setLista] = useState<CursoType[]>([]);
    const [carregando, setCarregando] = useState(true);

    useEffect(() => {
        async function carregarCursos() {
            try {
                const response = await verTodos();
                setLista(response.cursos);
            } catch (error) {
                console.error("Erro ao buscar cursos:", error);
            } finally {
                setCarregando(false);
            }
        }

        carregarCursos();
    }, []);

    return (
        <div className="flex flex-1 flex-col bg-zinc-50 font-sans dark:bg-black">
            <Cabecalho paginaAtual="inicio" />

            <main className="flex-1 px-6 py-10">
                <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                    {carregando ? (
                        <p>Carregando cursos...</p>
                    ) : lista.length > 0 ? (
                        lista.map((curso) => (
                          <Card key={curso.id} curso={curso} />
                        ))
                    ) : (
                        <p>Nenhum curso encontrado.</p>
                    )}

                </div>
            </main>
        </div>
    );
}
