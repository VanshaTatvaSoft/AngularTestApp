import { CommonModule } from '@angular/common';
import { Component, ContentChild, Input, TemplateRef } from '@angular/core';
import { CountUpDirective } from '../../../../core/directives/count-up.directive';

@Component({
  selector: 'app-dashboard-card',
  standalone: true,
  imports: [CommonModule, CountUpDirective],
  templateUrl: './dashboard-card.component.html',
  styleUrl: './dashboard-card.component.css'
})
export class DashboardCardComponent {
  @Input() title!: string;
  @Input() icon?: string;
  @Input() footerBtnText?: string;
  @Input() bgClass: string = 'bg-dark';
  @ContentChild('content') contentTemplate?: TemplateRef<any>;
}
