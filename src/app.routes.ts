import { Routes } from '@angular/router';
import { HomeComponent } from './app/pages/home/home.component';
import ProjectsPageComponent from './app/pages/projects/projects.component';

export const routes: Routes = [
    {
        path: '',
        component: HomeComponent
    },
    {
        path: 'projects',
        component: ProjectsPageComponent
    }
];
