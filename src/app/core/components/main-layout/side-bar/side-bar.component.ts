import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { NgScrollbarModule } from 'ngx-scrollbar';
import {MatExpansionModule} from '@angular/material/expansion';

@Component({
  selector: 'app-side-bar',
  standalone: true,
  imports: [CommonModule, RouterModule, NgScrollbarModule, RouterModule, MatExpansionModule],
  templateUrl: './side-bar.component.html',
  styleUrl: './side-bar.component.css'
})
export class SideBarComponent {
  panelOpenState = false;

  constructor(private router: Router) { }

  openFormControlComponent(componentName: string): void {
      const url: string = '/form-controls/' + componentName;
      this.router.navigateByUrl(url);
  }
}
