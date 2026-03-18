import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../../components/header/header.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, HeaderComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  title = 'Ndahimana';

  services = [
    {
      icon: '💻',
      title: 'Full Stack Development',
      subtitle: 'Frontend, Backend & Databases'
    },
    {
      icon: '🎨',
      title: 'UI Development',
      subtitle: 'React, Angular & Modern Web Apps'
    },
    {
      icon: '🚀',
      title: 'Cloud & DevOps',
      subtitle: 'AWS, Docker & Deployment Solutions'
    }
  ];

  caseStudies = [
    {
      id: 1,
      title: 'E-commerce Platform Development',
      subtitle: 'Full-stack solution with payment integration',
      image: '/assets/sample.jpg',
      tags: ['REACT', 'NODE.JS']
    },
    {
      id: 2,
      title: 'Real-time Analytics Dashboard',
      subtitle: 'Complex data visualization and reporting system',
      image: '/assets/sample2.jpg',
      tags: ['ANGULAR', 'TYPESCRIPT']
    },
    {
      id: 3,
      title: 'Mobile App Backend Architecture',
      subtitle: 'Scalable microservices infrastructure',
      image: '/assets/sample3.jpg',
      tags: ['NODE.JS', 'MONGODB']
    }
  ];

  testimonial = {
    text: 'I just wanted to share a quick note and let you know that you are an awesome developer. Your code is clean, efficient, and your communication throughout the project was exceptional.',
    author: 'Happy Client',
    role: 'Tech Startup Founder'
  };


}
