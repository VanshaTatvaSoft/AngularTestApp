import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { PasswordStrengthValidator } from '../../../../core/validators/PasswordStrengthValidator';
import { PhoneNumberValidator } from '../../../../core/validators/PhoneNumberValidator';
import { TsButtonComponent, TsButtonConfig } from 'ts-components/form-controls/button';
import { TsInputComponent, TsInputConfig, TsInputType } from 'ts-components/form-controls/input';
import { CommonModule } from '@angular/common';
import { MatError } from "@angular/material/form-field";
import { Router } from '@angular/router';
import { createValidationMessage } from '../../../../core/utils/createValidationMessage';
import { passwordsMatchValidator } from '../../../../core/validators/passwordsMatchValidator';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [TsInputComponent, ReactiveFormsModule, TsButtonComponent, FormsModule, CommonModule, MatError],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent implements OnInit{
  registerForm!: FormGroup;
  registerFormConfig!: {
    userName: TsInputConfig,
    userEmail: TsInputConfig,
    phoneNo: TsInputConfig,
    password: TsInputConfig,
    confirmPassword: TsInputConfig,
  };
  registerBtnConfig!: TsButtonConfig;
  loginRedirectBtnConfig!: TsButtonConfig;
  constructor(private fb: FormBuilder, private router: Router){ }

  ngOnInit(): void {
    this.registerForm = this.fb.group(
      {
        userName: ['', [Validators.required]],
        userEmail: ['', [Validators.required]],
        phoneNo: ['', [Validators.required, PhoneNumberValidator]],
        password: ['', [Validators.required, PasswordStrengthValidator]],
        confirmPassword: ['', [Validators.required, PasswordStrengthValidator]]
      },
      { validators: passwordsMatchValidator }
    );

    this.registerFormConfig = {
      userName: {
        id: 'userName',
        label: 'Username',
        type: TsInputType.Text,
        placeholder: 'Enter Username',
        formControlName: 'userName'
      },
      userEmail: {
        id: 'userEmail',
        label: 'Email',
        type: TsInputType.Email,
        placeholder: 'Enter Email',
        formControlName: 'userEmail'
      },
      phoneNo: {
        id: 'userPhoneNo',
        label: 'Phone No',
        type: TsInputType.Text,
        placeholder: 'Enter Phone No',
        formControlName: 'phoneNo',
        customValidationMessage: createValidationMessage({
          required: 'Phone number is required',
          invalidLength: 'Phone number should be of 10 digits',
          invalidPhone: 'Invalid phone number'
        })
      },
      password: {
        id: 'password',
        label: 'Password',
        type: TsInputType.Password,
        placeholder: 'Enter Password',
        formControlName: 'password',
        customValidationMessage: createValidationMessage({
          required: 'Password is required',
          noUpperCase: 'Must contain at least 1 uppercase letter',
          noLowerCase: 'Must contain at least 1 lowercase letter',
          noSpecialChar: 'Must contain at least 1 special character',
          tooShort: 'Must be at least 8 characters long',
          passwordsMismatch: 'Passwords do not match'
        })
      },
      confirmPassword: {
        id: 'confirmPassword',
        label: 'Confirm Password',
        type: TsInputType.Password,
        placeholder: 'Enter Confirm Password',
        formControlName: 'confirmPassword',
        customValidationMessage: createValidationMessage({
          required: 'Confirm password is required',
          noUpperCase: 'Must contain at least 1 uppercase letter',
          noLowerCase: 'Must contain at least 1 lowercase letter',
          noSpecialChar: 'Must contain at least 1 special character',
          tooShort: 'Must be at least 8 characters long',
          passwordsMismatch: 'Passwords do not match'
        })
      }
    }

    this.registerBtnConfig = {
      id: 'registerBtn',
      variant: 'solid',
      color: 'primary',
      isPrimary: true,
      buttonText: 'Register',
      cssClasses: ['w-100'],
      callback: () => this.registerSubmit(),
      disableCallBack: () => this.registerForm.invalid
    }

    this.loginRedirectBtnConfig = {
      id: 'reirectBtn',
      variant: 'solid',
      color: 'basic',
      buttonText: 'Back to login',
      cssClasses: ['w-100', 'btn-danger'],
      callback: () => this.router.navigate(['/login'])
    }
  }

  registerSubmit() {
    console.log("login success");
    console.log("Registration form value - ", this.registerForm.value);
  }

  getControl = (name: string): FormControl => this.registerForm.get(name) as FormControl;
}
