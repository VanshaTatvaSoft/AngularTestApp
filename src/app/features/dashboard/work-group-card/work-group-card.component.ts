import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TsDataGrid, TsDataGridColumnConfig, TsDataGridComponent, TsDataGridFeatureConfig, TsDataGridFieldDataType, TsDataGridFieldType } from 'ts-components/grid';

@Component({
  selector: 'app-work-group-card',
  standalone: true,
  imports: [CommonModule, TsDataGridComponent],
  templateUrl: './work-group-card.component.html',
  styleUrl: './work-group-card.component.css'
})
export class WorkGroupCardComponent {
  workGroupTableData: any[] = [
    {id: 1, projectName: 'abc', workGroup: 'svszv sz'},
    {id: 2, projectName: 'xyz', workGroup: 'caacaf'},
    {id: 3, projectName: 'qwe', workGroup: 'svszv sz'},
    {id: 4, projectName: 'pqr', workGroup: 'asfafwsf'},
    {id: 5, projectName: 'jkl', workGroup: 'svszv sz'},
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
      title: 'Project Name',
      field: 'projectName',
      fieldDataType: TsDataGridFieldDataType.String,
      fieldType: TsDataGridFieldType.Data,
      isSortable: true,
      callback: (element) =>  console.log('Project Name clicked: ', element.projectName)
    },
    {title: 'Work Group', field: 'workGroup', fieldDataType: TsDataGridFieldDataType.String, fieldType: TsDataGridFieldType.Data},
  ]

  features: TsDataGridFeatureConfig<any> = {
    showPagination: false,
    allowDragAndDropColumn: true
  }

  workGroupGridConfig: TsDataGrid<any> = {
    id: 'workGropGrid',
    primaryKey: 'id',
    data: this.workGroupTableData,
    columns: this.columns,
    features: this.features
  };
}
