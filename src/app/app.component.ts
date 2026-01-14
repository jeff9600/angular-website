import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Demo Angular sur Render';
  features = [
    { icon: '🚀', title: 'Déploiement rapide', description: 'Déployez votre application en quelques minutes' },
    { icon: '⚡', title: 'Performance', description: 'Application optimisée et réactive' },
    { icon: '🎨', title: 'Design moderne', description: 'Interface élégante avec Tailwind CSS' }
  ];
}
