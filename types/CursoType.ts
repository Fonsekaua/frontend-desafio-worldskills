enum NIVEL {
    INICIANTE,
    INTERMEDIARIO,
    AVANCADO
}

export type CursoType = {
    id:number
    imagem: string | null
    titulo: string,
    descricao: string,
    carga_horaria: number,
    categoria_id: number
    nivel: NIVEL
}