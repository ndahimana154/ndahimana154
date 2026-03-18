import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Project } from '../../types/Project';

@Component({
    selector: 'app-project-card',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="group cursor-pointer h-full">
      <div class="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 hover:border-pink-500/50 transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-pink-500/30 flex flex-col h-full">
        
        <!-- Project image -->
        <div class="relative overflow-hidden h-64 bg-gray-900 group-hover:h-72 transition-all duration-300">
          <img 
            [src]="displayImage" 
            [alt]="project.title"
            class="w-full h-full object-cover group-hover:scale-125 transition-transform duration-500"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
        </div>

        <!-- Project info -->
        <div class="p-6 space-y-3 flex-1 flex flex-col justify-between">
          <div>
            <h3 class="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-pink-400 group-hover:to-purple-400 transition-all">
              {{ project.title }}
            </h3>
            <p class="text-sm text-gray-400 group-hover:text-gray-300 transition-colors mt-2">
              {{ project.description }}
            </p>
          </div>

          <!-- Category badge -->
          <div class="inline-block w-fit">
            <span class="text-xs px-3 py-1 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 border border-cyan-500/40">
              {{ project.category }}
            </span>
          </div>

          <!-- Technologies -->
          <div class="flex gap-2 flex-wrap pt-2">
            <span 
              *ngFor="let tech of projectTechnologies"
              class="text-xs px-3 py-1 rounded-full bg-gradient-to-r from-pink-500/20 to-purple-500/20 text-pink-300 border border-pink-500/40 group-hover:border-pink-500 group-hover:from-pink-500/40 group-hover:to-purple-500/40 transition-all"
            >
              {{ tech }}
            </span>
          </div>

          <!-- View details button -->
          <div class="text-cyan-400 text-sm font-bold hover:text-cyan-300 transition-colors pt-2 flex items-center gap-2 group-hover:gap-3 group-hover:translate-x-1">
            View Details <span class="text-lg">→</span>
          </div>
        </div>
      </div>
    </div>
  `,
    styles: []
})
export class ProjectCardComponent {
    @Input() project!: Project;

    get projectImages(): string[] {
        return this.project.images?.split(',').map(img => img.trim()).filter(img => img) || [];
    }

    get displayImage(): string {
        const images = this.projectImages;
        return images.length > 0 ? images[0] : '/assets/sample.jpg';
    }

    get projectTechnologies(): string[] {
        return this.project.technologies?.split(',').map(tech => tech.trim()).filter(tech => tech) || [];
    }
}

