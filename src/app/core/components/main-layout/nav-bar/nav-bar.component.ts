import { CommonModule } from '@angular/common';
import { TsButtonComponent, TsButtonConfig } from 'ts-components/form-controls/button';
import { Component, QueryList, ViewChildren, EventEmitter, Output} from '@angular/core';
import { MatMenuTrigger } from '@angular/material/menu';
import {MatTooltipModule} from '@angular/material/tooltip';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatMenuModule} from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports: [MatMenuTrigger, TsButtonComponent, CommonModule, MatTooltipModule, MatToolbarModule, MatMenuModule, MatButtonModule],
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.css'
})
export class NavBarComponent {
  @Output() ToggleSidebar: EventEmitter<any> = new EventEmitter<any>();

  @ViewChildren(MatMenuTrigger)
  trigger!: QueryList<MatMenuTrigger>;

  tooltipContent = 'Dark Mode';

  toggleSidebar = (): void => {
    this.ToggleSidebar.emit();
    document.body.classList.toggle('open-sidebar');
  }

  toggleDarkMode() {
    document.body.classList.toggle('dark-theme');
    if (this.tooltipContent === "Dark Mode") {
        this.tooltipContent = "Light Mode";
    }
    else {
      this.tooltipContent = "Dark Mode";
    }
  }

  openMenu(index: number) {
    this.trigger.toArray().forEach((item: MatMenuTrigger, i: number) => {
      if (i !== index && item.menuOpen) {
        item.closeMenu();
      }
    });
  }

  buttonConfig!: TsButtonConfig;

  iconUrlButtonConfig: TsButtonConfig = {
    id: 'iconUrlButtonConfig',
    iconUrl: '../../../../assets/images/notification-icon.svg',
    isPrimary: true,
    callback: () => {
    },
    color: 'primary',
    variant: 'bordered',
    cssClasses: ["icon-btn"]
  }
}
