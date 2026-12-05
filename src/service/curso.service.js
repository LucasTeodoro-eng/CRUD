import cursoRepository from '../repository/curso.repository.js';

async function createCursoService(novoCurso) {
    const curso = await cursoRepository.createCursoRepository(novoCurso);
    if (!curso) {
        throw new Error('Erro na criação do curso!');
    }
    return curso;
}

async function readAllCursoService() {
    const cursos = await cursoRepository.readAllCursoRepository();
    return cursos;
}

async function readCursoByIdService(id) {
    const curso = await cursoRepository.readCursoByIdRepository(id);

    if (!curso) {
        throw new Error("Curso não encontrado!");
    }

    return curso;
}

async function deleteCursoService(id) {
    const curso = await cursoRepository.readCursoByIdRepository(id);

    if (!curso) {
        throw new Error("Curso não encontrado!");
    }

    const mensagemRetorno = await cursoRepository.deleteCursoRepository(id);

    if (!mensagemRetorno) {
        throw new Error("Erro ao deletar curso!");
    }

    return mensagemRetorno;
}

async function updateCursoService(id, novoCurso) {
    const curso = await cursoRepository.readCursoByIdRepository(id);

    if (!curso) {
        throw new Error("Curso não encontrado!");
    }

    const cursoAtualizado = await cursoRepository.updateCursoRepository(id, novoCurso);

    if (!cursoAtualizado) {
        throw new Error("Erro ao atualizar o curso!");
    }

    return cursoAtualizado;
}

export default {
    createCursoService,
    readAllCursoService,
    readCursoByIdService,
    updateCursoService,
    deleteCursoService,
};