import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-element-agenda',
  standalone: true,
  imports: [],
  templateUrl: './element-agenda.html',
  styleUrl: './element-agenda.css',
})
export class ElementAgenda {
  @Input() start = '';
  @Input() end = '';
  @Input() title = 'Libre';
  @Input() color = '#F5F5F5';
}
