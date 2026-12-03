
import api from "./api";

export const verTodos = async () => {
    const res = await api.get('/cursos');

    return res.data;
}

