import { Router } from 'express';
import cursoController from '../controller/curso.controller.js';

const cursoRouter = Router();

cursoRouter.post('/cursos', cursoController.createCursoController);
cursoRouter.get('/cursos', cursoController.readAllCursoController);
cursoRouter.get('/cursos/:id', cursoController.readCursoByIdController);
cursoRouter.delete('/cursos/:id', cursoController.deleteCursoController);
cursoRouter.put('/cursos/:id', cursoController.updateCursoController);

export default cursoRouter;