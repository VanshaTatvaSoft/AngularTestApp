import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, TemplateRef, ViewChild } from '@angular/core';
import { of } from 'rxjs';
import { TsDataGrid, TsDataGridColumnConfig, TsDataGridComponent, TsDataGridFeatureConfig, TsDataGridFieldDataType, TsDataGridFieldType, TsDataGridFilter } from 'ts-components/grid';

@Component({
  selector: 'app-work-log',
  standalone: true,
  imports: [CommonModule, TsDataGridComponent],
  templateUrl: './work-log.component.html',
  styleUrl: './work-log.component.css'
})
export class WorkLogComponent implements AfterViewInit {
  @ViewChild('titleTemplate') titleTemplate!: TemplateRef<any>;

  workLogTableData = of([
    {
      id: 1,
      taskCode: 'T1234',
      title: 'Research competitors',
      member: 'Vansha Somani',
      workDoneOn: new Date('2025-09-10'),
      workedHour: '8:30 hrs'
    }
  ])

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
      fieldDataType: TsDataGridFieldDataType.CustomRenderTemplate,
      fieldType: TsDataGridFieldType.Data
    },
    {
      title: 'Member',
      field: 'member',
      fieldDataType: TsDataGridFieldDataType.String,
      fieldType: TsDataGridFieldType.Data
    },
    {
      title: 'Work Done On',
      field: 'workDoneOn',
      fieldDataType: TsDataGridFieldDataType.Date,
      fieldType: TsDataGridFieldType.Data
    },
    {
      title: 'Worked Hour',
      field: 'workedHour',
      fieldDataType: TsDataGridFieldDataType.String,
      fieldType: TsDataGridFieldType.Data
    },
  ]

  features: TsDataGridFeatureConfig<any> = {
    showPagination: true,
    paginatorFeatures: {
      defaultPagesize: 5,
      pageSizeOptions: [5,10,20],
      showFirstLastButton: true
    },
    allowDragAndDropColumn: true,
    stickyFeature: {
      stickyColumns: ['code','name'],
      isStickyHeader: true
    }
  };

  workLogTableConfig: TsDataGrid<any> = {
    id: 'workLogGrid',
    primaryKey: 'id',
    // data: this.workLogTableData,
    dataSource: (filterObject: TsDataGridFilter<any[]>) => this.workLogTableData,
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

  ngAfterViewInit(): void {
    const titleColumn = this.columns.find(col => col.field === 'title');
    if (titleColumn && this.titleTemplate) {
      titleColumn.customRenderCell = this.titleTemplate;
    }
  }
}
