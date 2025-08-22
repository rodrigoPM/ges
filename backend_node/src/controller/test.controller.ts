import {Api} from "../interfaces/api.interface";
import {NextFunction, Request, Response} from 'express';
import UtilLibrary from "../library/util.library";
import {TareaModel} from "../model/tarea.model";
import mongo from "../db/mongo.db";


class TestController {

    constructor() {
        this.validarDatos = this.validarDatos.bind(this);
        this.createTarea = this.createTarea.bind(this);
        this.listTareas = this.listTareas.bind(this);
    }
    async validarDatos(req: Request, res: Response, next: NextFunction) {
        const api = new Api();
        try {
            let resultado = true;
            const name = UtilLibrary.getParam(req, 'name');
            const email = UtilLibrary.getParam(req, 'email');
            const age = UtilLibrary.getParam(req, 'age');
            const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if(resultado && !name) {
                api.message = 'El parámetro nombre esta vacio';
                resultado = false;
            }
            if(resultado && (!email  || !regexEmail.test(email))) {
                api.message = 'El parámetro email es inválido';
                resultado = false;
            }
            if(resultado && (isNaN(Number(age)) || Number(age) < 18)) {
                api.message = 'El parámetro age es inválido, debe ser un número mayor o igual a 18';
                resultado = false;
            }
            if(resultado) {
                api.data = true
                api.message = 'La petición es valida, los parámetros superaron todas las validaciones';
            }
            return res.json(api)
        } catch (error) {
            next(error);
        }
    }

    async createTarea(req: Request, res: Response, next: NextFunction) {
        const api = new Api();
        try {
            const title = UtilLibrary.getParam(req, 'title');
            const description = UtilLibrary.getParam(req, 'description');
            const status = UtilLibrary.getParam(req, 'status');
            if(title && description && status) {
                const tarea = new TareaModel(title, description, status);
                const db = await mongo();
                const tareaCollection = db.collection('tarea');
                const save = await tareaCollection.insertOne(tarea);
                if(save.acknowledged) {
                    api.data = true;
                    api.message = "Tarea insertada";
                } else {
                    api.message = "No se pudo insertar la tarea";
                }
            } else {
                api.message = 'Faltan parámetros';
            }
            return res.json(api);
        } catch (error) {
            next(error);
        }
    }

    async listTareas(req: Request, res: Response, next: NextFunction) {
        const api = new Api();
        try {
            const db = await mongo();
            const tareaCollection = db.collection('tarea');
            api.data = await tareaCollection.find().toArray();
            api.message = 'Listado de tareas';
            return res.json(api);
        }catch (error) {
            next(error)
        }
    }

}

export default new TestController();