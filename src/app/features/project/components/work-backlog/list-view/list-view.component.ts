import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, TemplateRef, ViewChild } from '@angular/core';
import { TsDataGrid, TsDataGridColumnConfig, TsDataGridComponent, TsDataGridFeatureConfig, TsDataGridFieldDataType, TsDataGridFieldType } from 'ts-components/grid';

@Component({
  selector: 'app-list-view',
  standalone: true,
  imports: [CommonModule, TsDataGridComponent],
  templateUrl: './list-view.component.html',
  styleUrl: './list-view.component.scss'
})
export class ListViewComponent implements AfterViewInit {
  @ViewChild('statusTemplate') statusTemplate!: TemplateRef<any>;
  @ViewChild('priorityTemplate') priorityTemplate!: TemplateRef<any>;
  @ViewChild('titleTemplate') titleTemplate!: TemplateRef<any>;

  listViewTableData: any[] = [
    {
      id: 1,
      taskCode: 'T1234',
      title: 'Research competitors',
      description: 'Perfom research on the compititors',
      status: 'New',
      severity: 'Blocker',
      priority: 'Low',
      label: '',
      assignedTo: 'Vansha Somani',
      startDate: new Date('2025-09-10'),
      endDate: new Date('2025-09-10'),
      originalEst: '8:30 hrs',
      remainingEst: '8:30 hrs',
      timeSpent: '8:30 hrs'
    },
    {
      id: 2,
      taskCode: 'T1235',
      title: 'Create user personas',
      description: 'Created new user personas',
      status: 'New',
      severity: 'Minor',
      priority: 'Medium',
      label: '',
      assignedTo: 'Vansha Somani',
      startDate: new Date('2025-09-10'),
      endDate: new Date('2025-09-10'),
      originalEst: '8:30 hrs',
      remainingEst: '8:30 hrs',
      timeSpent: '8:30 hrs'
    },
    {
      id: 3,
      taskCode: 'T12346',
      title: 'Design UI mockups',
      description: 'Created different mockup UI',
      status: 'In Progress',
      severity: 'Trivial',
      priority: 'High',
      label: '',
      assignedTo: 'Vansha Somani',
      startDate: new Date('2025-09-10'),
      endDate: new Date('2025-09-10'),
      originalEst: '8:30 hrs',
      remainingEst: '8:30 hrs',
      timeSpent: '8:30 hrs'
    }
  ];

  columns: TsDataGridColumnConfig<any>[] = [
    {
      title: 'Id',
      field: 'id',
      fieldDataType: TsDataGridFieldDataType.Number,
      fieldType: TsDataGridFieldType.Data,
    },
    {
      title: 'Title',
      field: 'title',
      fieldDataType: TsDataGridFieldDataType.CustomRenderTemplate,
      fieldType: TsDataGridFieldType.Data,
      toolTipPosition: 'above',
      tooltipText: (data) => `${data.description}`
    },
    {
      title: 'Status',
      field: 'status',
      fieldDataType: TsDataGridFieldDataType.CustomRenderTemplate,
      fieldType: TsDataGridFieldType.Data,
      style: {width: 10}
    },
    {
      title: 'Severity',
      field: 'severity',
      fieldDataType: TsDataGridFieldDataType.String,
      fieldType: TsDataGridFieldType.Data,
      style: {width: 10}
    },
    {
      title: 'Priority',
      field: 'priority',
      fieldDataType: TsDataGridFieldDataType.CustomRenderTemplate,
      fieldType: TsDataGridFieldType.Data,
      style: {width: 8}
    },
    {
      title: 'Label',
      field: 'label',
      fieldDataType: TsDataGridFieldDataType.String,
      fieldType: TsDataGridFieldType.Data,
    },
    {
      title: 'Assigned To',
      field: 'assignedTo',
      fieldDataType: TsDataGridFieldDataType.String,
      fieldType: TsDataGridFieldType.Data,
    },
    {
      title: 'Start Date',
      field: 'startDate',
      fieldDataType: TsDataGridFieldDataType.Date,
      fieldType: TsDataGridFieldType.Data,
      style: {width: 10}
    },
    {
      title: 'End Date',
      field: 'endDate',
      fieldDataType: TsDataGridFieldDataType.Date,
      fieldType: TsDataGridFieldType.Data,
      style: {width: 10}
    },
    {
      title: 'Original Est',
      field: 'originalEst',
      fieldDataType: TsDataGridFieldDataType.String,
      fieldType: TsDataGridFieldType.Data,
      style: {width: 10}
    },
    {
      title: 'Remaining Est',
      field: 'remainingEst',
      fieldDataType: TsDataGridFieldDataType.String,
      fieldType: TsDataGridFieldType.Data,
      style: {width: 10}
    },
    {
      title: 'Time Spent',
      field: 'timeSpent',
      fieldDataType: TsDataGridFieldDataType.String,
      fieldType: TsDataGridFieldType.Data,
      style: {width: 10}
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
  }

  projectTableConfig: TsDataGrid<any> = {
    id: 'listViewGrid',
    primaryKey: 'id',
    data: this.listViewTableData,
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
    const statusColumn = this.columns.find(col => col.field === 'status');
    if (statusColumn && this.statusTemplate) {
      statusColumn.customRenderCell = this.statusTemplate;
    }

    const priorityColumn = this.columns.find(col => col.field === 'priority');
    if (priorityColumn && this.priorityTemplate) {
      priorityColumn.customRenderCell = this.priorityTemplate;
    }

    const titleColumn = this.columns.find(col => col.field === 'title');
    if (titleColumn && this.titleTemplate) {
      titleColumn.customRenderCell = this.titleTemplate;
    }
  }
}
