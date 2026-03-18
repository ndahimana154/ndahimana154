import { Component, inject, OnInit } from "@angular/core";
import { ProjectService } from "../../services/project.service";
import { Project } from '../../types/Project';
import { CommonModule } from "@angular/common";
import { ProjectCardComponent } from "../../components/project-card/project-card.component";
import { HeaderComponent } from "../../components/header/header.component";

@Component({
    selector: 'app-projects-page',
    standalone: true,
    templateUrl: './projects.component.html',
    imports: [CommonModule, ProjectCardComponent, HeaderComponent],
})

export default class ProjectsPageComponent implements OnInit {
    projectService = inject(ProjectService);

    projectsList: Project[] = [];
    filteredProjects: Project[] = [];
    selectedCategory = 'all';
    categories: string[] = [];

    ngOnInit() {
        this.loadProjects();
    }

    loadProjects() {

        this.projectService.getAllProjects().then((response) => {
            this.projectsList = response.data.projects;
            this.categories = ['all', ...new Set(this.projectsList.map(p => p.category))];
            this.filterProjects('all');
        }).catch(error => {
            console.error('Error fetching projects:', error);
        });

        this.categories = ['all', ...new Set(this.projectsList.map(p => p.category))];
        this.filterProjects('all');
    }

    filterProjects(category: string) {
        this.selectedCategory = category;
        if (category === 'all') {
            this.filteredProjects = this.projectsList;
        } else {
            this.filteredProjects = this.projectsList.filter(p => p.category === category);
        }
    }

    trackByProjectId(index: number, project: Project): any {
        return project.id;
    }
}
