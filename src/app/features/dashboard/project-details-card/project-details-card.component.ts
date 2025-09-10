import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TsDataGrid, TsDataGridColumnConfig, TsDataGridComponent, TsDataGridFeatureConfig, TsDataGridFieldDataType, TsDataGridFieldType } from 'ts-components/grid';

@Component({
  selector: 'app-project-details-card',
  standalone: true,
  imports: [CommonModule, TsDataGridComponent],
  templateUrl: './project-details-card.component.html',
  styleUrl: './project-details-card.component.css'
})
export class ProjectDetailsCardComponent {
  projectTableData: any[] = [
    {projectId: 1, projectName: 'FH Angular', teamSize: 5, billable: 5, nonBillable: 0},
    {projectId: 2, projectName: 'AMS Angular', teamSize: 5, billable: 3, nonBillable: 2},
    {projectId: 3, projectName: 'Pizzashop', teamSize: 7, billable: 6, nonBillable: 1},
    {projectId: 4, projectName: 'EZsite', teamSize: 10, billable: 8, nonBillable: 2},
    {projectId: 5, projectName: 'FH Angular 2', teamSize: 6, billable: 5, nonBillable: 1},
  ];

  columns: TsDataGridColumnConfig<any>[] = [
    {
      title: 'ProjectId',
      field: 'projectId',
      fieldDataType: TsDataGridFieldDataType.Number,
      fieldType: TsDataGridFieldType.Data,
      isHidden: true
    },
    {
      title: 'Project Name',
      field: 'projectName',
      fieldDataType: TsDataGridFieldDataType.String,
      fieldType: TsDataGridFieldType.Data,
      isSortable: true,
      style: {width: 60},
      callback: (element) =>  console.log('Project clicked: ', element.projectName)
    },
    {title: 'Team Size', field: 'teamSize', fieldDataType: TsDataGridFieldDataType.Number, fieldType: TsDataGridFieldType.Data,style: {width: 5}},
    {title: 'Billable', field: 'billable', fieldDataType: TsDataGridFieldDataType.Number, fieldType: TsDataGridFieldType.Data,style: {width: 5}},
    {title: 'Non-Billable', field: 'nonBillable', fieldDataType: TsDataGridFieldDataType.Number, fieldType: TsDataGridFieldType.Data,style: {width: 5}},
  ]

  features: TsDataGridFeatureConfig<any> = {
    showPagination: false,
    allowDragAndDropColumn: true
  }

  projectGridConfig: TsDataGrid<any> = {
    id: 'projectGrid',
    primaryKey: 'projectId',
    data: this.projectTableData,
    columns: this.columns,
    features: this.features
  };
}
