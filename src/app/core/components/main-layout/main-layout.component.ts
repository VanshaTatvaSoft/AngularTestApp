import { Component, OnInit, ViewChild } from '@angular/core';
import { SideBarComponent } from './side-bar/side-bar.component';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { NavBarComponent } from './nav-bar/nav-bar.component';
import {MatDrawerMode, MatSidenav, MatSidenavModule} from '@angular/material/sidenav';
import { FooterComponent } from './footer/footer.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [SideBarComponent, RouterOutlet, CommonModule, NgScrollbarModule, NavBarComponent, MatSidenavModule, FooterComponent],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.css',
})
export class MainLayoutComponent implements OnInit {
  @ViewChild('sidenav') sidenav!: MatSidenav;

  ngOnInit = () => this.sidenav.toggle();

  sidebarMode = (): MatDrawerMode => {
    return 'side';
  };

  isSidebarOpened = (): boolean => {
    return true;
  };

  toggleSidebar = (): void => {
    this.sidenav.toggle();
  };

  closeSidebar() {
    document.body.classList.toggle('open-sidebar');
  }
}
