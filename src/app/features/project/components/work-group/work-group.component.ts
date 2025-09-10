import { AfterViewInit, Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {CdkDragDrop, CdkDrag, CdkDropList, moveItemInArray} from '@angular/cdk/drag-drop';
import { MatTabsModule } from '@angular/material/tabs';
import { CountUpDirective } from '../../../../core/directives/count-up.directive';
import { TsDataGrid, TsDataGridColumnConfig, TsDataGridComponent, TsDataGridFeatureConfig, TsDataGridFieldDataType, TsDataGridFieldType } from 'ts-components/grid';

@Component({
  selector: 'app-work-group',
  standalone: true,
  imports: [CdkDropList, CdkDrag, MatTabsModule, CountUpDirective, TsDataGridComponent],
  templateUrl: './work-group.component.html',
  styleUrl: './work-group.component.scss'
})
export class WorkGroupComponent implements OnInit, AfterViewInit {
  projectName!: string;
  projectCode!: string;
  projectData: any;
  @ViewChild('statusBarTemplate') statusBarTemplate!: TemplateRef<any>;

  constructor(private route: ActivatedRoute, private router: Router) {}

  cardListData: any[] = [
    {count: 149, title: 'Name', color: '#FF9800'},
    {count: 153, title: 'In-Progress', color: '#4CAF50'},
    {count: 43, title: 'Dev Completed', color: '#6b21f3'},
    {count: 19, title: 'Ready for Testing', color: '#f321f3'},
    {count: 169, title: 'Closed', color: '#21c2f3'},
  ]

  drop(event: CdkDragDrop<[]>) {
    moveItemInArray(this.cardListData, event.previousIndex, event.currentIndex);
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(() => {
      const state = history.state;
      if (state && state.data) {
        this.projectData = state.data;
        this.projectCode = this.projectData.code;
        this.projectName = this.projectData.name;
      }
    })
  }

  workGroupTableData: any[] = [
    {
      id: 1,
      title: 'September-2025',
      startDate: new Date('2025-09-10'),
      endDate: new Date('2025-09-11'),
      newPercentage: '20%',
      inProgressPercentage: '30%',
      devCompletePrecentage: '7%',
      readyTestPercentage: '3%',
      closePercentage: '40%'
    },
    {
      id: 2,
      title: 'July-2025',
      startDate: new Date('2025-07-01'),
      endDate: new Date('2025-07-31'),
      newPercentage: '30%',
      inProgressPercentage: '30%',
      devCompletePrecentage: '7%',
      readyTestPercentage: '3%',
      closePercentage: '30%'
    }
  ];

  columns: TsDataGridColumnConfig<any>[] = [
    {
      title: 'Id',
      field: 'id',
      fieldDataType: TsDataGridFieldDataType.Number,
      fieldType: TsDataGridFieldType.Data,
      isHidden: true
    },
    {
      title: 'Title',
      field: 'title',
      fieldDataType: TsDataGridFieldDataType.String,
      fieldType: TsDataGridFieldType.Link,
      callback: (element) =>  this.router.navigate(['project/work-backlog'], {queryParams: {workGroupId: element.id}, state: {data: {projectName: this.projectName, projectCode: this.projectCode}}}),
      linkCellStyle: {
        'color': 'rgb(54 134 221)',
        'text-decoration': 'underline',
        'cursor': 'pointer'
      },
    },
    {title: 'Start Date', field: 'startDate', fieldDataType: TsDataGridFieldDataType.Date, fieldType: TsDataGridFieldType.Data, style: {width: 10}},
    {title: 'End Date', field: 'endDate', fieldDataType: TsDataGridFieldDataType.Date, fieldType: TsDataGridFieldType.Data, style: {width: 10}},
    {
      title: 'Status',
      field: '',
      fieldDataType: TsDataGridFieldDataType.CustomRenderTemplate,
      fieldType: TsDataGridFieldType.Data,
      customRenderCell: this.statusBarTemplate
    }
  ]

  features: TsDataGridFeatureConfig<any> = {
    showPagination: true,
    paginatorFeatures: {
      defaultPagesize: 5,
      pageSizeOptions: [5,10,20],
      showFirstLastButton: true
    }
  }

  workGroupTableConfig: TsDataGrid<any> = {
    id: 'workGroupGrid',
    primaryKey: 'id',
    data: this.workGroupTableData,
    columns: this.columns,
    features: this.features,
    actionButtons: [
      {
        buttonIconUrl: '../../../assets/images/edit-icon.svg',
        callback: () => console.log('Edit btn clicked')
      },
    ],
  };

  ngAfterViewInit(): void {
    const statusColumn = this.columns.find(col => col.title === 'Status');
    if (statusColumn && this.statusBarTemplate) {
      statusColumn.customRenderCell = this.statusBarTemplate;

      this.workGroupTableConfig = {
        ...this.workGroupTableConfig,
        columns: [...this.columns]
      };
    }
  }
}
