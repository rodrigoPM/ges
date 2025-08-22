import JwtAuth from "../auth/jwt";
import {Api} from "../interfaces/api.interface";
import UtilLibrary from "../library/util.library";
import {NextFunction, Request, Response} from 'express';
import * as env from 'dotenv';
env.config();

class SessionController {
    private jwt: JwtAuth;

    constructor() {
        this.jwt = new JwtAuth();
        this.login = this.login.bind(this);
        this.rutaPrivada = this.rutaPrivada.bind(this);
    }

    async login(req: Request, res: Response, next: NextFunction) {
        const api = new Api();
        try {
            const usuario = UtilLibrary.getParam(req, "usuario");
            const password = UtilLibrary.getParam(req, "password");
            if(usuario === process.env.USUARIO_TEST && password === process.env.USUARIO_PASSWORD ) {
                const expiracion = 60 * 60; // 1 hora
                api.data = {
                    token: this.jwt.getAccessToken({usuario: usuario}, expiracion),
                    expiracion: Math.floor(Date.now() / 1000) + (expiracion)
                };
                api.message = 'Inicio de session exitoso';
            } else {
                api.message = 'Usuario o contraseña incorrectos'
            }
            return res.json(api);
        }catch (error) {
            next(error)
        }
    }
    async rutaPrivada(req: Request, res: Response, next: NextFunction) {
        const api = new Api();
        try {
            api.message = 'esta es una ruta privada';
            return res.json(api);
        } catch (error) {
            next(error)
        }
    }
}
export default new SessionController();