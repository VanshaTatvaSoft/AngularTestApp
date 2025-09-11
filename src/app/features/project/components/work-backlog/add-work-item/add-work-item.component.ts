import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogActions, MatDialogContent, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { TsInputComponent, TsInputConfig, TsInputType } from 'ts-components/form-controls/input';
import { TsDropDownConfig, TsDropdownComponent } from 'ts-components/form-controls/dropdown';
import { TsDatePickerComponent, TsDatePickerConfig } from 'ts-components/form-controls/date-picker';
import { TsEditorConfig, TsEditorToolbar, TsTextEditorComponent } from 'ts-components/text-editor';
import { TsButtonComponent, TsButtonConfig } from 'ts-components/form-controls/button';

@Component({
  selector: 'app-add-work-item',
  standalone: true,
  imports: [CommonModule, MatDialogActions, MatDialogContent, MatDialogModule, TsInputComponent, ReactiveFormsModule, FormsModule, TsDropdownComponent, TsDatePickerComponent, TsTextEditorComponent, TsButtonComponent],
  templateUrl: './add-work-item.component.html',
  styleUrl: './add-work-item.component.scss'
})
export class AddWorkItemComponent implements OnInit {
  addWorkItemForm!: FormGroup;
  addWorkItemFormConfig!: {
    titleInputConfig: TsInputConfig,
    workGroupDropdown: TsDropDownConfig,
    workFlowDropDown: TsDropDownConfig,
    priorityDropDown: TsDropDownConfig,
    statusDropDown: TsDropDownConfig,
    startDateInputConfig: TsDatePickerConfig,
    endDateInputConfig: TsDatePickerConfig,
    originalEstInputConfig: TsInputConfig,
    assignedToDropdown: TsDropDownConfig,
    realEstInputConfig: TsInputConfig,
    repotedByDropDown: TsDropDownConfig,
    subProjectDropDown: TsDropDownConfig,
    labelDropDropDown: TsDropDownConfig,
    descInputConfig: TsEditorConfig
  };
  submitBtnConfig!: TsButtonConfig;
  cancelBtnConfig!: TsButtonConfig;
  constructor(private fb: FormBuilder, private dialogRef: MatDialogRef<AddWorkItemComponent>, @Inject(MAT_DIALOG_DATA) public data: any){}

