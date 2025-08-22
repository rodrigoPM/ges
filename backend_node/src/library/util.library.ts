import {Request} from 'express';

export default class UtilLibrary {
    /**
     * Obtener el parametro
     * @param req
     * @param param
     */
    public static getParam(req: Request, param: string = '') {
        let result = null;
        if(param && req) {
            if(req.body && req.body[param]) {
                result = req.body[param];
            } else if(req.query && req.query[param]) {
                result = req.query[param];
            }
        }
        return result;
    }
}