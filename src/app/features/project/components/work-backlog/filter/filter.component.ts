import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TsInputComponent, TsInputConfig, TsInputType } from 'ts-components/form-controls/input';
import { TsDataGrid, TsDataGridColumnConfig, TsDataGridComponent, TsDataGridFeatureConfig, TsDataGridFieldDataType, TsDataGridFieldType } from 'ts-components/grid';
import { TsDropDownConfig, TsDropdownComponent } from 'ts-components/form-controls/dropdown';
import { TsButtonComponent, TsButtonConfig } from 'ts-components/form-controls/button';

@Component({
  selector: 'app-filter',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TsInputComponent, TsDropdownComponent, TsButtonComponent],
  templateUrl: './filter.component.html',
  styleUrl: './filter.component.css'
})
export class FilterComponent implements OnInit{
  filterForm!: FormGroup;
  filterFormConfig!: {
    workGroupDropDown: TsDropDownConfig,
    typeDropDown: TsDropDownConfig,
    statusDropDown: TsDropDownConfig,
    searchInputConfig: TsInputConfig,
    severityDropDown: TsDropDownConfig,
    resolutionDropDown: TsDropDownConfig,
    labelDropDown: TsDropDownConfig
  }
  searchBtnConfig!: TsButtonConfig;
  resetBtnConfig!: TsButtonConfig;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.filterForm = this.fb.group({
      workGroup: [''],
      type: [''],
      status: [''],
      search: [''],
      severity: [''],
      resolution: [''],
      label: ['']
    })

    this.filterFormConfig = {
      workGroupDropDown: {
        id: 'workGroupDrodown',
        formControlName: 'workGroup',
        label: 'Work Group',
        placeholder: 'Select Work Group',
        data: [
          { text: 'September - 2025 (01-Sep-2025 - 30-Sep-2025)', value: ''},
        ]
      },
      typeDropDown: {
        id: 'typeDropDown',
        formControlName: 'type',
        label: 'Type',
        data: [
          { text: 'Requirement', value: 'requirement' },
          { text: 'Module', value: 'module'},
          { text: 'Enhancement', value: 'enhancement'},
          { text: 'Task', value: 'task'},
          { text: 'Defect', value: 'defect'}
        ],
        placeholder: 'Select Type',
        features: {
          allowClear: true,
          allowSearching: true,
          allowMultiple: true,
          searchPlaceholderLabel: 'Search Type',
          showToggleAllCheckbox: true
        }
      },
      statusDropDown: {
        id: 'statusDropDown',
        formControlName: 'status',
        label: 'Status',
        data: [
          { text: 'New', value: 'new' },
          { text: 'In Progress', value: 'inProgress'},
          { text: 'Dev Completed', value: 'devCompleted'},
          { text: 'Ready For Testing', value: 'ReadyTest'},
          { text: 'Closed', value: 'closed'}
        ],
        placeholder: 'Select Status',
        features: {
          allowClear: true,
          allowSearching: true,
          allowMultiple: true,
          searchPlaceholderLabel: 'Search Status',
          showToggleAllCheckbox: true
        }
      },
      searchInputConfig: {
        id: 'text',
        label: 'Search',
        type: TsInputType.Text,
        formControlName: 'search'
      },
      severityDropDown: {
        id: 'severityDrodown',
        formControlName: 'severity',
        label: 'Severity',
        placeholder: 'Select Severity',
        data: [
          { text: 'Select Severity', value: 'zs'},
          { text: 'Blocker', value: 'bloker'},
          { text: 'Critical', value: 'critical'},
          { text: 'Major', value: 'major'},
          { text: 'Minor', value: 'minor'},
          { text: 'Trivial', value: 'trivial'},
        ]
      },
      resolutionDropDown: {
        id: 'resolutionDrodown',
        formControlName: 'resolution',
        label: 'Resolution',
        placeholder: 'Select Resolution',
        data: [
          { text: 'Select Resolution', value: 'zs'},
          { text: 'Unresolved', value: 'unresolved'},
          { text: 'Client Requirement', value: 'clientRequirement'},
          { text: 'Duplicate', value: 'duplicate'},
          { text: 'Fixed', value: 'fixed'},
          { text: `Won't fix`, value: 'notFix'},
          { text: 'Invalid', value: 'invalid'},
        ]
      },
      labelDropDown: {
        id: 'labelDropDown',
        formControlName: 'label',
        label: 'Label',
        data: [
          { text: 'None', value: 'none'}
        ],
        placeholder: 'Select Label',
        features: {
          allowClear: true,
          allowSearching: true,
          allowMultiple: true,
          searchPlaceholderLabel: 'Search Type',
          showToggleAllCheckbox: true
        }
      }
    }

    this.searchBtnConfig = {
      id: 'searchBtn',
      variant: 'solid',
      color: 'primary',
      isPrimary: true,
      buttonText: 'Search',
      cssClasses: ['w-100','ms-3'],
      callback: () => {}
    }

    this.resetBtnConfig = {
      id: 'resetBtn',
      variant: 'solid',
      color: 'basic',
      buttonText: 'Reset',
      cssClasses: ['w-100','ms-3', 'custom-border-btn'],
      callback: () => this.filterForm.reset()
    }
  }
}
