import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-portfolio-hero',
  standalone: true,
  templateUrl: './hero.component.html'
})
export class HeroComponent {
  @Output() navigate = new EventEmitter<string>();
}
