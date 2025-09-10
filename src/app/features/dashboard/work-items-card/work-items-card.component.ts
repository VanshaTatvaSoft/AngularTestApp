import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TsDataGrid, TsDataGridColumnConfig, TsDataGridComponent, TsDataGridFeatureConfig, TsDataGridFieldDataType, TsDataGridFieldType } from 'ts-components/grid';

@Component({
  selector: 'app-work-items-card',
  standalone: true,
  imports: [CommonModule, TsDataGridComponent],
  templateUrl: './work-items-card.component.html',
  styleUrl: './work-items-card.component.css'
})
export class WorkItemsCardComponent {
  workItemTableData: any[] = [
    {workItemId: 1, projectName: 'FH Angular', startDate: new Date('2025-09-10'), endDate: new Date('2025-09-10'), priority: 'High'},
    {workItemId: 2, projectName: 'AMS Angular', startDate: new Date('2025-09-21'), endDate: new Date('2025-09-21'), priority: 'Medium'},
    {workItemId: 3, projectName: 'Pizzashop', startDate: new Date('2025-09-19'), endDate: new Date('2025-09-19'), priority: 'High'},
    {workItemId: 4, projectName: 'EZsite', startDate: new Date('2025-10-01'), endDate: new Date('2025-10-01'), priority: 'Medium'},
    {workItemId: 5, projectName: 'FH Angular 2', startDate: new Date('2025-10-15'), endDate: new Date('2025-10-15'), priority: 'Low'},
  ];

  columns: TsDataGridColumnConfig<any>[] = [
    {
      title: 'Work Item',
      field: 'workItemId',
      fieldDataType: TsDataGridFieldDataType.Number,
      fieldType: TsDataGridFieldType.Link,
      style: {width: 5},
      linkCellStyle: {
        'color': '#007bff',
        'text-decoration': 'none',
        'cursor': 'pointer'
      },
      callback: (row) => console.log(`Work item id ${row.workItemId} clicked`)
    },
    {
      title: 'Project',
      field: 'projectName',
      fieldDataType: TsDataGridFieldDataType.String,
      fieldType: TsDataGridFieldType.Data,
      isSortable: true,
      callback: (element) =>  console.log('Project clicked: ', element.projectName)
    },
    {title: 'Start Date', field: 'startDate', fieldDataType: TsDataGridFieldDataType.Date, fieldType: TsDataGridFieldType.Data, style: {width: 10}},
    {title: 'End Date', field: 'endDate', fieldDataType: TsDataGridFieldDataType.Date, fieldType: TsDataGridFieldType.Data, style: {width: 10}},
    {title: 'Priority', field: 'priority', fieldDataType: TsDataGridFieldDataType.String, fieldType: TsDataGridFieldType.Data, style: {width: 5}},
  ]

  features: TsDataGridFeatureConfig<any> = {
    showPagination: false,
    allowDragAndDropColumn: true
  }

  workItemGridConfig: TsDataGrid<any> = {
    id: 'workItemGrid',
    primaryKey: 'workItemId',
    data: this.workItemTableData,
    columns: this.columns,
    features: this.features,
    actionButtons: [
      {
        buttonIconUrl: '../../../assets/images/delete-icon.svg',
        callback: (row) => console.log('Delete btn clicked - ',row)
      },
      {
        buttonIconUrl: '../../../assets/images/edit-icon.svg',
        callback: () => console.log('Edit btn clicked')
      },
    ],
  };
}
