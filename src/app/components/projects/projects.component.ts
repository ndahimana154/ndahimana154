import { Component, inject } from "@angular/core";
import { ProjectService } from "../../services/project.service";
import { Project } from '../../types/Project';
import { NgForOf } from "@angular/common";

@Component({
    selector: 'app-projects',
    standalone: true,
    templateUrl: './projects.component.html',
    imports: [NgForOf],
})

export default class ProjectsComponent {
    projectService = inject(ProjectService);

    projectsList: Project[] = [];

    constructor() {
        this.projectService.getAllProjects().then((response) =>
            this.projectsList = response.data.projects
        );
    }
}