import {Request, Response, NextFunction} from 'express';
import * as jwt from 'jsonwebtoken';
import {Api} from '../interfaces/api.interface';
import * as env from 'dotenv';
env.config();

export default class JwtAuth {
    private token: string = process.env.JWT_TOKEN;

    /**
     *
     * @param data
     * @param expiration
     */
    getAccessToken(data: any, expiration:number = 60*60): string { // un token con 1 hora de duración
        return jwt.sign({data: data, exp: Math.floor(Date.now() / 1000) + (expiration)},this.token);
    }

    /**
     * Verifica que el token sea valido
     *
     * @param {Request} req
     * @param {Response} res
     * @param {NextFunction} next
     * @return {any}
     */
    authenticationToken(req:Request, res:Response, next: NextFunction): any {
        const token = req.headers['jwt-token'];
        const response = new Api();
        response.message = 'No tienes permiso para acceder, o tu sesión ha expirado';
        if (!token) {
            res.status(401)
            return res.json(response)
        }
        jwt.verify(token as string, process.env.JWT_TOKEN!,
            (err: any, decoded: any) => {
                if (err) {
                    res.status(403);
                    return res.json(response);
                }
                req.body.jwt = decoded; // obj jwt
                next();
            });
    }
}
