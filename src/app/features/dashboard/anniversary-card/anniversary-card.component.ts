import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TsDataGrid, TsDataGridColumnConfig, TsDataGridComponent, TsDataGridFeatureConfig, TsDataGridFieldDataType, TsDataGridFieldType } from 'ts-components/grid';

@Component({
  selector: 'app-anniversary-card',
  standalone: true,
  imports: [CommonModule, TsDataGridComponent],
  templateUrl: './anniversary-card.component.html',
  styleUrl: './anniversary-card.component.css'
})
export class AnniversaryCardComponent {
  anniversaryTableData: any[] = [
    {id: 1, name: 'abc', category: 'Birthday'},
    {id: 2, name: 'xyz', category: 'Work Anniversary'},
    {id: 3, name: 'qwe', category: 'Birthday'},
    {id: 4, name: 'pqr', category: 'Work Anniversary'},
    {id: 5, name: 'jkl', category: 'Work Anniversary'},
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
      title: 'Name',
      field: 'name',
      fieldDataType: TsDataGridFieldDataType.String,
      fieldType: TsDataGridFieldType.Data,
      isSortable: true,
      callback: (element) =>  console.log('Name clicked: ', element.name),
    },
    {title: 'Category', field: 'category', fieldDataType: TsDataGridFieldDataType.String, fieldType: TsDataGridFieldType.Data},
  ]

  features: TsDataGridFeatureConfig<any> = {
    showPagination: false,
    allowDragAndDropColumn: true
  }

  anniversaryGridConfig: TsDataGrid<any> = {
    id: 'anniversaryGrid',
    primaryKey: 'id',
    data: this.anniversaryTableData,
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
