import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './core/components/auth-layout/auth-layout.component';
import { LoginComponent } from './features/Authentication/components/login/login.component';
import { RegisterComponent } from './features/Authentication/components/register/register.component';
import { ForgotPasswordComponent } from './features/Authentication/components/forgot-password/forgot-password.component';
import { MainLayoutComponent } from './core/components/main-layout/main-layout.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { ManageComponent } from './features/project/components/manage/manage.component';
import { WorkGroupComponent } from './features/project/components/work-group/work-group.component';
import { WorkBacklogComponent } from './features/project/components/work-backlog/work-backlog.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full'},
  {
    path: '',
    component: AuthLayoutComponent,
    children: [
      {
        path: 'login',
        component: LoginComponent
      },
      {
        path: 'register',
        component: RegisterComponent
      },
      {
        path: 'forgot-password',
        component: ForgotPasswordComponent
      }
    ]
  },
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: 'dashboard',
        component: DashboardComponent
      },
      {
        path: 'project/manage',
        component: ManageComponent
      },
      {
        path: 'project/work-group',
        component: WorkGroupComponent
      },
      {
        path: 'project/work-backlog',
        component: WorkBacklogComponent
      }
    ]
  }
];
