import { Component, OnInit } from '@angular/core';
import { TsInputComponent, TsInputConfig, TsInputType } from 'ts-components/form-controls/input';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TsCheckboxComponent, TsCheckboxConfig } from 'ts-components/form-controls/checkbox';
import { TsButtonComponent, TsButtonConfig } from 'ts-components/form-controls/button';
import { RouterLink } from '@angular/router';
import { TogglePasswordDirective } from "../../../../core/directives/toggle-password.directive";

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [TsInputComponent, ReactiveFormsModule, TsCheckboxComponent, TsButtonComponent, RouterLink, TogglePasswordDirective],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit{
  loginForm!: FormGroup;
  loginFormConfig!: {
    userName: TsInputConfig,
    password: TsInputConfig,
    rememberMe: TsCheckboxConfig
  };
  loginBtnConfig!: TsButtonConfig;

  constructor(private fb: FormBuilder){ }

  ngOnInit(): void {

      this.loginForm = this.fb.group({
        userName: ['', [Validators.required]],
        password: ['', [Validators.required]],
        rememberMe: [false],
      });

      this.loginFormConfig={
        userName: {
          id: 'text',
          label: 'Username',
          type: TsInputType.Text,
          placeholder: 'Enter Username',
          formControlName: 'userName'
        },
        password: {
          id: 'password',
          label: 'Password',
          type: TsInputType.Password,
          placeholder: 'Enter Password',
          formControlName: 'password'
        },
        rememberMe: {
          id: 'rememberMe',
          formControlName: 'rememberMe',
          label: 'Remember Me',
          labelPosition: 'after'
        }
      }

      this.loginBtnConfig = {
        id: 'loginBtn',
        variant: 'solid',
        color: 'primary',
        isPrimary: true,
        buttonText: 'Login',
        cssClasses: ['w-100'],
        callback: () => this.loginSubmit(),
        disableCallBack: () => this.loginForm.invalid
      }
  }

  loginSubmit() {
    console.log("login success");
    console.log("Login form value - ", this.loginForm.value);
  }
}
