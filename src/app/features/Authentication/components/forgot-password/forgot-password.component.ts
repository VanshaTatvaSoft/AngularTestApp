import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TsInputComponent, TsInputConfig, TsInputType } from 'ts-components/form-controls/input';
import { TsButtonComponent, TsButtonConfig } from 'ts-components/form-controls/button';
import { Router } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [ReactiveFormsModule, TsInputComponent, TsButtonComponent],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.css'
})
export class ForgotPasswordComponent implements OnInit{
  forgotPasswordForm!: FormGroup;
  forgotPasswordFormConfig!: {
    userEmail: TsInputConfig
  }
  forgotPasswordBtnConfig!: TsButtonConfig;
  loginRedirectBtnConfig!: TsButtonConfig;
  constructor(private fb: FormBuilder, private router: Router) { }

  ngOnInit(): void {
    this.forgotPasswordForm = this.fb.group({
      userEmail: ['',[Validators.required, Validators.email]]
    })

    this.forgotPasswordFormConfig = {
      userEmail: {
        id: 'userEmail',
        label: 'Email',
        type: TsInputType.Email,
        placeholder: 'Enter Email',
        formControlName: 'userEmail'
      }
    }

    this.forgotPasswordBtnConfig = {
      id: 'forgotPasswordBtn',
      variant: 'solid',
      color: 'primary',
      isPrimary: true,
      buttonText: 'Send email',
      cssClasses: ['w-100'],
      callback: () => this.forgotPasswordSubmit(),
      disableCallBack: () => this.forgotPasswordForm.invalid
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

  forgotPasswordSubmit() {
    console.log("login success");
    console.log("Forgot password form value - ", this.forgotPasswordForm.value);
  }
}
