import { Injectable } from "@angular/core";
import { Project } from "../types/Project";
import { api } from "./config/api";

@Injectable({
    providedIn: 'root'
})

export class ProjectService {

    protected projects: Project[] = [];

    constructor() { }

    async getAllProjects(): Promise<any> {
        const response = await api.get('/remote/projects/search');
        return response
    }
}

