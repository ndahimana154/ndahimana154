import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-header',
    standalone: true,
    imports: [RouterLink],
    template: `
    <header class="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <nav class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

      <div class="flex items-center gap-2">
          <div class="w-10 h-10 rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center font-bold text-white">
            N
          </div>
          <span class="text-xl font-bold text-white">Ndahimana</span>
        </div>


        <ul class="hidden md:flex items-center gap-8 text-sm font-semibold">
          <li>
            <a routerLink="/" class="text-gray-300 hover:text-white transition-colors">Home</a>
          </li>
          <li>
            <a routerLink="/projects" class="text-gray-300 hover:text-white transition-colors">Projects</a>
          </li>
          <li>
            <a href="#" class="text-gray-300 hover:text-white transition-colors">About</a>
          </li>
          <li>
            <a href="#" class="text-gray-300 hover:text-white transition-colors">Contact</a>
          </li>
        </ul>


        <button class="px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg font-semibold text-white hover:shadow-lg hover:shadow-pink-500/50 transition-all duration-300 hidden md:block">
          Let's Work
        </button>


        <button class="md:hidden text-white text-2xl">
          ☰
        </button>
      </nav>
    </header>
  `,
    styles: []
})
export class HeaderComponent { }
