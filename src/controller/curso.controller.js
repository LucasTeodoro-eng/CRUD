import cursoService from '../service/curso.service.js';

async function createCursoController(request, response) {
    const novoCurso = request.body;
    try {
        const curso = await cursoService.createCursoService(novoCurso);
        response.status(201).send({ curso });
    } catch (error) {
        response.status(400).send(error.message);
    }
}

async function readAllCursoController(request, response) {
    try {
        const cursos = await cursoService.readAllCursoService();
        response.status(200).send({ cursos });
    } catch (error) {
        response.status(404).send(error.message);
    }
}

async function readCursoByIdController(request, response) {
    const { id } = request.params;

    try {
        const curso = await cursoService.readCursoByIdService(id);
        response.status(200).send({ curso });
    } catch (error) {
        response.status(404).send(error.message);
    }
}

async function deleteCursoController(request, response) {
    const { id } = request.params;

    try {
        const retorno = await cursoService.deleteCursoService(id);
        response.status(200).send({ retorno });
    } catch (error) {
        response.status(400).send(error.message);
    }
}

async function updateCursoController(request, response) {
    const { id } = request.params;
    const novoCurso = request.body;

    try {
        const curso = await cursoService.updateCursoService(id, novoCurso);
        response.status(200).send({ curso });
    } catch (error) {
        response.status(400).send(error.message);
    }
}

export default {
    createCursoController,
    readAllCursoController,
    readCursoByIdController,
    updateCursoController,
    deleteCursoController,
};