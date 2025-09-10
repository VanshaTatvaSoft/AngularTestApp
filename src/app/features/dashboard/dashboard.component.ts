import { CommonModule } from '@angular/common';
import { Component, OnInit} from '@angular/core';
import { CalendarCardComponent } from './calendar-card/calendar-card.component';
import { ProjectDetailsCardComponent } from './project-details-card/project-details-card.component';
import { WorkItemsCardComponent } from './work-items-card/work-items-card.component';
import { AnniversaryCardComponent } from './anniversary-card/anniversary-card.component';
import { WorkGroupCardComponent } from './work-group-card/work-group-card.component';
import { DashboardCardComponent } from './shared/dashboard-card/dashboard-card.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, CalendarCardComponent, ProjectDetailsCardComponent, WorkItemsCardComponent, AnniversaryCardComponent, WorkGroupCardComponent, DashboardCardComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  totalHrs: string = '0:00';
  workLog: string = '0:00';
  remHrs: string = '0:00';

  ngOnInit() {
    this.animateCount(48, (val) => this.totalHrs = `${val}:00`);
    this.animateCount(48, (val) => this.workLog = `${val}:00`);
    this.animateCount(48, (val) => this.remHrs = `${val}:00`);
  }

  private animateCount(target: number, callback: (val: number) => void) {
    let start = 0;
    const duration = 2000;
    const stepTime = 30;
    const increment = Math.ceil(target / (duration / stepTime));

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        start = target;
        clearInterval(timer);
      }
      callback(start);
    }, stepTime);
  }
}
