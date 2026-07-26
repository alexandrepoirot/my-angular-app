import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ElementAgenda } from '../element-agenda/element-agenda';

interface AgendaActivity {
  start: string;
  end: string;
  title: string;
  color: string;
}

@Component({
  selector: 'app-daily-agenda',
  standalone: true,
  imports: [CommonModule, ElementAgenda],
  templateUrl: './daily-agenda.html',
  styleUrl: './daily-agenda.css',
})
export class DailyAgenda {
  hours: string[] = Array.from({ length: 16 }, (_, index) => {
    const hour = 7 + index;
    return `${String(hour).padStart(2, '0')}:00`;
  });

  activities: AgendaActivity[] = [
    { start: '07:00', end: '08:00', title: 'Réveil', color: '#E3F2FD' },
    { start: '08:00', end: '09:00', title: 'Petit déjeuner', color: '#FFF3E0' },
    { start: '09:00', end: '10:00', title: 'Réunion équipe', color: '#E8F5E9' },
    { start: '10:00', end: '12:00', title: 'Développement', color: '#F3E5F5' },
    { start: '12:00', end: '13:00', title: 'Pause déjeuner', color: '#FCE4EC' },
    { start: '13:00', end: '15:00', title: 'Appel client', color: '#E0F7FA' },
    { start: '15:00', end: '17:00', title: 'Révision code', color: '#F1F8E9' },
    { start: '19:00', end: '20:00', title: 'Dîner', color: '#FFF8E1' },
    { start: '21:00', end: '22:00', title: 'Préparation demain', color: '#EDE7F6' },
  ];

  refreshActivities(): void {
    this.activities = [
    { start: '07:00', end: '08:00', title: 'Réveil', color: '#E3F2FD' },
    { start: '08:00', end: '09:00', title: 'Petit déjeuner', color: '#FFF3E0' },
    { start: '15:00', end: '17:00', title: 'Révision code', color: '#F1F8E9' },
    { start: '19:00', end: '20:00', title: 'Dîner', color: '#FFF8E1' },
    { start: '21:00', end: '22:00', title: 'Préparation demain', color: '#EDE7F6' },
  ];
  }

  getTop(activity: AgendaActivity): number {
    return this.toMinutes(activity.start) - this.toMinutes(this.hours[0]);
  }

  getHeight(activity: AgendaActivity): number {
    return this.toMinutes(activity.end) - this.toMinutes(activity.start);
  }

  addActivity(activity: AgendaActivity): void {
    this.activities = [...this.activities, activity];
  }

  removeActivity(title: string): void {
    this.activities = this.activities.filter((activity) => activity.title !== title);
  }

  updateActivity(oldTitle: string, newActivity: AgendaActivity): void {
    this.activities = this.activities.map((activity) =>
      activity.title === oldTitle ? newActivity : activity
    );
  }

  private toMinutes(time: string): number {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  }
}
