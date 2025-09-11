import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TsButtonComponent, TsButtonConfig } from 'ts-components/form-controls/button';
import { MatIconModule } from '@angular/material/icon';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ListViewComponent } from './list-view/list-view.component';
import { WorkLogComponent } from './work-log/work-log.component';
import { CommonModule } from '@angular/common';
import { FilterComponent } from './filter/filter.component';
import { MatDialog } from '@angular/material/dialog';
import { openDailog } from '../../../../core/utils/dailogHelper';
import { AddWorkItemComponent } from './add-work-item/add-work-item.component';

@Component({
  selector: 'app-work-backlog',
  standalone: true,
  imports: [CommonModule, TsButtonComponent, MatIconModule, DashboardComponent, ListViewComponent, WorkLogComponent, FilterComponent],
  templateUrl: './work-backlog.component.html',
  styleUrl: './work-backlog.component.scss'
})
export class WorkBacklogComponent implements OnInit {
  projectName!: string;
  projectCode!: string;
  workGroupId!: number;
  addWorkItemBtnConfig!: TsButtonConfig;
  groupByBtnConfig!: TsButtonConfig;
  dashboardBtnConfig!: TsButtonConfig;
  listViewBtnConfig!: TsButtonConfig;
  workLogBtnConfig!: TsButtonConfig;
  filterBtnConfig!: TsButtonConfig;
  activeComponent: string = 'dashboard';
  showFilter: boolean = false;

  constructor(private route: ActivatedRoute, private router: Router, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.route.queryParamMap.subscribe(params => {
      const id = params.get('workGroupId');
      this.workGroupId = id ? +id : 0;
    });
    const state = history.state;
    if (state && state.data) {
      console.log(state);
      this.projectCode = state.data.projectCode;
      this.projectName = state.data.projectName;
    }

    this.initializeButtons();
  }

  showComponent(component: string): void {
    this.activeComponent = component;
    this.updateButtonStyles();
  }

  updateButtonStyles(): void {
    this.dashboardBtnConfig.cssClasses = ['w-100','ms-3', this.activeComponent === 'dashboard' ? 'active-btn' : 'custom-border-btn'];
    this.listViewBtnConfig.cssClasses = ['w-100','ms-3', this.activeComponent === 'list' ? 'active-btn' : 'custom-border-btn'];
    this.workLogBtnConfig.cssClasses = ['w-100','ms-3', this.activeComponent === 'worklog' ? 'active-btn' : 'custom-border-btn'];

    this.initializeButtons();
  }

  onFilter() {
    this.showFilter = !this.showFilter;
    this.filterBtnConfig.cssClasses = ['w-100','ms-3', this.showFilter ? 'active-btn' : 'custom-border-btn'];
    this.initializeButtons();
  }

  initializeButtons(): void {
    this.addWorkItemBtnConfig = {
      id: 'addWorkItemBtn',
      variant: 'solid',
      color: 'basic',
      buttonText: 'Add Work Item',
      iconUrl: './assets/images/plus.svg',
      cssClasses: ['w-100','ms-3', 'custom-border-btn'],
      callback: () => this.openAddWorkItemDailog()
    }

    this.groupByBtnConfig = {
      id: 'groupByBtn',
      variant: 'solid',
      color: 'basic',
      buttonText: 'Group By',
      iconUrl: './assets/images/group-by.svg',
      cssClasses: ['w-100','ms-3', 'custom-border-btn'],
      callback: () => {}
    }

    this.dashboardBtnConfig = {
      id: 'dashboardBtn',
      variant: 'solid',
      color: 'basic',
      buttonText: 'Dashboard',
      iconUrl: './assets/images/dashboard.svg',
      cssClasses: ['w-100','ms-3', this.activeComponent === 'dashboard' ? 'active-btn' : 'custom-border-btn'],
      callback: () => this.showComponent('dashboard')
    }

    this.listViewBtnConfig = {
      id: 'listViewBtn',
      variant: 'solid',
      color: 'basic',
      buttonText: 'List View',
      iconUrl: './assets/images/list-view.svg',
      cssClasses: ['w-100','ms-3', this.activeComponent === 'list' ? 'active-btn' : 'custom-border-btn'],
      callback: () => this.showComponent('list')
    }

    this.workLogBtnConfig = {
      id: 'workLogBtn',
      variant: 'solid',
      color: 'basic',
      buttonText: 'Work Log',
      iconUrl: './assets/images/work-log.svg',
      cssClasses: ['w-100','ms-3', this.activeComponent === 'worklog' ? 'active-btn' : 'custom-border-btn'],
      callback: () => this.showComponent('worklog')
    }

    this.filterBtnConfig = {
      id: 'filterBtn',
      variant: 'solid',
      color: 'basic',
      buttonText: 'Filter',
      iconUrl: './assets/images/filter-icon.svg',
      cssClasses: ['w-100','ms-3', this.showFilter ? 'active-btn' : 'custom-border-btn'],
      callback: () => this.onFilter()
    }
  }

  openAddWorkItemDailog = () => openDailog(this.dialog, AddWorkItemComponent, '900px', '', '1000px').subscribe();
}
