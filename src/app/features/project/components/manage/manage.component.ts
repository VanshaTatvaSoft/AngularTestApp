import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TsInputComponent, TsInputConfig, TsInputType } from 'ts-components/form-controls/input';
import { TsCheckboxComponent, TsCheckboxConfig } from 'ts-components/form-controls/checkbox';
import { TsButtonComponent, TsButtonConfig } from 'ts-components/form-controls/button';
import { CommonModule } from '@angular/common';
import { TsDropDownConfig, TsDropdownComponent } from 'ts-components/form-controls/dropdown'
import { TsDataGrid, TsDataGridColumnConfig, TsDataGridComponent, TsDataGridFeatureConfig, TsDataGridFieldDataType, TsDataGridFieldType } from 'ts-components/grid';
import { Router } from '@angular/router';

@Component({
  selector: 'app-manage',
  standalone: true,
  imports: [CommonModule ,TsInputComponent, ReactiveFormsModule, TsCheckboxComponent, TsButtonComponent, TsDropdownComponent, TsDataGridComponent],
  templateUrl: './manage.component.html',
  styleUrl: './manage.component.scss'
})
export class ManageComponent implements OnInit{
  manageProjectForm!:FormGroup;
  manageProjectFormConfig!: {
    projectName: TsInputConfig,
    typeDropDown: TsDropDownConfig,
    technologyDropDown: TsDropDownConfig,
    statusDropDown: TsDropDownConfig,
    modeDropDown: TsDropDownConfig,
    showCmmi: TsCheckboxConfig
  };
  submitBtnConfig!: TsButtonConfig;
  resetBtnConfig!: TsButtonConfig;
  @ViewChild('typeTemplate') typeTemplate!: TemplateRef<any>;
  @ViewChild('statusTemplate') statusTemplate!: TemplateRef<any>;
  @ViewChild('nameTooltipTemplate') nameTooltipTemplate!: TemplateRef<any>;

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit(): void {
    this.manageProjectForm = this.fb.group({
      projectName: [''],
      projectType: [''],
      technology: [''],
      status: [''],
      mode: [''],
      showCmmi: [''],
    })

    this.manageProjectFormConfig = {
      projectName: {
        id: 'text',
        label: 'Name',
        type: TsInputType.Text,
        placeholder: 'Enter Name',
        formControlName: 'projectName'
      },
      typeDropDown: {
        id: 'projectTypeDrodown',
        formControlName: 'projectType',
        label: 'Type',
        placeholder: 'Select Type',
        data: [
          { text: 'Select Type', value: 'zxas'},
          { text: 'Fixed Cost', value: 'fixed' },
          { text: 'Hourly', value: 'hourly'},
          { text: 'Monthly', value: 'monthly'}
        ]
      },
      technologyDropDown: {
        id: 'technologyDropDown',
        formControlName: 'technology',
        label: 'Technology',
        data: [
          { text: 'JAVA', value: 'java' },
          { text: '.net', value: '.net'},
          { text: 'Angular', value: 'angular'},
          { text: 'React', value: 'react'},
          { text: 'Android', value: 'android'},
          { text: 'SQL', value: 'sql'},
        ],
        placeholder: 'Select Technology',
        features: {
          allowClear: true,
          allowSearching: true,
          allowMultiple: true,
          searchPlaceholderLabel: 'Search Technology',
          showToggleAllCheckbox: true
        }
      },
      statusDropDown: {
        id: 'statusDropDown',
        formControlName: 'status',
        label: 'Status',
        placeholder: 'Select Status',
        data: [
          { text: 'Select status', value: 'axaSx'},
          { text: 'In Progress', value: 'inProgress' },
          { text: 'Completed', value: 'completed'},
          { text: 'Hold', value: 'hold'},
          { text: 'Dev Completed', value: 'devCompleted'},
          { text: 'Unassigned', value: 'unAssigned'},
        ]
      },
      modeDropDown: {
        id: 'modeDropDown',
        formControlName: 'mode',
        label: 'Mode',
        placeholder: 'Select Mode',
        data: [
          { text: 'All', value: 'all'},
          { text: 'Active', value: 'active'},
          { text: 'Inactive', value: 'inActive'},
        ]
      },
      showCmmi: {
        id: 'showCmmi',
        formControlName: 'showCmmi',
        label: 'Show only CMMI projects',
        labelPosition: 'after'
      }
    }

    this.submitBtnConfig = {
      id: 'submitBtn',
      variant: 'solid',
      color: 'primary',
      isPrimary: true,
      buttonText: 'Submit',
      cssClasses: ['w-100','ms-3'],
      callback: () => this.submit()
    }

    this.resetBtnConfig = {
      id: 'resetBtn',
      variant: 'solid',
      color: 'basic',
      buttonText: 'Reset',
      cssClasses: ['w-100','ms-3', 'custom-border-btn'],
      callback: () => this.reset()
    }
  }

