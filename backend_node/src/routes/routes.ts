import JwtAuth from "../auth/jwt";
import {Router, Request, Response} from 'express';
import testController from "../controller/test.controller";
import sessionController from "../controller/session.controller";

const jwt = new JwtAuth();

const router = Router();

router.get('/validarDatos', testController.validarDatos);

router.post('/createTarea', testController.createTarea);

router.get('/listTareas', testController.listTareas);

router.post('/login', sessionController.login);

router.get('/privado', jwt.authenticationToken, sessionController.rutaPrivada);

// RUTA NO ENCONTRADA
router.all('/{*any}', (req: Request, res: Response) => {
    res.status(404).json({
        'data': null,
        'message': 'ruta no encontrada',
        'status': 'NOT_FOUND',
    });
});

export default router;