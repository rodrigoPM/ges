export class TareaModel {
    title: string;
    description: string;
    status: string; //pendiente o completado

    constructor(title?: string, description?: string, status?: string) {
        this.title = title;
        this.description = description;
        this.status = status;
    }
}