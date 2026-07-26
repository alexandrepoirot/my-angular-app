import { Component } from '@angular/core';
import { DailyAgenda } from '../daily-agenda/daily-agenda';

@Component({
  selector: 'app-main-page',
  standalone: true,
  imports: [DailyAgenda],
  templateUrl: './main-page.html',
  styleUrl: './main-page.css',
})
export class MainPage {
  title!: string;
  dayDate: Date = new Date();

  ngOnInit(): void {
    this.title = 'Hello, my-angular-app';
  }


}
