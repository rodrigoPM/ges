import express, {NextFunction, Request, Response} from 'express';
import routes from "./routes/routes";
import {Api} from "./interfaces/api.interface";
const app = express();
const port = 5000;

const error = (error: any, req: Request, res: Response, next: NextFunction) => {
    const api = new Api();
    api.message = error.message;
    api.status = 'ERROR';
    res.status(500);
    return res.json(api);
}

app.use(express.json());
app.use('/', routes);
app.use(error);
app.listen(port, () => {
    return console.log(`Express is listening at http://localhost:${port}`);
});