  ngOnInit(): void {
    this.addWorkItemForm = this.fb.group({
      title: ['', [Validators.required]],
      workGroup: ['sept-2025', [Validators.required]],
      workFlowType: ['task', [Validators.required]],
      priority: ['medium', [Validators.required]],
      status: ['new', [Validators.required]],
      startDate: [new Date(), [Validators.required]],
      endDate: [new Date(), [Validators.required]],
      originalEstimation: [''],
      assignedTo: ['Vansha Somani', [Validators.required]],
      realEstimation: [''],
      repotedBy: ['Vansha Somani', [Validators.required]],
      subProject: [''],
      label: [''],
      description: ['']
    });

    this.addWorkItemForm.get('assignedTo')?.disable();

    this.addWorkItemFormConfig = {
      titleInputConfig: {
        id: 'title',
        label: 'Title',
        type: TsInputType.Text,
        formControlName: 'title'
      },
      workGroupDropdown: {
        id: 'workGroupDrodown',
        formControlName: 'workGroup',
        label: 'Work Group',
        placeholder: 'Select Work Group',
        data: [
          { text: 'Unassigned', value: 'unassigned'},
          { text: 'September - 2025', value: 'sept-2025'},
        ]
      },
      workFlowDropDown: {
        id: 'workFlowDropDown',
        formControlName: 'workFlowType',
        label: 'Work Flow',
        placeholder: 'Select Work Flow',
        data: [
          { text: 'Requirement', value: 'requirement'},
          { text: 'Module', value: 'module'},
          { text: 'Enhancement', value: 'enhancement'},
          { text: 'Task', value: 'task'},
          { text: 'Defect', value: 'defect'},
        ]
      },
      priorityDropDown: {
        id: 'priorityDropDown',
        formControlName: 'priority',
        label: 'Priority',
        placeholder: 'Select Priority',
        data: [
          { text: 'Select Priority', value: ''},
          { text: 'Low', value: 'low'},
          { text: 'Medium', value: 'medium'},
          { text: 'High', value: 'high'},
        ]
      },
      statusDropDown: {
        id: 'statusDropDown',
        formControlName: 'status',
        label: 'Status',
        placeholder: 'Select Status',
        data: [
          { text: 'New', value: 'new' },
          { text: 'In Progress', value: 'inProgress'},
          { text: 'Dev Completed', value: 'devCompleted'},
          { text: 'Ready For Testing', value: 'ReadyTest'},
          { text: 'Closed', value: 'closed'}
        ]
      },
      startDateInputConfig: {
        id: 'startDateInput',
        formControlName: 'startDate',
        label: 'Start Date',
        min: () => new Date(),
      },
      endDateInputConfig: {
        id: 'endDateInput',
        formControlName: 'endDate',
        label: 'End Date',
        min: () => new Date(),
      },
      originalEstInputConfig: {
        id: 'originalEstimation',
        label: 'Original Estimation',
        type: TsInputType.Number,
        formControlName: 'originalEstimation',
        suffixIcon: {
          iconUrl: './assets/images/info-ic.svg',
          click: () => {}
        }
      },
      assignedToDropdown: {
        id: 'assignedToDropdown',
        formControlName: 'assignedTo',
        label: 'Assigned To',
        placeholder: 'Select Assigned To',
        data: [
          { text: 'Vansha Somani', value: 'Vansha Somani'},
        ]
      },
      realEstInputConfig: {
        id: 'realEstimation',
        label: 'Real Estimation',
        type: TsInputType.Number,
        formControlName: 'realEstimation',
        suffixIcon: {
          iconUrl: './assets/images/info-ic.svg',
          click: () => {}
        }
      },
      repotedByDropDown: {
        id: 'repotedByDropDown',
        formControlName: 'repotedBy',
        label: 'Repoted By',
        placeholder: 'Select Repoted By',
        data: [
          { text: 'Vansha Somani', value: 'Vansha Somani'},
        ],
        features: {
          allowSearching: true,
          searchPlaceholderLabel: 'Search'
        }
      },
      subProjectDropDown: {
        id: 'subProjectDropDown',
        formControlName: 'subProject',
        label: 'Sub Project',
        placeholder: 'Select Sub Project',
        data: [
          { text: 'Select Sub Project', value: 'sgdvs'},
        ]
      },
      labelDropDropDown: {
        id: 'labelDropDropDown',
        formControlName: 'label',
        label: 'Label',
        placeholder: 'Select Label',
        data: [],
        features: {
          allowSearching: true,
          searchPlaceholderLabel: 'Search'
        }
      },
      descInputConfig: {
        id: 'descInputConfig',
        formControlName: 'description',
        label: 'Description',
        toolbar: [
          TsEditorToolbar.Undo,
          TsEditorToolbar.Redo,
          '|',
          TsEditorToolbar.Link,
          '|',
          TsEditorToolbar.ImageUpload,
          TsEditorToolbar.InsertTable,
          TsEditorToolbar.HorizontalLine,
          TsEditorToolbar.SpecialCharacters,
          '|',
          TsEditorToolbar.Bold,
          TsEditorToolbar.Italic,
          TsEditorToolbar.Underline,
          TsEditorToolbar.Strikethrough,
          TsEditorToolbar.FontColor,
          TsEditorToolbar.FontBackgroundColor,
          TsEditorToolbar.RemoveFormat,
          TsEditorToolbar.SourceEditing,
          '|',
          TsEditorToolbar.NumberedList,
          TsEditorToolbar.BulletedList,
          '-',
          TsEditorToolbar.Outdent,
          TsEditorToolbar.Indent,
          TsEditorToolbar.BlockQuote,
          '|',
          TsEditorToolbar.FontSize,
          TsEditorToolbar.FontFamily,
          '|',
          TsEditorToolbar.Heading,
          TsEditorToolbar.Style,
          '|'
        ],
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

    this.cancelBtnConfig =  {
      id: 'cancelBtn',
      variant: 'solid',
      color: 'basic',
      buttonText: 'Cancel',
      cssClasses: ['w-100','ms-3', 'custom-border-btn'],
      callback: () => this.cancel()
    }
  }

  cancel = () => this.dialogRef.close(null);

  submit() {
    console.log("Form value - ", this.addWorkItemForm.value);
    this.dialogRef.close(true);
  }
}