  submit() {
    console.log("Form success");
    console.log("Form value - ", this.manageProjectForm.value);
  }

  reset() {
    this.manageProjectForm.reset();
  }

  projectTableData: any[] = [
    {
      id: 1,
      code: 'prjBench',
      name: 'Bench',
      type: 'Monthly',
      technology: '.net',
      startDate: new Date('2025-09-10'),
      status: 'In Progress',
      billableMembers: 0,
      nonBillableMembers: 93,
      dueDate: new Date('2025-09-10'),
      createdDate: new Date('2025-09-10'),
      totalHrs: '02:00',
      clientTotalHrs: '02:00',
      assignedHrs: '1687957:12',
      workTime: '1687957:12',
      utilizedHrs: '1687957:12',
      lastEntry: new Date('2025-09-10')
    },
    {
      id: 2,
      code: 'prjWeb',
      name: 'Website Redesign',
      type: 'Hourly',
      technology: 'react',
      startDate: new Date('2025-08-15'),
      status: 'Hold',
      billableMembers: 5,
      nonBillableMembers: 2,
      dueDate: new Date('2025-12-10'),
      createdDate: new Date('2025-07-01'),
      totalHrs: '120:00',
      clientTotalHrs: '100:00',
      assignedHrs: '150:00',
      workTime: '110:00',
      utilizedHrs: '105:00',
      lastEntry: new Date('2025-09-09')
    },
    {
      id: 3,
      code: 'prjMobile',
      name: 'Mobile App',
      type: 'Fixed Cost',
      technology: 'android',
      startDate: new Date('2025-06-01'),
      status: 'Completed',
      billableMembers: 8,
      nonBillableMembers: 1,
      dueDate: new Date('2025-08-30'),
      createdDate: new Date('2025-05-15'),
      totalHrs: '500:00',
      clientTotalHrs: '500:00',
      assignedHrs: '520:00',
      workTime: '500:00',
      utilizedHrs: '500:00',
      lastEntry: new Date('2025-08-29')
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
      title: 'Code',
      field: 'code',
      fieldDataType: TsDataGridFieldDataType.String,
      fieldType: TsDataGridFieldType.Data,
      style: {width: 12},
      callback: (element) =>  console.log('Code clicked: ', element.code)
    },
    {
      title: 'Name',
      field: 'name',
      fieldDataType: TsDataGridFieldDataType.String,
      fieldType: TsDataGridFieldType.Link,
      style: {width: 25},
      callback: (element) =>  this.router.navigate(['project/work-group'], {state: {data: element}}),
      linkCellStyle: {
        'color': 'rgb(54 134 221)',
        'text-decoration': 'underline',
        'cursor': 'pointer'
      },
      // tooltipText: (data) => `<b>View details for</b>`,
      tooltipCustomRender: this.nameTooltipTemplate
    },
    {
      title: 'Type',
      field: 'type',
      fieldDataType: TsDataGridFieldDataType.CustomRenderTemplate,
      fieldType: TsDataGridFieldType.Data,
      style: {width: 10},
      customRenderCell: this.typeTemplate
    },
    {
      title: 'Technology',
      field: 'technology',
      fieldDataType: TsDataGridFieldDataType.String,
      fieldType: TsDataGridFieldType.Data,
      style: {width: 15},
    },
    {
      title: 'Start Date',
      field: 'startDate',
      fieldDataType: TsDataGridFieldDataType.Date,
      fieldType: TsDataGridFieldType.Data,
      style: {width: 10},
    },
    {
      title: 'Status',
      field: 'status',
      fieldDataType: TsDataGridFieldDataType.CustomRenderTemplate,
      fieldType: TsDataGridFieldType.Data,
      style: {width: 10},
      customRenderCell: this.statusTemplate
    },
    {
      title: 'Billable Members',
      field: 'billableMembers',
      fieldDataType: TsDataGridFieldDataType.Number,
      fieldType: TsDataGridFieldType.Link,
      linkCellStyle: {
        'color': 'rgb(54 134 221)',
        'text-decoration': 'underline',
        'cursor': 'pointer'
      },
    },
    {
      title: 'Non-Billable Members',
      field: 'nonBillableMembers',
      fieldDataType: TsDataGridFieldDataType.Number,
      fieldType: TsDataGridFieldType.Link,
      linkCellStyle: {
        'color': 'rgb(54 134 221)',
        'text-decoration': 'underline',
        'cursor': 'pointer'
      },
    },
    {
      title: 'Due Date',
      field: 'dueDate',
      fieldDataType: TsDataGridFieldDataType.Date,
      fieldType: TsDataGridFieldType.Data,
      style: {width: 10},
    },
    {
      title: 'Created Date',
      field: 'createdDate',
      fieldDataType: TsDataGridFieldDataType.Date,
      fieldType: TsDataGridFieldType.Data,
      style: {width: 10},
    },
    {
      title: 'Total Hrs',
      field: 'totalHrs',
      fieldDataType: TsDataGridFieldDataType.String,
      fieldType: TsDataGridFieldType.Data
    },
    {
      title: 'Client TotalHrs',
      field: 'clientTotalHrs',
      fieldDataType: TsDataGridFieldDataType.String,
      fieldType: TsDataGridFieldType.Data
    },
    {
      title: 'Assigned Hrs',
      field: 'assignedHrs',
      fieldDataType: TsDataGridFieldDataType.String,
      fieldType: TsDataGridFieldType.Data
    },
    {
      title: 'Work Time',
      field: 'workTime',
      fieldDataType: TsDataGridFieldDataType.String,
      fieldType: TsDataGridFieldType.Data
    },
    {
      title: 'Utilized Hrs',
      field: 'utilizedHrs',
      fieldDataType: TsDataGridFieldDataType.String,
      fieldType: TsDataGridFieldType.Data
    },
    {
      title: 'Last Entry',
      field: 'lastEntry',
      fieldDataType: TsDataGridFieldDataType.Date,
      fieldType: TsDataGridFieldType.Data,
      style: {width: 10},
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
    id: 'workItemGrid',
    primaryKey: 'workItemId',
    data: this.projectTableData,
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

  ngAfterViewInit() {
    this.setColumnTemplates();
  }

  private setColumnTemplates() {
    const typeColumn = this.columns.find(col => col.field === 'type');
    if (typeColumn && this.typeTemplate) {
      typeColumn.customRenderCell = this.typeTemplate;
    }
    const statusColumn = this.columns.find(col => col.field === 'status');
    if (statusColumn && this.statusTemplate) {
      statusColumn.customRenderCell = this.statusTemplate;
    }
    const nameColumn = this.columns.find(col => col.field === 'name');
    if (nameColumn && this.nameTooltipTemplate) {
      delete nameColumn.tooltipText;
      nameColumn.tooltipCustomRender = this.nameTooltipTemplate;
    }
    this.projectTableConfig = {
      ...this.projectTableConfig,
      columns: [...this.columns]
    };
  }
}
